import * as React from 'react';

/**
 * Per-purpose consent choices, e.g. `{ analytics: true, marketing: false }`.
 * Consumers define their own purpose keys via `useConsent({ purposes })`.
 */
export type ConsentPreferences = Record<string, boolean>;

/**
 * Minimal storage contract for consent decisions. Defaults to
 * `window.localStorage`; pass a cookie-backed or memory adapter to
 * `useConsent`/`ConsentProvider` for other persistence strategies.
 */
export type ConsentStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export type UseConsentOptions = {
  /** Storage key for the stored decision. Default 'slipstream-consent'. */
  storageKey?: string;
  /** Consent purposes persisted as booleans. Default ['analytics']. */
  purposes?: readonly string[];
  /**
   * How long a stored decision stays valid before the visitor is asked
   * again. Default 180 days (common EU consent-refresh guidance).
   */
  maxAgeMs?: number;
  /**
   * Consent-policy version. When set, a stored decision written under a
   * different version is treated as undecided, re-prompting the visitor.
   */
  version?: string;
  /** Pluggable persistence. Defaults to `window.localStorage`. */
  storage?: ConsentStorage;
};

export type Consent = {
  /** Current per-purpose preferences, or null when undecided or expired. */
  preferences: ConsentPreferences | null;
  /** True once the visitor has a valid stored decision. */
  decided: boolean;
  /** Set every purpose to the same value — the banner's accept/decline. */
  setAll(allowed: boolean): void;
  /** Store an explicit preference map (e.g. from a preferences dialog). */
  set(preferences: ConsentPreferences): void;
  /** Forget the stored choice so the banner returns and gated code stops. */
  clear(): void;
};

const DEFAULT_STORAGE_KEY = 'slipstream-consent';
const DEFAULT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
const DEFAULT_PURPOSES = ['analytics'] as const;

/** Window event fired whenever a consent decision is written or cleared. */
export const CONSENT_CHANGE_EVENT = 'slipstream:consent-change';

type ConsentChangeDetail = { storageKey: string; preferences: ConsentPreferences | null };

type StoredConsent = { p?: unknown; at?: unknown; v?: unknown };

const defaultStorage: ConsentStorage = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
  removeItem: (key) => window.localStorage.removeItem(key),
};

function isPurposeMap(value: unknown, purposes: readonly string[]): value is ConsentPreferences {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return purposes.every((purpose) => typeof record[purpose] === 'boolean');
}

function readStored(
  storage: ConsentStorage,
  storageKey: string,
  purposes: readonly string[],
  maxAgeMs: number,
  version: string | undefined
): ConsentPreferences | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const { p, at, v } = parsed as StoredConsent;
    if (typeof at !== 'number' || !Number.isFinite(at)) return null;
    if (Date.now() - at >= maxAgeMs) return null;
    if (version !== undefined && v !== version) return null;
    if (!isPurposeMap(p, purposes)) return null;
    const preferences: ConsentPreferences = {};
    for (const purpose of purposes) preferences[purpose] = p[purpose];
    return preferences;
  } catch {
    return null;
  }
}

function writeStored(
  storage: ConsentStorage,
  storageKey: string,
  preferences: ConsentPreferences,
  version: string | undefined
): void {
  try {
    storage.setItem(
      storageKey,
      JSON.stringify(version === undefined ? { p: preferences, at: Date.now() } : { p: preferences, at: Date.now(), v: version })
    );
  } catch {
    /* storage blocked — consent simply isn't persisted */
  }
  window.dispatchEvent(
    new CustomEvent<ConsentChangeDetail>(CONSENT_CHANGE_EVENT, {
      detail: { storageKey, preferences },
    })
  );
}

function clearStored(storage: ConsentStorage, storageKey: string): void {
  try {
    storage.removeItem(storageKey);
  } catch {
    /* storage blocked — nothing to clear */
  }
  window.dispatchEvent(
    new CustomEvent<ConsentChangeDetail>(CONSENT_CHANGE_EVENT, {
      detail: { storageKey, preferences: null },
    })
  );
}

/**
 * Headless consent state: reads a per-purpose decision from localStorage,
 * persists accept/decline/customize choices, expires stale decisions, and
 * keeps every `useConsent` instance on the page in sync through a window
 * event (plus the native `storage` event for other tabs).
 *
 * The first client render reports `decided: false` so SSR markup matches;
 * the stored value is read in an effect after mount. To avoid a banner
 * flash for returning visitors, gate first paint with a theme-script class
 * the way cookie-banner implementations typically do.
 */
export function useConsent({
  storageKey = DEFAULT_STORAGE_KEY,
  purposes = DEFAULT_PURPOSES,
  maxAgeMs = DEFAULT_MAX_AGE_MS,
  version,
  storage,
}: UseConsentOptions = {}): Consent {
  const [preferences, setPreferences] = React.useState<ConsentPreferences | null>(null);
  // Callbacks stay referentially stable while always seeing the latest
  // options, which consumers often pass inline.
  const optionsRef = React.useRef({ purposes, maxAgeMs, version, storage });
  optionsRef.current = { purposes, maxAgeMs, version, storage };
  const purposesKey = purposes.join('');

  React.useEffect(() => {
    const { purposes: active, maxAgeMs: maxAge, version: consentVersion, storage: store } =
      optionsRef.current;
    const activeStorage = store ?? defaultStorage;
    const sync = () =>
      setPreferences(readStored(activeStorage, storageKey, active, maxAge, consentVersion));
    sync();
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<ConsentChangeDetail>).detail;
      if (detail?.storageKey === storageKey) {
        setPreferences(detail.preferences);
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) sync();
    };
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, [storageKey, maxAgeMs, version, purposesKey]);

  const setAll = React.useCallback(
    (allowed: boolean) => {
      const { purposes: active, version: consentVersion, storage: store } = optionsRef.current;
      const next: ConsentPreferences = {};
      for (const purpose of active) next[purpose] = allowed;
      writeStored(store ?? defaultStorage, storageKey, next, consentVersion);
      setPreferences(next);
    },
    [storageKey]
  );

  const set = React.useCallback(
    (next: ConsentPreferences) => {
      const { purposes: active, version: consentVersion, storage: store } = optionsRef.current;
      const merged: ConsentPreferences = {};
      for (const purpose of active) merged[purpose] = next[purpose] === true;
      writeStored(store ?? defaultStorage, storageKey, merged, consentVersion);
      setPreferences(merged);
    },
    [storageKey]
  );

  const clear = React.useCallback(() => {
    const { storage: store } = optionsRef.current;
    clearStored(store ?? defaultStorage, storageKey);
    setPreferences(null);
  }, [storageKey]);

  return { preferences, decided: preferences !== null, setAll, set, clear };
}

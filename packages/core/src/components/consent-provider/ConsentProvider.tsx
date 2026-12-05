'use client';

import * as React from 'react';
import { useConsent, type Consent, type UseConsentOptions } from '../../utils/consent';

const ConsentContext = React.createContext<Consent | null>(null);

export type ConsentProviderProps = UseConsentOptions & {
  children?: React.ReactNode;
};

/**
 * Provides a single `useConsent` decision to the whole tree so
 * `ConsentPreferencesDialog`, `ConsentScript` and consumer code all read
 * the same stored choice. Mount once near the app root:
 *
 * ```tsx
 * <ConsentProvider purposes={['necessary', 'analytics', 'marketing']} version="2026-12">
 *   <App />
 * </ConsentProvider>
 * ```
 *
 * Accepts every `useConsent` option — `storageKey`, `purposes`, `maxAgeMs`,
 * `version` (re-prompts when the policy version changes) and `storage`
 * (cookie/localStorage/memory adapter).
 */
export function ConsentProvider({ children, ...options }: ConsentProviderProps) {
  const consent = useConsent(options);
  return <ConsentContext.Provider value={consent}>{children}</ConsentContext.Provider>;
}

/**
 * Reads the consent decision from the nearest `ConsentProvider`.
 * Throws when used outside one — use the standalone `useConsent` hook
 * for provider-free setups.
 */
export function useConsentContext(): Consent {
  const consent = React.useContext(ConsentContext);
  if (!consent) {
    throw new Error('useConsentContext must be used within a <ConsentProvider>.');
  }
  return consent;
}

'use client';

import * as React from 'react';
import { useConsentContext } from '../consent-provider/ConsentProvider';

export type ConsentScriptProps = {
  /**
   * Purpose/category id that must be granted — must match a `purposes`
   * entry on `ConsentProvider` (e.g. `'analytics'`).
   */
  category: string;
  /** External script URL. Mutually exclusive with `code`. */
  src?: string;
  /** Inline script source. Mutually exclusive with `src`. */
  code?: string;
  /**
   * `id` attribute on the injected element. Also dedupes: if a script with
   * this id already exists in the document, nothing is injected.
   */
  id?: string;
  /** `async` attribute for external scripts. Default true. */
  async?: boolean;
  /** Called when an external script fails to load. */
  onError?: () => void;
};

/**
 * Consent-gated script loader: injects `<script src>` or inline `code` into
 * `document.head` only while the given category is granted, and removes it
 * again if consent is withdrawn. Renders nothing.
 *
 * ```tsx
 * <ConsentScript category="analytics" src="https://example.com/analytics.js" />
 * ```
 *
 * Must be used inside `ConsentProvider`. For provider-free setups, gate
 * your own script tag on `useConsent().preferences?.[category]`.
 */
export function ConsentScript({
  category,
  src,
  code,
  id,
  async = true,
  onError,
}: ConsentScriptProps) {
  const consent = useConsentContext();
  const granted = consent.preferences?.[category] === true;
  const injectedRef = React.useRef<HTMLScriptElement | null>(null);
  const onErrorRef = React.useRef(onError);
  onErrorRef.current = onError;

  React.useEffect(() => {
    if (!granted || (!src && !code)) return;
    if (id && document.getElementById(id)) return;

    const script = document.createElement('script');
    if (id) script.id = id;
    if (src) {
      script.src = src;
      script.async = async;
      script.onerror = () => onErrorRef.current?.();
    } else if (code) {
      script.textContent = code;
    }
    document.head.appendChild(script);
    injectedRef.current = script;

    return () => {
      script.remove();
      if (injectedRef.current === script) injectedRef.current = null;
    };
  }, [granted, src, code, id, async]);

  return null;
}

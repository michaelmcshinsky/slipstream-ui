'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';

export type ShareNetwork = 'x' | 'linkedin' | 'facebook' | 'email';

export type ShareBarProps = React.HTMLAttributes<HTMLDivElement> & {
  /** URL to share. Defaults to the current page URL at click/link time. */
  url?: string;
  /** Title passed to the share sheet and encoded into intent URLs. */
  title?: string;
  /** Extra text passed to the share sheet and encoded into intent URLs. */
  text?: string;
  /** Social networks to offer as intent links. Default ['x', 'linkedin', 'email']. */
  networks?: ShareNetwork[];
  /** Renders the copy-link button. Default true. */
  copyLink?: boolean;
  /** Label on the copy button before copying. Default "Copy link". */
  copyLabel?: string;
  /** Label shown on the copy button after a successful copy. Default "Copied". */
  copiedLabel?: string;
  /** Label shown on the copy button when the clipboard is unavailable. Default "Copy failed". */
  copyErrorLabel?: string;
  /** Called when the clipboard write is rejected so the caller can offer a manual fallback (for example, a selectable URL). */
  onCopyError?: () => void;
  /** Seconds the copied/failed confirmation stays visible. Default 2. */
  copiedResetMs?: number;
  /** Action size; `sm` fits toolbars and dense article headers. Default "default". */
  size?: 'default' | 'sm';
  /** Also offers the platform share sheet when navigator.share exists. Default true. */
  nativeShare?: boolean;
  /** Accessible name for the group. Default "Share this page". */
  label?: string;
};

const DEFAULT_NETWORKS: ShareNetwork[] = ['x', 'linkedin', 'email'];

function intentHref(network: ShareNetwork, url: string, title?: string, text?: string): string {
  switch (network) {
    case 'x':
      return `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title ?? '')}`;
    case 'linkedin':
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    case 'email':
      return `mailto:?subject=${encodeURIComponent(title ?? '')}&body=${encodeURIComponent(`${text ?? ''}\n${url}`.trim())}`;
  }
}

const NETWORK_LABELS: Record<ShareNetwork, string> = {
  x: 'Share on X',
  linkedin: 'Share on LinkedIn',
  facebook: 'Share on Facebook',
  email: 'Share by email',
};

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5v-2a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3.5v5A1.5 1.5 0 0 0 4 10h1.5" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
      <path d="M6.5 9.5a3 3 0 0 0 4.2 0l2-2a3 3 0 0 0-4.2-4.2l-1 1" />
      <path d="M9.5 6.5a3 3 0 0 0-4.2 0l-2 2a3 3 0 0 0 4.2 4.2l1-1" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
      <path d="M8 10.5V2.5M8 2.5 4.8 5.7M8 2.5l3.2 3.2" />
      <path d="M3 9.5v3A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5v-3" />
    </svg>
  );
}

function NetworkIcon({ network }: { network: ShareNetwork }) {
  if (network === 'x') {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M9.9 2h2.1l-4.6 5.3L12.5 14h-3.4l-2.7-3.5L3.6 14H1.5l4.9-5.7L2.5 2h3.5l2.4 3.2L9.9 2Zm-.7 10.8h1.2L5.6 3.1H4.3l4.9 9.7Z" />
      </svg>
    );
  }
  if (network === 'linkedin') {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M4 2.5h2.7v9H4v-9ZM5.35 1a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2ZM8.2 11.5h2.7v-4.7c0-2.4-1.3-3.5-3-3.5-1.2 0-1.7.7-2 1.4v-1.2H4.2c.04.9 0 9 0 9h2.7v-5c0-.3 0-.6.1-.8.2-.5.6-.9 1.2-.9.8 0 1.2.6 1.2 1.5v5.2Z" />
      </svg>
    );
  }
  if (network === 'facebook') {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M13 8a5 5 0 1 0-5.8 4.9v-3.5H5.5V8h1.7V6.6c0-1.7 1-2.6 2.5-2.6.7 0 1.5.1 1.5.1v1.6h-.8c-.8 0-1 .5-1 1V8h1.8l-.3 1.4h-1.5v3.5A5 5 0 0 0 13 8Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="m2.5 4.5 5.5 4 5.5-4" />
    </svg>
  );
}

const actionBase = cn(
  'inline-flex items-center gap-1.5 rounded-md border border-border bg-background',
  'font-medium text-foreground transition-colors hover:bg-accent',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
);

const actionSizes = {
  default: 'h-9 px-3 text-sm',
  sm: 'h-8 px-2.5 text-xs',
} as const;

/**
 * Share row for article and resource pages. Renders a copy-link button with a
 * visible "Copied" confirmation, the platform share sheet when supported, and
 * labelled intent links for the requested networks. No tracking is performed.
 */
export const ShareBar = React.forwardRef<HTMLDivElement, ShareBarProps>(function ShareBar(
  {
    url,
    title,
    text,
    networks = DEFAULT_NETWORKS,
    copyLink = true,
    copyLabel = 'Copy link',
    copiedLabel = 'Copied',
    copyErrorLabel = 'Copy failed',
    onCopyError,
    copiedResetMs = 2000,
    size = 'default',
    nativeShare = true,
    label = 'Share this page',
    className,
    ...props
  },
  ref
) {
  const [copyState, setCopyState] = React.useState<'idle' | 'copied' | 'error'>('idle');
  const copied = copyState === 'copied';
  const copyFailed = copyState === 'error';
  const resetTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const actionClass = cn(actionBase, actionSizes[size]);

  const resolvedUrl = React.useCallback((): string => {
    if (url) return url;
    if (typeof window !== 'undefined') return window.location.href;
    return '';
  }, [url]);

  React.useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  const canNativeShare = nativeShare && typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const scheduleReset = () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState('idle'), copiedResetMs);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedUrl());
      setCopyState('copied');
      scheduleReset();
    } catch {
      // Clipboard unavailable (permissions, insecure context): surface it so
      // the caller can offer the manual-copy fallback instead of failing mute.
      setCopyState('error');
      scheduleReset();
      onCopyError?.();
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title, text, url: resolvedUrl() });
    } catch {
      // User dismissed the sheet or share failed — nothing to surface.
    }
  };

  const hasControls = copyLink || canNativeShare || networks.length > 0;
  if (!hasControls) return null;

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cn('flex flex-wrap items-center gap-2', className)}
      {...props}
    >
      {copyLink && (
        <button type="button" onClick={copy} className={actionClass}>
          {copied ? <LinkIcon /> : <CopyIcon />}
          {copied ? copiedLabel : copyFailed ? copyErrorLabel : copyLabel}
        </button>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : copyFailed ? copyErrorLabel : ''}
      </span>
      {canNativeShare && (
        <button type="button" onClick={share} className={actionClass}>
          <ShareIcon />
          Share
        </button>
      )}
      {networks.map((network) => (
        <a
          key={network}
          href={intentHref(network, resolvedUrl(), title, text)}
          target={network === 'email' ? undefined : '_blank'}
          rel={network === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={NETWORK_LABELS[network]}
          className={cn(actionClass, size === 'sm' ? 'w-8 justify-center px-0' : 'w-9 justify-center px-0')}
        >
          <NetworkIcon network={network} />
          <span className="sr-only">{NETWORK_LABELS[network]}</span>
        </a>
      ))}
    </div>
  );
});

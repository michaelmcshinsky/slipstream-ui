'use client';

import { ShareBar } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Default share row"
        preview={
          <ShareBar url="https://slipstreamui.com/articles/state-of-design-systems" title="The state of design systems" />
        }
        code={`<ShareBar
  url={post.url}
  title={post.title}
  text={post.excerpt}
/>`}
        usage={`// Defaults: copy link + native share (where supported) + X/LinkedIn/email intents.
// url falls back to window.location.href when omitted.
// networks={[]} hides the social links; copyLink={false} hides copy.`}
        types={`type ShareNetwork = 'x' | 'linkedin' | 'facebook' | 'email';
type ShareBarProps = {
  url?: string;
  title?: string;
  text?: string;
  networks?: ShareNetwork[];
  copyLink?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  copyErrorLabel?: string;   // shown when the clipboard rejects
  onCopyError?: () => void;  // offer a manual-copy fallback
  copiedResetMs?: number;
  size?: 'default' | 'sm';
  nativeShare?: boolean;
  label?: string;
};`}
      />
      <DemoCard
        title="Minimal copy only"
        preview={<ShareBar url="https://slipstreamui.com/articles/migration" copyLabel="Copy article link" networks={[]} nativeShare={false} />}
        code={`<ShareBar
  url={url}
  copyLabel="Copy article link"
  networks={[]}
  nativeShare={false}
/>`}
        usage={`// networks and nativeShare can both be disabled for copy-only layouts.
// When every control is off the component renders nothing.`}
      />
      <DemoCard
        title="Custom networks"
        preview={
          <ShareBar
            url="https://slipstreamui.com/articles/checkout"
            title="Designing checkout flows"
            networks={['x', 'facebook', 'email']}
          />
        }
        code={`<ShareBar
  url={url}
  title={title}
  networks={['x', 'facebook', 'email']}
/>`}
        usage={`// Pick the networks that matter for your audience - each renders
// as a named icon link to the platform's share intent.`}
      />
      <DemoCard
        title="Compact, with a copy fallback"
        preview={
          <div className="flex w-full flex-col items-start gap-2">
            <ShareBar
              url="https://slipstreamui.com/articles/compact"
              size="sm"
              networks={[]}
              nativeShare={false}
              copyErrorLabel="Select the URL below"
              onCopyError={() => undefined}
            />
            <p className="text-xs text-muted-foreground">
              When the clipboard is blocked the button says so and onCopyError fires.
            </p>
          </div>
        }
        code={`<ShareBar
  url={url}
  size="sm"
  networks={[]}
  nativeShare={false}
  copyErrorLabel="Select the URL below"
  onCopyError={() => setShowManualCopy(true)}
/>`}
        usage={`// size="sm" fits article headers and toolbars. onCopyError lets the
// page reveal a selectable URL instead of failing silently when the browser
// denies clipboard access.`}
      />
    </>
  );
}

'use client';

import { ConsentBanner, ConsentProvider, useConsentContext } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const DEMO_KEY = 'slipstream-docs-consent-provider-demo';

function DecisionProbe() {
  const consent = useConsentContext();
  return (
    <div className="flex flex-col gap-1 rounded-md border border-border bg-muted/40 p-3 text-xs">
      <span>
        decided: <strong>{String(consent.decided)}</strong>
      </span>
      <span className="font-mono">
        preferences: {consent.preferences ? JSON.stringify(consent.preferences) : 'null'}
      </span>
    </div>
  );
}

function ProviderDemo() {
  const consent = useConsentContext();

  return (
    <div className="flex flex-col gap-3">
      <DecisionProbe />
      {!consent.decided && (
        <ConsentBanner
          className="static"
          title="We use cookies"
          onAccept={() => consent.setAll(true)}
          onDecline={() => consent.setAll(false)}
        >
          Demo decision stored under a dedicated key.
        </ConsentBanner>
      )}
      {consent.decided && (
        <button
          type="button"
          onClick={consent.clear}
          className="self-start text-sm font-medium text-primary underline underline-offset-2"
        >
          Reset demo consent
        </button>
      )}
      <p className="text-xs text-muted-foreground">
        Everything inside the provider — the probe, the banner, gated scripts — shares this one
        decision.
      </p>
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`<ConsentProvider
  storageKey="app-consent"
  purposes={['necessary', 'analytics', 'marketing']}
  version="2026-12"
>
  <App />
</ConsentProvider>`}
      preview={
        <ConsentProvider storageKey={DEMO_KEY} purposes={['analytics', 'marketing']} version="demo-v1">
          <ProviderDemo />
        </ConsentProvider>
      }
    />
  );
}

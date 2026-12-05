'use client';

import { useState } from 'react';
import {
  ConsentProvider,
  ConsentScript,
  useConsentContext,
} from '@slipstream-ui/core';
import { Button } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const DEMO_KEY = 'slipstream-docs-consent-script-demo';
const SCRIPT_ID = 'docs-consent-demo-script';

function ScriptDemo() {
  const consent = useConsentContext();
  const [injected, setInjected] = useState<boolean | null>(null);

  const check = () => setInjected(document.getElementById(SCRIPT_ID) !== null);

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      <p className="text-sm text-muted-foreground">
        analytics:{' '}
        <strong>
          {consent.decided ? (consent.preferences?.analytics ? 'granted' : 'denied') : 'undecided'}
        </strong>
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => consent.setAll(true)}>
          Accept all
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => consent.setAll(false)}>
          Decline all
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={consent.clear}>
          Reset
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={check}>
          Check script element
        </Button>
      </div>
      {injected !== null && (
        <p className="text-sm">
          Script element present in &lt;head&gt;:{' '}
          <strong>{injected ? 'yes' : 'no'}</strong>
        </p>
      )}
      <ConsentScript
        category="analytics"
        id={SCRIPT_ID}
        code="window.__docsConsentDemo = (window.__docsConsentDemo || 0) + 1;"
      />
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`<ConsentProvider purposes={['analytics']}>
  <ConsentScript
    category="analytics"
    src="https://example.com/analytics.js"
    id="analytics"
  />
</ConsentProvider>`}
      preview={
        <ConsentProvider storageKey={DEMO_KEY} purposes={['analytics', 'marketing']}>
          <ScriptDemo />
        </ConsentProvider>
      }
    />
  );
}

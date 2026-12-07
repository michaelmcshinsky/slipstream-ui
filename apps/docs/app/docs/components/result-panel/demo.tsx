'use client';

import { useState } from 'react';
import { Button, ResultPanel, type ResultPanelStatus } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const statuses: ResultPanelStatus[] = ['success', 'error', 'pending', 'info'];

function ResultDemo() {
  const [status, setStatus] = useState<ResultPanelStatus>('success');
  return (
    <div className="flex max-w-md flex-col gap-3 p-4">
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => (
          <Button key={s} type="button" size="sm" variant={status === s ? 'default' : 'outline'} onClick={() => setStatus(s)}>
            {s}
          </Button>
        ))}
      </div>
      <ResultPanel
        status={status}
        title={status === 'success' ? 'Application submitted' : status === 'error' ? 'Payment failed' : status === 'pending' ? 'Processing payment' : 'Heads up'}
        actions={
          <>
            <Button size="sm">Continue</Button>
            <Button size="sm" variant="outline">Dismiss</Button>
          </>
        }
      >
        {status === 'success' && "We'll email you when it's reviewed."}
        {status === 'error' && 'Your card was declined — try another payment method.'}
        {status === 'pending' && 'This usually takes a few seconds.'}
        {status === 'info' && 'Your trial ends in 3 days.'}
      </ResultPanel>
    </div>
  );
}

export default function Demo() {
  return (
    <DemoCard
      code={`<ResultPanel
  status="success"
  title="Application submitted"
  actions={<Button>View status</Button>}
>
  We'll email you when it's reviewed.
</ResultPanel>`}
      preview={<ResultDemo />}
    />
  );
}

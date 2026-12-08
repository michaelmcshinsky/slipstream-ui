'use client';

import { Sparkline } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const revenue = [42, 45, 41, 58, 55, 62, 59, 71, 68, 74, 79, 88];

export default function Demo() {
  return (
    <DemoCard
      title="Revenue trend"
      code={`<Sparkline
  label="Revenue, last 12 months ($k)"
  values={[42, 45, 41, 58, 55, 62, 59, 71, 68, 74, 79, 88]}
  tone="success"
  valueFormatter={(v) => \`$\${v}k\`}
/>`}
      preview={
        <div className="flex flex-col gap-4">
          <Sparkline
            label="Revenue, last 12 months ($k)"
            values={revenue}
            tone="success"
            valueFormatter={(v) => `$${v}k`}
          />
          <Sparkline
            label="Revenue, last 12 months, no fill"
            values={revenue}
            tone="info"
            filled={false}
            height={28}
          />
        </div>
      }
    />
  );
}

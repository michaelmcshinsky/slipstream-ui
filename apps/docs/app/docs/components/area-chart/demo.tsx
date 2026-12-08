'use client';

import { AreaChart } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const mrr = [
  { month: 'Jan', mrr: 38 },
  { month: 'Feb', mrr: 44 },
  { month: 'Mar', mrr: 52 },
  { month: 'Apr', mrr: 61 },
  { month: 'May', mrr: 58 },
  { month: 'Jun', mrr: 74 },
];

export default function Demo() {
  return (
    <DemoCard
      title="Monthly recurring revenue"
      code={`<AreaChart
  title="MRR ($k)"
  data={[
    { month: 'Jan', mrr: 38 },
    { month: 'Jun', mrr: 74 },
  ]}
  series={[{ key: 'mrr', label: 'MRR' }]}
  xKey="month"
  valueFormatter={(v) => \`$\${v}k\`}
/>`}
      preview={
        <AreaChart
          title="MRR ($k)"
          data={mrr}
          series={[{ key: 'mrr', label: 'MRR' }]}
          xKey="month"
          valueFormatter={(v) => `$${v}k`}
        />
      }
    />
  );
}

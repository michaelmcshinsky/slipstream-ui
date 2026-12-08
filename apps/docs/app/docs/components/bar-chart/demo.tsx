'use client';

import { BarChart } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const revenue = [
  { month: 'Jan', revenue: 42, cost: 31 },
  { month: 'Feb', revenue: 58, cost: 36 },
  { month: 'Mar', revenue: 51, cost: 33 },
  { month: 'Apr', revenue: 74, cost: 41 },
  { month: 'May', revenue: 69, cost: 38 },
  { month: 'Jun', revenue: 88, cost: 47 },
];

export default function Demo() {
  return (
    <DemoCard
      title="Monthly comparison"
      code={`<BarChart
  title="Revenue vs cost ($k)"
  data={[
    { month: 'Jan', revenue: 42, cost: 31 },
    { month: 'Feb', revenue: 58, cost: 36 },
    { month: 'Mar', revenue: 51, cost: 33 },
    { month: 'Apr', revenue: 74, cost: 41 },
    { month: 'Jun', revenue: 88, cost: 47 },
  ]}
  series={[
    { key: 'revenue', label: 'Revenue' },
    { key: 'cost', label: 'Cost' },
  ]}
  xKey="month"
  valueFormatter={(v) => \`$\${v}k\`}
/>`}
      preview={
        <BarChart
          title="Revenue vs cost ($k)"
          data={revenue}
          series={[
            { key: 'revenue', label: 'Revenue' },
            { key: 'cost', label: 'Cost' },
          ]}
          xKey="month"
          valueFormatter={(v) => `$${v}k`}
        />
      }
    />
  );
}

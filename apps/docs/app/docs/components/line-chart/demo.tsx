'use client';

import { LineChart } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const signups = [
  { week: 'W1', users: 120 },
  { week: 'W2', users: 148 },
  { week: 'W3', users: 132 },
  { week: 'W4', users: null },
  { week: 'W5', users: 201 },
  { week: 'W6', users: 236 },
  { week: 'W7', users: 214 },
  { week: 'W8', users: 268 },
];

export default function Demo() {
  return (
    <DemoCard
      title="Weekly signups"
      code={`<LineChart
  title="Weekly signups"
  data={[
    { week: 'W1', users: 120 },
    { week: 'W2', users: 148 },
    { week: 'W4', users: null }, // gap — line breaks, not interpolated
    { week: 'W8', users: 268 },
  ]}
  series={[{ key: 'users', label: 'Signups' }]}
  xKey="week"
/>`}
      preview={
        <LineChart
          title="Weekly signups"
          description="null values break the line — missing data is never interpolated"
          data={signups}
          series={[{ key: 'users', label: 'Signups' }]}
          xKey="week"
        />
      }
    />
  );
}

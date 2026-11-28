'use client';

import { Figure } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

// Inline SVG so the demo needs no binary asset.
const chartSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='200'><rect width='480' height='200' rx='8' fill='%23f1f5f9'/><g fill='%234f46e5'><rect x='40' y='120' width='60' height='60' rx='4'/><rect x='130' y='90' width='60' height='90' rx='4'/><rect x='220' y='60' width='60' height='120' rx='4'/><rect x='310' y='100' width='60' height='80' rx='4'/></g></svg>"
)}`;

export default function Demo() {
  return (
    <DemoCard
      title="Caption and credit"
      code={`<Figure caption="Registrations by week" credit="Source: analytics">
  <img src="/chart.png" alt="Weekly signups" />
</Figure>`}
      preview={
        <Figure caption="Registrations by week" credit="Source: internal analytics" className="max-w-md">
          <img src={chartSrc} alt="Bar chart of weekly registrations" className="w-full rounded-lg" />
        </Figure>
      }
    />
  );
}

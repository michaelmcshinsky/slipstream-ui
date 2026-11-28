'use client';

import { IconTile } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function ZapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  );
}

function BellIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

export default function Demo() {
  return (
    <DemoCard
      title="Tones, sizes and badge"
      code={`<IconTile tone="primary" badge={3}><BellIcon /></IconTile>`}
      preview={
        <div className="flex flex-wrap items-center gap-6">
          {(['default', 'primary', 'success', 'warning', 'info', 'destructive'] as const).map((tone) => (
            <IconTile key={tone} tone={tone} size="lg">
              <ZapIcon />
            </IconTile>
          ))}
          <IconTile tone="info" badge={3}>
            <BellIcon />
          </IconTile>
        </div>
      }
    />
  );
}

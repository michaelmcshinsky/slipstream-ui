'use client';

import { IconButton } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function TrashIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

function RefreshIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6" />
    </svg>
  );
}

export default function Demo() {
  return (
    <DemoCard
      title="Variants and sizes"
      code={`<IconButton label="Delete row" variant="ghost" size="sm">
  <TrashIcon />
</IconButton>`}
      preview={
        <div className="flex flex-wrap items-center gap-3">
          <IconButton label="Delete row" variant="ghost" size="sm">
            <TrashIcon />
          </IconButton>
          <IconButton label="Refresh data" variant="outline">
            <RefreshIcon />
          </IconButton>
          <IconButton label="Refresh slowly" variant="secondary" size="lg" loading>
            <RefreshIcon />
          </IconButton>
        </div>
      }
    />
  );
}

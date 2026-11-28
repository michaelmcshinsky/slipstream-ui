'use client';

import { Icon } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Demo() {
  return (
    <DemoCard
      title="Sizes and tones"
      code={`<Icon icon={StarIcon} size="lg" tone="success" label="Verified" />`}
      preview={
        <div className="flex flex-wrap items-center gap-6">
          {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <Icon key={size} icon={StarIcon} size={size} label={`star ${size}`} />
          ))}
          {(['default', 'muted', 'primary', 'success', 'warning', 'info', 'destructive'] as const).map(
            (tone) => (
              <Icon key={tone} icon={CheckIcon} size="lg" tone={tone} label={tone} />
            )
          )}
        </div>
      }
    />
  );
}

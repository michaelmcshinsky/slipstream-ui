'use client';

import { Button, PromoCard, Section } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Guide promo"
        preview={
          <Section padding="lg" className="rounded-lg">
            <div className="mx-auto max-w-md">
              <PromoCard
                eyebrow="Guide"
                title="New: shipping forms"
                description="A field guide to conversion-ready forms, validation and error recovery."
                actions={
                  <Button asChild>
                    <a href="/guides/forms">Read the guide</a>
                  </Button>
                }
              />
            </div>
          </Section>
        }
        code={`<PromoCard
  eyebrow="Guide"
  title="New: shipping forms"
  description="A field guide to conversion-ready forms, validation and error recovery."
  actions={
    <Button asChild>
      <a href="/guides/forms">Read the guide</a>
    </Button>
  }
/>`}
        usage={`// PromoCard is a panel, not a link — the destination lives in actions.
// Use Button asChild so CTAs stay real links.
// One promo per section keeps the editorial flow readable.`}
        types={`type PromoCardProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  tone?: 'default' | 'muted' | 'brand' | 'inverse';
};`}
      />
      <DemoCard
        title="Tones"
        preview={
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <PromoCard
              tone="brand"
              eyebrow="Live webinar"
              title="Design systems at scale"
              description="Thursday, 2pm ET."
              actions={
                <Button variant="secondary" size="sm" asChild>
                  <a href="/webinars/ds">Save a seat</a>
                </Button>
              }
            />
            <PromoCard
              tone="inverse"
              eyebrow="Report"
              title="State of the market 2026"
              description="Download the full analysis."
              actions={
                <Button variant="outline" size="sm" asChild>
                  <a href="/reports/market">Download</a>
                </Button>
              }
            />
          </div>
        }
        code={`<PromoCard tone="brand" eyebrow="Live webinar" title="..." actions={...} />
<PromoCard tone="inverse" eyebrow="Report" title="..." actions={...} />`}
        usage={`// brand fills with the primary color; inverse with the foreground color.
// Both use pre-audited foreground pairs — no custom contrast work needed.`}
      />
    </>
  );
}

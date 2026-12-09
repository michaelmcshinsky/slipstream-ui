import {
  Button,
  FeatureGrid,
  Hero,
  PricingTable,
  Section,
  StatBand,
  Testimonial,
} from '@slipstream-ui/core';
import { ClientWidgets } from './client-widgets';

export default function Page() {
  return (
    <main>
      <Section padding="xl">
        <Hero
          eyebrow="Tailwind v4 fixture"
          title="Next.js App Router on Tailwind CSS 4"
          description="Server-rendered marketing blocks, a client chart and overlays, all reading the Slipstream v4 theme contract."
          level={1}
          actions={
            <>
              <Button asChild>
                <a href="#blocks">See the blocks</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/dark">Dark route</a>
              </Button>
            </>
          }
        />
      </Section>

      <Section id="blocks" padding="lg" tone="muted">
        <FeatureGrid
          columns={3}
          features={[
            { title: 'RSC-safe blocks', description: 'Hero, FeatureGrid, StatBand and Testimonial render on the server.' },
            { title: 'Client islands', description: 'Charts and overlays hydrate only where interaction is needed.' },
            { title: 'Semantic tokens', description: 'bg-card, text-muted-foreground and border-border resolve from the v4 theme.' },
          ]}
        />
      </Section>

      <Section padding="md">
        <StatBand
          columns={3}
          items={[
            { value: '4.x', label: 'Tailwind CSS' },
            { value: '16.x', label: 'Next.js' },
            { value: '19.x', label: 'React' },
          ]}
        />
      </Section>

      <Section padding="lg">
        <ClientWidgets />
      </Section>

      <Section padding="lg" tone="inverse">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold">Inverse surfaces keep the token ladder</h2>
          <p className="mt-3 text-inverse-muted-foreground">
            This band scopes the inverse tokens on the section, so cards, text and borders invert
            without per-child overrides.
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <Testimonial
          quote="The v4 fixture is the consumer path: published entry points, no source aliases."
          name="Fixture maintainer"
          role="Slipstream UI"
        />
      </Section>

      <Section padding="lg" tone="muted">
        <PricingTable
          tiers={[
            {
              name: 'Starter',
              monthlyPrice: '$0',
              features: ['One workspace'],
              ctaHref: '/signup',
              ctaLabel: 'Start',
            },
            {
              name: 'Growth',
              monthlyPrice: '$24',
              features: ['Unlimited workspaces', 'Priority support'],
              highlight: true,
              ctaHref: '/signup',
              ctaLabel: 'Start trial',
            },
          ]}
        />
      </Section>
    </main>
  );
}

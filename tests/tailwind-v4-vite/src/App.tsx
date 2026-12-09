import { useState } from 'react';
import {
  BarChart,
  Button,
  Dialog,
  FeatureGrid,
  Hero,
  Section,
  StatBand,
  Testimonial,
} from '@slipstream-ui/core';

export function App() {
  const [open, setOpen] = useState(false);

  return (
    <main>
      <Section padding="xl">
        <Hero
          eyebrow="Tailwind v4 fixture"
          title="Vite + React on Tailwind CSS 4"
          description="The same published entry points, compiled by the v4 Vite plugin."
          level={1}
          actions={
            <Button asChild>
              <a href="#blocks">See the blocks</a>
            </Button>
          }
        />
      </Section>

      <Section id="blocks" padding="lg" tone="muted">
        <FeatureGrid
          columns={3}
          features={[
            { title: 'Marketing blocks', description: 'Hero and FeatureGrid render from the package.' },
            { title: 'Charts', description: 'BarChart hydrates as a client island.' },
            { title: 'Overlays', description: 'Dialog uses the semantic overlay tokens.' },
          ]}
        />
      </Section>

      <Section padding="md">
        <StatBand
          columns={2}
          items={[
            { value: '8.4', label: 'Vite' },
            { value: '4.x', label: 'Tailwind CSS' },
          ]}
        />
      </Section>

      <Section padding="lg">
        <div className="grid gap-6 lg:grid-cols-2" data-fixture="overlays">
          <div className="space-y-3">
            <Button onClick={() => setOpen(true)}>Open overlay</Button>
            <Dialog open={open} onOpenChange={setOpen} title="Vite dialog">
              A client-only overlay rendered with the v4 theme.
            </Dialog>
          </div>
          <div data-fixture="chart">
            <BarChart
              title="Signups by month"
              data={[
                { month: 'Aug', signups: 42 },
                { month: 'Sep', signups: 58 },
                { month: 'Oct', signups: 71 },
              ]}
              series={[{ key: 'signups', label: 'Signups' }]}
              xKey="month"
            />
          </div>
        </div>
      </Section>

      <Section padding="lg" tone="inverse">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">Inverse band</h2>
          <p className="mt-3 text-inverse-muted-foreground">
            Inverse tokens scope to this section in the Vite build too.
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <Testimonial
          quote="Vite compiles the same component source and the same v4 theme."
          name="Fixture maintainer"
          role="Slipstream UI"
        />
      </Section>
    </main>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { CORE_COMPONENT_COUNT, AI_COMPONENT_COUNT, COMPONENT_COUNT } from '@/lib/component-count';
import { withSeo } from '@/lib/seo';
import { ROADMAP, type RoadmapState } from '@/lib/roadmap';

export const metadata: Metadata = withSeo('/docs/roadmap', {
  title: 'Roadmap',
  description:
    'The 0.x to 1.0 roadmap for Slipstream UI: what shipped, what is next, the stability guarantees, and the promises that come with 1.0.',
});

const stateStyles: Record<RoadmapState, string> = {
  shipped: 'border-success/40 bg-card text-success',
  next: 'border-primary/40 bg-primary/10 text-primary',
  planned: 'border-border bg-muted text-muted-foreground',
};

const stateLabels: Record<RoadmapState, string> = {
  shipped: 'Shipped',
  next: 'In release',
  planned: 'Planned',
};

export default function RoadmapPage() {
  return (
    <div>
      <h1 className="scroll-m-20 text-3xl font-bold tracking-tight sm:text-4xl">Roadmap</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Slipstream UI follows semantic versioning through 0.x and freezes the API at 1.0. The library
        currently ships {COMPONENT_COUNT} components ({CORE_COMPONENT_COUNT} core + {AI_COMPONENT_COUNT} AI),
        each with a machine-readable manifest, tests and documentation.
      </p>

      <div className="mt-10 space-y-6">
        {ROADMAP.map((release) => (
          <section key={release.version} className="rounded-xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">{release.version}</h2>
              <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${stateStyles[release.state]}`}>
                {stateLabels[release.state]}
              </span>
              <span className="text-sm text-muted-foreground">{release.window}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-foreground">{release.focus}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {release.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-border bg-muted/30 p-6 text-sm text-muted-foreground">
        <p>
          Need something that is not on the list? Open a{' '}
          <a className="text-primary underline underline-offset-2 hover:text-primary/80" href="https://github.com/michaelmcshinsky/slipstream-ui/issues">
            GitHub issue
          </a>{' '}
          or read the{' '}
          <Link className="text-primary underline underline-offset-2 hover:text-primary/80" href="/changelog">
            changelog
          </Link>{' '}
          for what already shipped.
        </p>
      </div>
    </div>
  );
}

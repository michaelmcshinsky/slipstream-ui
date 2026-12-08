import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Button,
  CTASection,
  FeatureGrid,
  Hero,
  Testimonial,
} from '@slipstream-ui/core';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/templates/landing', {
  title: 'Landing page template',
  description:
    'A page generated from the "landing" PAGE_RECIPE: hero with a single h1, feature grid, testimonial and CTA band composed from Slipstream blocks. The docs chrome stands in for the recipe\'s site-header/site-footer sections.',
});

/**
 * Generated from the "landing" PAGE_RECIPE (see /docs/page-recipes and
 * /llm/recipes/landing.md). The recipe's chrome sections (site-header,
 * site-footer) are provided by the docs shell here; the content sections below
 * are the recipe's marketing blocks in order. Optional sections (logo cloud,
 * stat band, pricing teaser, newsletter) are omitted rather than fabricated.
 */
export default function LandingTemplatePage() {
  return (
    <div>
      <Hero
        eyebrow="Component library"
        title="Ship UI that agents can validate"
        description="Slipstream UI pairs every component with a machine-readable manifest, so AI-generated interfaces stay consistent, accessible and on-spec."
        actions={
          <>
            <Button asChild>
              <Link href="/docs/getting-started">Get started</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs/components">Browse components</Link>
            </Button>
          </>
        }
        size="lg"
      />

      <section id="features" className="mt-14 scroll-m-20">
        <FeatureGrid
          columns={3}
          features={[
            {
              title: 'Machine-readable manifests',
              description:
                'Every component ships a COMPONENT_MANIFEST with props, anti-patterns, accessibility requirements and composition rules.',
            },
            {
              title: 'Agent tooling built in',
              description:
                'MCP tools and a CLI validate generated JSX against the manifests before it ships — no hallucinated props.',
            },
            {
              title: 'Accessible by default',
              description:
                'Keyboard operation, focus management and jest-axe coverage are part of the component contract, not an afterthought.',
            },
          ]}
        />
      </section>

      <section id="proof" className="mt-14 scroll-m-20">
        <Testimonial
          variant="card"
          quote="The manifest-driven API meant the agent-generated dashboard matched our design system on the first pass — validate_usage caught the rest."
          name="Alex Rivera"
          role="Design engineer"
          company="Northwind"
        />
      </section>

      <div className="mt-14">
        <CTASection
          tone="brand"
          align="center"
          title="Start building with manifests"
          description="Install the CLI, add your first component, and let your agent validate every diff."
          actions={
            <Button asChild>
              <Link href="/docs/installation">Installation guide</Link>
            </Button>
          }
        />
      </div>
    </div>
  );
}

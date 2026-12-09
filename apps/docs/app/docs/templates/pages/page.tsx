import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@slipstream-ui/ai';
import { SAMPLE_PAGES, TEMPLATE_REQUIREMENTS } from '@slipstream-ui/templates/content';
import type { TemplateId } from '@slipstream-ui/templates/content';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/templates/pages', {
  title: 'Page templates',
  description:
    'Eleven typed, content-driven page templates for marketing, content, directory, form, calculator and dashboard pages, with Sanity, Contentful, Storyblok, Payload and WordPress REST adapters.',
});

const ORDER: TemplateId[] = [
  'landing',
  'industry-hub',
  'resource-hub',
  'article',
  'directory',
  'profile',
  'pricing',
  'careers',
  'lead-form',
  'calculator',
  'trends',
];

export default function PageTemplatesIndex() {
  return (
    <div className="space-y-12">
      <header>
        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Templates</p>
        <h1 className="mt-2 text-4xl font-bold">Page templates</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Eleven page shapes that render from one typed <code>PageContent</code> object. The same
          object can come from a hand-written file or a CMS adapter; the templates contain no copy
          of their own.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold">Choose a template</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ORDER.map((id) => {
            const requirement = TEMPLATE_REQUIREMENTS[id];
            return (
              <Link
                key={id}
                href={`/docs/templates/pages/${id}`}
                className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold group-hover:text-primary-ink">{id}</h3>
                  <span className="text-xs text-muted-foreground">{SAMPLE_PAGES[id].sections.length} sections</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{requirement.description}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  Required: {requirement.required.join(', ')}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">The content model</h2>
        <p className="text-muted-foreground">
          Every template accepts the same shape: SEO fields, optional site chrome and an ordered
          list of typed sections. Unknown sections and missing required sections fail before
          publishing through <code>validateTemplateContent</code>.
        </p>
        <CodeBlock
          language="ts"
          code={`import type { PageContent } from '@slipstream-ui/templates';

const content: PageContent<'landing'> = {
  template: 'landing',
  seo: {
    title: 'Northwind | Operations software',
    description: 'Plan work and track revenue in one workspace.',
    canonical: 'https://example.com/',
  },
  chrome: {
    brand: { label: 'Northwind', href: '/' },
    nav: [{ label: 'Platform', href: '/platform' }],
    footer: {
      columns: [{ title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] }],
    },
  },
  sections: [
    { kind: 'hero', title: 'Run the whole business from one workspace' },
    { kind: 'cta', title: 'See your next quarter', actions: [{ label: 'Start free', href: '/signup' }] },
  ],
};`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">CMS adapters</h2>
        <p className="text-muted-foreground">
          Adapters normalize provider JSON into the same shape. They are plain functions, so no CMS
          SDK becomes a dependency of the library or the templates package.
        </p>
        <CodeBlock
          language="ts"
          code={`import { fromSanity, fromWordPress } from '@slipstream-ui/templates/content';
import { LandingTemplate } from '@slipstream-ui/templates';

// Same PageContent shape whether the editor used WordPress or Sanity.
const page = process.env.CMS === 'sanity'
  ? fromSanity(await sanityClient.fetch(query))
  : fromWordPress(await fetch(\`\${WP_URL}/wp-json/wp/v2/pages?slug=\${slug}\`).then(r => r.json()));

export default function Page() {
  return <LandingTemplate content={page} />;
}`}
        />
        <p className="text-sm text-muted-foreground">
          The package ships <code>fromWordPress</code>, <code>fromSanity</code>,{' '}
          <code>fromContentful</code>, <code>fromStoryblok</code> and <code>fromPayload</code>.
          WordPress maps ACF flexible content plus Yoast fields; the others map their structured
          section or block arrays.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Programmatic routes</h2>
        <p className="text-muted-foreground">
          A list of entities becomes an index plus one route per item. Use the result with Next
          static params, React Router routes or an sitemap generator.
        </p>
        <CodeBlock
          language="ts"
          code={`import { buildCollectionRoutes } from '@slipstream-ui/templates/content';

const { index, items } = buildCollectionRoutes(consultants, {
  indexPath: '/directory',
  indexContent: () => directoryIndex,
  itemPath: (consultant) => \`/directory/\${consultant.slug}\`,
  itemContent: (consultant) => profileFor(consultant),
});

// Next: export async function generateStaticParams() {
//   return items.map((route) => ({ slug: route.path.split('/').pop()! }));
// }`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Headless WordPress notes</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          <li>
            Expose ACF flexible content as a repeater on the page post type and keep the layout row
            names aligned with the section <code>kind</code> values.
          </li>
          <li>
            Keep Yoast (or Rank Math) as the SEO source; the adapter reads title, description and
            canonical from <code>yoast_head_json</code>.
          </li>
          <li>
            Render the page with a client component wrapper if the editor previews interactivity;
            the marketing templates are otherwise static markup.
          </li>
          <li>
            Cache the normalized <code>PageContent</code> per slug and invalidate on publish so the
            CMS does not run on every render.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Required and optional sections</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-sm">
            <caption className="px-3 py-2 text-left text-xs text-muted-foreground">
              Template contracts enforced by validateTemplateContent.
            </caption>
            <thead className="bg-muted/50 text-left">
              <tr>
                <th scope="col" className="border-b border-border px-3 py-2 font-medium">Template</th>
                <th scope="col" className="border-b border-border px-3 py-2 font-medium">Required</th>
                <th scope="col" className="border-b border-border px-3 py-2 font-medium">Optional</th>
              </tr>
            </thead>
            <tbody>
              {ORDER.map((id) => (
                <tr key={id} className="border-b border-border last:border-0">
                  <th scope="row" className="px-3 py-2 text-left font-medium">
                    <Link href={`/docs/templates/pages/${id}`} className="hover:text-primary-ink">
                      {id}
                    </Link>
                  </th>
                  <td className="px-3 py-2 text-muted-foreground">
                    {TEMPLATE_REQUIREMENTS[id].required.join(', ')}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {TEMPLATE_REQUIREMENTS[id].optional.join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

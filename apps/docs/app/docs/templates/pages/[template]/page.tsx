import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeBlock } from '@slipstream-ui/ai';
import { SAMPLE_PAGES, TEMPLATE_REQUIREMENTS, buildMetadata } from '@slipstream-ui/templates/content';
import type { TemplateId } from '@slipstream-ui/templates/content';
import { TemplatePreview } from '@/components/template-preview';
import { withSeo } from '@/lib/seo';

type PageProps = { params: Promise<{ template: string }> };

const COMPONENT_NAMES: Record<TemplateId, string> = {
  landing: 'LandingTemplate',
  'industry-hub': 'IndustryHubTemplate',
  'resource-hub': 'ResourceHubTemplate',
  article: 'ArticleTemplate',
  directory: 'DirectoryTemplate',
  profile: 'ProfileTemplate',
  trends: 'TrendsTemplate',
  'lead-form': 'LeadFormTemplate',
  calculator: 'CalculatorTemplate',
  pricing: 'PricingTemplate',
  careers: 'CareersTemplate',
};

function isTemplateId(value: string): value is TemplateId {
  return Object.prototype.hasOwnProperty.call(SAMPLE_PAGES, value);
}

export function generateStaticParams() {
  return Object.keys(SAMPLE_PAGES).map((template) => ({ template }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { template } = await params;
  if (!isTemplateId(template)) return withSeo('/docs/templates/pages', { title: 'Template not found' });
  const metadata = buildMetadata(SAMPLE_PAGES[template]);
  return withSeo(`/docs/templates/pages/${template}`, {
    title: `${template} template`,
    description: metadata.description,
  });
}

export default async function PageTemplateDetail({ params }: PageProps) {
  const { template } = await params;
  if (!isTemplateId(template)) notFound();

  const content = SAMPLE_PAGES[template];
  const requirement = TEMPLATE_REQUIREMENTS[template];
  const componentName = COMPONENT_NAMES[template];

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          <Link href="/docs/templates/pages" className="hover:text-foreground">
            Page templates
          </Link>{' '}
          / {template}
        </p>
        <h1 className="mt-2 text-4xl font-bold">{componentName}</h1>
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{requirement.description}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Template id <code>{template}</code>. SEO title: {content.seo.title}
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold">Live preview</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Rendered from the exported sample content below. Site chrome is removed here so the
          preview can live inside the docs shell.
        </p>
        <div className="mt-6">
          <TemplatePreview content={content} />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Required sections</h2>
          <p className="mt-2 text-sm text-muted-foreground">{requirement.required.join(', ')}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Optional sections</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {requirement.optional.length ? requirement.optional.join(', ') : 'None'}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Render it</h2>
        <CodeBlock
          language="tsx"
          code={`import { ${componentName} } from '@slipstream-ui/templates';
import { buildMetadata } from '@slipstream-ui/templates/content';
import { page } from './content'; // typed PageContent from a file or CMS adapter

export const metadata = buildMetadata(page);

export default function Page() {
  return <${componentName} content={page} />;
}`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sample content</h2>
        <p className="text-sm text-muted-foreground">
          Copy this object as the starting point, or map the same shape from a CMS adapter.
        </p>
        <CodeBlock language="json" code={JSON.stringify(content, null, 2)} />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">SEO and validation</h2>
        <CodeBlock
          language="ts"
          code={`import { validateTemplateContent } from '@slipstream-ui/templates/content';

const check = validateTemplateContent(page);
if (!check.valid) {
  throw new Error(\`Missing: \${check.missing.join(', ')}; unsupported: \${check.unsupported.join(', ')}\`);
}`}
        />
        <p className="text-sm text-muted-foreground">
          <code>buildMetadata</code> returns a router-agnostic title, description, canonical and
          Open Graph/Twitter block. Pass it to Next <code>generateMetadata</code>, a React Router
          head manager or Inertia.
        </p>
      </section>
    </div>
  );
}

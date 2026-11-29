import type { Metadata } from 'next';
import { CodeBlock } from '@slipstream-ui/ai';

import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/guides/seo', {
  title: 'SEO & structured data',
  description:
    'Router-agnostic metadata, JSON-LD, sitemap and robots helpers from @slipstream-ui/core — examples for Next.js, Inertia and React Router.',
});

const SITE = `{ name: 'Acme Docs', url: 'https://docs.acme.dev' }`;

export default function SeoGuidePage() {
  return (
    <div>
      <h1 className="scroll-m-20 text-3xl font-bold tracking-tight sm:text-4xl">
        SEO &amp; structured data
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        <code className="text-foreground">@slipstream-ui/core</code> ships pure-function SEO
        helpers in <code className="text-foreground">utils/seo</code> plus the{' '}
        <a href="/docs/components/json-ld" className="text-primary underline-offset-4 hover:underline">
          JsonLd
        </a>{' '}
        component. No router is a hard dependency — you map the outputs onto your framework&apos;s
        head API.
      </p>

      <h2 id="metadata" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        Metadata
      </h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        <code className="text-foreground">buildSeoMetadata</code> returns title, description,
        canonical, robots, Open Graph and Twitter card fields. Feed it to whichever head API your
        router uses.
      </p>

      <h3 className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight">Next.js App Router</h3>
      <CodeBlock
        language="tsx"
        code={`import type { Metadata } from 'next';
import { buildSeoMetadata } from '@slipstream-ui/core';

const site = ${SITE};

export const metadata: Metadata = buildSeoMetadata({
  site,
  title: 'Pricing',
  description: 'Simple, transparent pricing.',
  path: '/pricing',
  image: { url: '/og/pricing.png', width: 1200, height: 630 },
});`}
      />
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        Next accepts <code className="text-foreground">openGraph</code>,{' '}
        <code className="text-foreground">twitter</code>, <code className="text-foreground">alternates.canonical</code>{' '}
        and <code className="text-foreground">robots</code> directly — map <code className="text-foreground">canonical</code>{' '}
        to <code className="text-foreground">alternates.canonical</code> if you prefer explicit keys.
      </p>

      <h3 className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight">Inertia.js</h3>
      <CodeBlock
        language="tsx"
        code={`import { Head } from '@inertiajs/react';
import { buildSeoMetadata } from '@slipstream-ui/core';

const site = ${SITE};

export default function Pricing() {
  const meta = buildSeoMetadata({
    site,
    title: 'Pricing',
    description: 'Simple, transparent pricing.',
    path: '/pricing',
  });

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.canonical && <link rel="canonical" href={meta.canonical} />}
        <meta property="og:title" content={meta.openGraph.title} />
        <meta property="og:description" content={meta.openGraph.description} />
        <meta property="og:url" content={meta.openGraph.url} />
        <meta property="og:site_name" content={meta.openGraph.siteName} />
        <meta name="twitter:card" content={meta.twitter.card} />
      </Head>
      {/* page content */}
    </>
  );
}`}
      />

      <h3 className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight">React Router</h3>
      <CodeBlock
        language="tsx"
        code={`import { buildSeoMetadata } from '@slipstream-ui/core';

const site = ${SITE};

export async function clientLoader() {
  // meta() runs per-route; build inside the route module.
}

export function meta({ location }: { location: Location }) {
  const seo = buildSeoMetadata({
    site,
    title: 'Pricing',
    description: 'Simple, transparent pricing.',
    path: location.pathname,
  });
  return [
    { title: seo.title },
    { name: 'description', content: seo.description },
    { tagName: 'link', rel: 'canonical', href: seo.canonical },
    { property: 'og:title', content: seo.openGraph.title },
    { property: 'og:description', content: seo.openGraph.description },
    { name: 'twitter:card', content: seo.twitter.card },
  ];
}`}
      />

      <h2 id="json-ld" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        JSON-LD structured data
      </h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Six builders cover the common entities. Each returns a plain schema.org object — render it
        with <a href="/docs/components/json-ld" className="text-primary underline-offset-4 hover:underline">JsonLd</a>{' '}
        in React, or <code className="text-foreground">serializeJsonLd</code> in non-React SSR.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border text-muted-foreground">
            <tr>
              <th className="py-2 pr-4 font-medium">Builder</th>
              <th className="py-2 font-medium">Emits</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4"><code>organizationJsonLd(site)</code></td>
              <td className="py-2 text-muted-foreground">Organization with logo, sameAs, contact point</td>
            </tr>
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4"><code>webSiteJsonLd(site, description?)</code></td>
              <td className="py-2 text-muted-foreground">WebSite with publisher and language</td>
            </tr>
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4"><code>softwareApplicationJsonLd(input)</code></td>
              <td className="py-2 text-muted-foreground">SoftwareApplication + Offer, version, repository</td>
            </tr>
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4"><code>articleJsonLd(input)</code></td>
              <td className="py-2 text-muted-foreground">Article with dates, author, publisher</td>
            </tr>
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4"><code>faqJsonLd(&#123; site, items &#125;)</code></td>
              <td className="py-2 text-muted-foreground">FAQPage from visible Q&amp;A pairs</td>
            </tr>
            <tr>
              <td className="py-2 pr-4"><code>breadcrumbJsonLd(&#123; site, items &#125;)</code></td>
              <td className="py-2 text-muted-foreground">BreadcrumbList with numbered items</td>
            </tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        language="tsx"
        code={`import {
  JsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
  webSiteJsonLd,
} from '@slipstream-ui/core';

const site = ${SITE};

export default function ArticlePage({ post }) {
  return (
    <article>
      <JsonLd data={articleJsonLd({
        site,
        headline: post.title,
        description: post.excerpt,
        url: '/blog/' + post.slug,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
      })} />
      <JsonLd data={breadcrumbJsonLd({
        site,
        items: [
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: '/blog/' + post.slug },
        ],
      })} />
      {/* visible article content — schema must match what's on the page */}
    </article>
  );
}`}
      />
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        Structured data must describe content visible on the page — FAQ markup for hidden Q&amp;A
        or Article markup for unrelated posts can earn a manual action.
      </p>

      <h2 id="sitemap-robots" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        Sitemap &amp; robots.txt
      </h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        <code className="text-foreground">sitemapXml</code> and{' '}
        <code className="text-foreground">robotsTxt</code> serialize the two crawler files every
        site needs. Serve them from a route handler or static file.
      </p>
      <CodeBlock
        language="ts"
        code={`import { robotsTxt, sitemapXml } from '@slipstream-ui/core';

const site = ${SITE};

// app/sitemap.ts (Next.js) or a build-time script
export function sitemap() {
  return sitemapXml(site, [
    { url: '/', changefreq: 'weekly', priority: 1 },
    { url: '/docs', lastmod: '2026-01-15' },
    { url: '/blog/hello-world', lastmod: '2026-01-10', changefreq: 'monthly' },
  ]);
}

// app/robots.ts
export function robots() {
  return robotsTxt({
    site,
    disallow: ['/admin', '/api'],
  });
}`}
      />
    </div>
  );
}

import { describe, expect, it } from 'vitest';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildSeoMetadata,
  faqJsonLd,
  organizationJsonLd,
  robotsTxt,
  serializeJsonLd,
  sitemapXml,
  softwareApplicationJsonLd,
  webSiteJsonLd,
  type SeoSite,
} from './seo';

const SITE: SeoSite = {
  name: 'Acme Docs',
  url: 'https://docs.acme.dev',
  logo: '/logo.png',
  sameAs: ['https://github.com/acme'],
  contactEmail: 'hi@acme.dev',
};

describe('organizationJsonLd', () => {
  it('builds an Organization node with stable ids and absolute urls', () => {
    const schema = organizationJsonLd(SITE);
    expect(schema['@type']).toBe('Organization');
    expect(schema['@id']).toBe('https://docs.acme.dev/#organization');
    expect(schema.url).toBe('https://docs.acme.dev');
    expect(schema.logo).toEqual({
      '@type': 'ImageObject',
      url: 'https://docs.acme.dev/logo.png',
    });
    expect(schema.sameAs).toEqual(['https://github.com/acme']);
    expect(schema.contactPoint).toMatchObject({ email: 'hi@acme.dev' });
  });

  it('omits optional fields when not provided', () => {
    const schema = organizationJsonLd({ name: 'Bare', url: 'https://bare.dev' });
    expect(schema.logo).toBeUndefined();
    expect(schema.sameAs).toBeUndefined();
    expect(schema.contactPoint).toBeUndefined();
  });
});

describe('webSiteJsonLd', () => {
  it('references the organization as publisher', () => {
    const schema = webSiteJsonLd(SITE, 'Acme documentation');
    expect(schema['@type']).toBe('WebSite');
    expect(schema.publisher).toEqual({ '@id': 'https://docs.acme.dev/#organization' });
    expect(schema.inLanguage).toBe('en');
    expect(schema.description).toBe('Acme documentation');
  });

  it('honors a custom inLanguage', () => {
    expect(webSiteJsonLd({ ...SITE, inLanguage: 'es' }).inLanguage).toBe('es');
  });
});

describe('softwareApplicationJsonLd', () => {
  it('builds a SoftwareApplication/SoftwareSourceCode node', () => {
    const schema = softwareApplicationJsonLd({
      site: SITE,
      name: 'Acme Kit',
      description: 'A component kit.',
      version: '1.2.0',
      repository: 'https://github.com/acme/kit',
      featureList: ['Accessible', 'Typed'],
      price: '0',
      screenshot: '/og.png',
    });
    expect(schema['@type']).toEqual(['SoftwareApplication', 'SoftwareSourceCode']);
    expect(schema.softwareVersion).toBe('1.2.0');
    expect(schema.codeRepository).toBe('https://github.com/acme/kit');
    expect(schema.screenshot).toBe('https://docs.acme.dev/og.png');
    expect(schema.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: 'USD' });
  });

  it('omits offers when no price is given', () => {
    const schema = softwareApplicationJsonLd({ site: SITE, description: 'x' });
    expect(schema.offers).toBeUndefined();
    expect(schema.name).toBe('Acme Docs');
  });
});

describe('articleJsonLd', () => {
  it('builds an Article node with resolved url and dates', () => {
    const schema = articleJsonLd({
      site: SITE,
      headline: 'Shipping fast',
      description: 'How we ship.',
      url: '/blog/shipping',
      dateModified: '2026-01-10',
      author: { name: 'Ada', url: '/team/ada' },
    });
    expect(schema['@type']).toBe('Article');
    expect(schema.url).toBe('https://docs.acme.dev/blog/shipping');
    expect(schema.mainEntityOfPage).toEqual({
      '@type': 'WebPage',
      '@id': 'https://docs.acme.dev/blog/shipping',
    });
    expect(schema.datePublished).toBe('2026-01-10');
    expect(schema.dateModified).toBe('2026-01-10');
    expect(schema.author).toEqual({
      '@type': 'Person',
      name: 'Ada',
      url: 'https://docs.acme.dev/team/ada',
    });
  });

  it('defaults the author to the organization', () => {
    const schema = articleJsonLd({
      site: SITE,
      headline: 'h',
      description: 'd',
      url: 'https://other.dev/x',
    });
    expect(schema.url).toBe('https://other.dev/x');
    expect(schema.author).toMatchObject({ '@type': 'Organization', name: 'Acme Docs' });
    expect(schema.datePublished).toBeUndefined();
  });
});

describe('faqJsonLd', () => {
  it('maps items to Question/Answer entities', () => {
    const schema = faqJsonLd({
      site: SITE,
      items: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(schema['@type']).toBe('FAQPage');
    expect(schema.mainEntity).toEqual([
      {
        '@type': 'Question',
        name: 'Q?',
        acceptedAnswer: { '@type': 'Answer', text: 'A.' },
      },
    ]);
  });
});

describe('breadcrumbJsonLd', () => {
  it('numbers items from 1 and resolves urls', () => {
    const schema = breadcrumbJsonLd({
      site: SITE,
      items: [
        { name: 'Home', url: '/' },
        { name: 'Docs', url: '/docs' },
      ],
    });
    expect(schema['@type']).toBe('BreadcrumbList');
    expect(schema.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://docs.acme.dev/' },
      { '@type': 'ListItem', position: 2, name: 'Docs', item: 'https://docs.acme.dev/docs' },
    ]);
  });
});

describe('buildSeoMetadata', () => {
  it('builds title, canonical, OG and Twitter surfaces', () => {
    const meta = buildSeoMetadata({
      site: SITE,
      title: 'SEO helpers',
      description: 'Router-agnostic SEO.',
      path: '/docs/seo',
      image: { url: '/og.png', width: 1200, height: 630, alt: 'OG' },
    });
    expect(meta.title).toBe('SEO helpers');
    expect(meta.canonical).toBe('https://docs.acme.dev/docs/seo');
    expect(meta.openGraph).toMatchObject({
      title: 'SEO helpers',
      url: 'https://docs.acme.dev/docs/seo',
      siteName: 'Acme Docs',
      type: 'website',
    });
    expect(meta.openGraph.images?.[0].url).toBe('https://docs.acme.dev/og.png');
    expect(meta.twitter.card).toBe('summary_large_image');
    expect(meta.twitter.images).toEqual(['https://docs.acme.dev/og.png']);
  });

  it('emits article times only for article type', () => {
    const meta = buildSeoMetadata({
      site: SITE,
      title: 'Post',
      description: 'd',
      type: 'article',
      publishedTime: '2026-01-01',
      modifiedTime: '2026-02-01',
    });
    expect(meta.openGraph.publishedTime).toBe('2026-01-01');
    expect(meta.openGraph.modifiedTime).toBe('2026-02-01');
    expect(meta.canonical).toBeUndefined();
    expect(meta.twitter.card).toBe('summary');
  });

  it('passes robots through', () => {
    const meta = buildSeoMetadata({
      site: SITE,
      title: 'Draft',
      description: 'd',
      robots: 'noindex, nofollow',
    });
    expect(meta.robots).toBe('noindex, nofollow');
  });
});

describe('sitemapXml', () => {
  it('serializes entries with escaped urls and optional fields', () => {
    const xml = sitemapXml(SITE, [
      { url: '/docs?a=1&b=2', lastmod: '2026-01-01', changefreq: 'weekly', priority: 0.8 },
      { url: 'https://cdn.acme.dev/x' },
    ]);
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<loc>https://docs.acme.dev/docs?a=1&amp;b=2</loc>');
    expect(xml).toContain('<lastmod>2026-01-01</lastmod>');
    expect(xml).toContain('<changefreq>weekly</changefreq>');
    expect(xml).toContain('<priority>0.8</priority>');
    expect(xml).toContain('<loc>https://cdn.acme.dev/x</loc>');
    expect(xml).toContain('</urlset>');
  });
});

describe('robotsTxt', () => {
  it('emits allow/disallow groups and a resolved sitemap line', () => {
    const txt = robotsTxt({ site: SITE, disallow: ['/admin'], allow: ['/public'] });
    expect(txt).toBe(
      'User-agent: *\nAllow: /public\nDisallow: /admin\n\nSitemap: https://docs.acme.dev/sitemap.xml\n'
    );
  });

  it('omits the sitemap line when sitemap is false', () => {
    const txt = robotsTxt({ site: SITE, sitemap: false });
    expect(txt).toBe('User-agent: *\n');
  });
});

describe('serializeJsonLd', () => {
  it('escapes < so string values cannot close the script tag', () => {
    const out = serializeJsonLd({ '@type': 'Thing', name: '</script><script>alert(1)' });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script>');
    expect(JSON.parse(out)['@type']).toBe('Thing');
  });

  it('serializes arrays', () => {
    expect(JSON.parse(serializeJsonLd([{ a: 1 }, { b: 2 }]))).toHaveLength(2);
  });
});

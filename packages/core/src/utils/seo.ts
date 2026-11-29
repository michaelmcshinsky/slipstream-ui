/**
 * Framework-agnostic SEO helpers: metadata objects, JSON-LD (schema.org)
 * builders, and sitemap/robots serializers.
 *
 * Everything here is a pure function — no React, no router, no fetch. Consumers
 * map `SeoMetadata` onto their framework's head API (Next.js `metadata`,
 * Inertia `<Head>`, React Router `meta()`) and render JSON-LD with `<JsonLd>`
 * or `serializeJsonLd` on the server.
 */

export type SeoSite = {
  /** Site name used in Organization/WebSite schema and social cards. */
  name: string;
  /** Absolute site origin, e.g. `https://example.com`. A path is allowed; only the origin is used for schema ids. */
  url: string;
  /** Logo URL for Organization schema — absolute or root-relative. */
  logo?: string;
  /** Same-as profile URLs (GitHub, X, npm, ...). */
  sameAs?: string[];
  /** Contact email surfaced as the organization's technical contact point. */
  contactEmail?: string;
  /** BCP-47 language tag for `inLanguage`; defaults to `en`. */
  inLanguage?: string;
};

/** Any schema.org-shaped object. Values are intentionally loose — JSON-LD is an open vocabulary. */
export type JsonLdObject = Record<string, unknown>;

export type SitemapEntry = {
  /** Root-relative path (`/docs`) or absolute URL. */
  url: string;
  /** ISO 8601 date of the last modification. */
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  /** Relative priority, 0.0–1.0. */
  priority?: number;
};

function originOf(site: SeoSite): string {
  return new URL(site.url).origin;
}

/** Resolve a root-relative path or absolute URL against the site origin. */
function absoluteUrl(site: SeoSite, url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const path = url.startsWith('/') ? url : `/${url}`;
  return `${originOf(site)}${path}`;
}

const ORGANIZATION_ID = (site: SeoSite) => `${originOf(site)}/#organization`;
const WEBSITE_ID = (site: SeoSite) => `${originOf(site)}/#website`;
const SOFTWARE_ID = (site: SeoSite) => `${originOf(site)}/#software`;
const inLanguage = (site: SeoSite) => site.inLanguage ?? 'en';

export function organizationJsonLd(site: SeoSite): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID(site),
    name: site.name,
    url: originOf(site),
    ...(site.logo
      ? { logo: { '@type': 'ImageObject', url: absoluteUrl(site, site.logo) } }
      : {}),
    ...(site.contactEmail
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'technical support',
            email: site.contactEmail,
            url: absoluteUrl(site, '/'),
          },
        }
      : {}),
    ...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
  };
}

export function webSiteJsonLd(site: SeoSite, description?: string): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID(site),
    name: site.name,
    url: originOf(site),
    ...(description ? { description } : {}),
    publisher: { '@id': ORGANIZATION_ID(site) },
    inLanguage: inLanguage(site),
    copyrightHolder: { '@id': ORGANIZATION_ID(site) },
  };
}

export type SoftwareApplicationJsonLdInput = {
  site: SeoSite;
  /** Defaults to `site.name`. */
  name?: string;
  description: string;
  /** Package or product version, e.g. "1.4.0". */
  version?: string;
  /** schema.org `applicationCategory`, e.g. "DeveloperApplication". */
  category?: string;
  subCategory?: string;
  /** Canonical product URL; defaults to the site origin. */
  url?: string;
  license?: string;
  repository?: string;
  keywords?: string;
  featureList?: string[];
  /** Offer price; omit for free/closed-source. `price: "0"` marks free software. */
  price?: string;
  priceCurrency?: string;
  /** Screenshot URL for rich results. */
  screenshot?: string;
};

export function softwareApplicationJsonLd({
  site,
  name,
  description,
  version,
  category = 'DeveloperApplication',
  subCategory,
  url,
  license,
  repository,
  keywords,
  featureList,
  price,
  priceCurrency = 'USD',
  screenshot,
}: SoftwareApplicationJsonLdInput): JsonLdObject {
  const productUrl = url ? absoluteUrl(site, url) : originOf(site);
  const productName = name ?? site.name;
  return {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'SoftwareSourceCode'],
    '@id': SOFTWARE_ID(site),
    name: productName,
    applicationCategory: category,
    ...(subCategory ? { applicationSubCategory: subCategory } : {}),
    operatingSystem: 'Any',
    url: productUrl,
    description,
    ...(version ? { softwareVersion: version } : {}),
    ...(license ? { license } : {}),
    ...(repository ? { codeRepository: repository } : {}),
    ...(keywords ? { keywords } : {}),
    ...(screenshot ? { screenshot: absoluteUrl(site, screenshot) } : {}),
    ...(featureList?.length ? { featureList } : {}),
    ...(price !== undefined
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency,
          },
        }
      : {}),
    publisher: { '@id': ORGANIZATION_ID(site) },
    isPartOf: { '@id': WEBSITE_ID(site) },
  };
}

export type ArticleJsonLdInput = {
  site: SeoSite;
  headline: string;
  description: string;
  /** Canonical article URL — absolute or root-relative. */
  url: string;
  /** ISO 8601 dates. `datePublished` defaults to `dateModified`. */
  datePublished?: string;
  dateModified?: string;
  /** Author name; defaults to the organization. */
  author?: { name: string; url?: string };
  image?: string;
};

export function articleJsonLd({
  site,
  headline,
  description,
  url,
  datePublished,
  dateModified,
  author,
  image,
}: ArticleJsonLdInput): JsonLdObject {
  const articleUrl = absoluteUrl(site, url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: articleUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    ...(datePublished || dateModified
      ? {
          datePublished: datePublished ?? dateModified,
          ...(dateModified ? { dateModified } : {}),
        }
      : {}),
    ...(image ? { image: absoluteUrl(site, image) } : {}),
    author: author
      ? { '@type': 'Person', name: author.name, ...(author.url ? { url: absoluteUrl(site, author.url) } : {}) }
      : { '@type': 'Organization', '@id': ORGANIZATION_ID(site), name: site.name },
    publisher: { '@id': ORGANIZATION_ID(site) },
    isPartOf: { '@id': WEBSITE_ID(site) },
    inLanguage: inLanguage(site),
  };
}

export function faqJsonLd({
  site,
  items,
}: {
  site: SeoSite;
  items: { question: string; answer: string }[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${originOf(site)}/#faq`,
    isPartOf: { '@id': WEBSITE_ID(site) },
    inLanguage: inLanguage(site),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd({
  site,
  items,
}: {
  site: SeoSite;
  items: { name: string; url: string }[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(site, item.url),
    })),
  };
}

export type SeoMetadataImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export type SeoMetadata = {
  title: string;
  description: string;
  /** Absolute canonical URL when `path` (or `url`) was provided. */
  canonical?: string;
  robots?: string;
  openGraph: {
    title: string;
    description: string;
    url?: string;
    siteName: string;
    type: 'website' | 'article';
    images?: SeoMetadataImage[];
    publishedTime?: string;
    modifiedTime?: string;
  };
  twitter: {
    card: 'summary' | 'summary_large_image';
    title: string;
    description: string;
    images?: string[];
  };
};

export type SeoMetadataInput = {
  site: SeoSite;
  title: string;
  description: string;
  /** Root-relative canonical path, e.g. `/docs/seo`. */
  path?: string;
  /** Social image — absolute URL, root-relative path, or `{ url, ... }` object. Defaults to no image. */
  image?: string | SeoMetadataImage;
  /** `article` emits `article:published_time`/`modified_time` when the dates are set. */
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Robots directive, e.g. `noindex` or `noindex, nofollow`. */
  robots?: string;
};

/**
 * Builds the per-page metadata surface shared by every router: title,
 * description, canonical, robots, Open Graph and Twitter card. Map the result
 * onto your framework's head API — Next.js `metadata`, Inertia `<Head>`,
 * React Router `meta()`.
 */
export function buildSeoMetadata({
  site,
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  robots,
}: SeoMetadataInput): SeoMetadata {
  const canonical = path ? absoluteUrl(site, path) : undefined;
  const imageObj: SeoMetadataImage | undefined =
    typeof image === 'string' ? { url: image } : image;
  const images = imageObj
    ? [{ ...imageObj, url: absoluteUrl(site, imageObj.url) }]
    : undefined;

  return {
    title,
    description,
    ...(canonical ? { canonical } : {}),
    ...(robots ? { robots } : {}),
    openGraph: {
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      siteName: site.name,
      type,
      ...(images ? { images } : {}),
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(images ? { images: images.map((img) => img.url) } : {}),
    },
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Serializes a sitemap.xml document. Entry `url`s may be absolute or root-relative. */
export function sitemapXml(site: SeoSite, entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const parts = [`    <url>`, `      <loc>${escapeXml(absoluteUrl(site, entry.url))}</loc>`];
      if (entry.lastmod) parts.push(`      <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      if (entry.changefreq) parts.push(`      <changefreq>${entry.changefreq}</changefreq>`);
      if (entry.priority !== undefined) parts.push(`      <priority>${entry.priority}</priority>`);
      parts.push(`    </url>`);
      return parts.join('\n');
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Serializes a robots.txt document. `sitemap` defaults to `/sitemap.xml`
 * resolved against the site origin; pass `false` to omit the Sitemap line.
 */
export function robotsTxt({
  site,
  sitemap = '/sitemap.xml',
  allow = [],
  disallow = [],
}: {
  site: SeoSite;
  sitemap?: string | false;
  allow?: string[];
  disallow?: string[];
}): string {
  const lines = ['User-agent: *'];
  for (const path of allow) lines.push(`Allow: ${path}`);
  for (const path of disallow) lines.push(`Disallow: ${path}`);
  const body = lines.join('\n');
  if (sitemap === false) return `${body}\n`;
  return `${body}\n\nSitemap: ${absoluteUrl(site, sitemap)}\n`;
}

/**
 * Serializes JSON-LD for a `<script type="application/ld+json">` tag.
 * `<` is escaped to a unicode escape so a string value can never close the
 * script element early — `JSON.stringify` alone does not escape it.
 */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

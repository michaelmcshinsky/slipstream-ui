import type { MetadataRoute } from 'next';
import { SAMPLE_PAGES } from '@slipstream-ui/templates/content';
import { ARTICLES } from '@/lib/articles';
import { FLAT_NAV } from '@/lib/nav';
import { RELEASE } from '@/lib/release';

const BASE_URL = 'https://slipstreamui.com';

/**
 * Sitemap priorities encode what the site wants indexed first. `lastModified`
 * comes from release.json so every surface describes the same release instead
 * of every deploy looking like a full-content change.
 */
const LAST_UPDATED = new Date(RELEASE.releaseDate);

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/changelog', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/playground', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/articles', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/accessibility', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/accessibility/scorecard', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/accessibility/conformance', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/accessibility/browser-support', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
];

/**
 * Routes linked from the docs shell that are tools rather than search
 * landing pages. They stay in the navigation but are kept out of the sitemap
 * so crawlers are not handed redirects or duplicate catalog URLs.
 */
const SITEMAP_EXCLUSIONS = new Set(['/storybook', '/storybook/']);

function priorityFor(href: string): number {
  if (href === '/docs') return 0.9;
  if (href === '/docs/getting-started' || href === '/docs/installation') return 0.85;
  if (href === '/docs/components') return 0.8;
  if (href.startsWith('/docs/components/')) return 0.6;
  if (href.startsWith('/docs/guides/')) return 0.7;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Seed with static paths so routes that appear in both STATIC_ROUTES and
  // FLAT_NAV (e.g. /playground) are only emitted once.
  const seen = new Set<string>(STATIC_ROUTES.map(({ path }) => path || '/'));

  const staticRoutes = STATIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency,
    priority,
  }));

  const docsRoutes = FLAT_NAV.filter((item) => {
    if (seen.has(item.href) || SITEMAP_EXCLUSIONS.has(item.href)) return false;
    seen.add(item.href);
    return item.href.startsWith('/');
  }).map((item) => ({
    url: `${BASE_URL}${item.href}`,
    lastModified: LAST_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: priorityFor(item.href),
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${BASE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const templateRoutes = Object.keys(SAMPLE_PAGES).map((template) => ({
    url: `${BASE_URL}/docs/templates/pages/${template}`,
    lastModified: LAST_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...docsRoutes, ...articleRoutes, ...templateRoutes];
}

import type { PageContent } from './types';

export type EntityRoute<T> = {
  path: string;
  content: PageContent;
  entity: T;
};

export type CollectionRoute = {
  path: string;
  content: PageContent;
};

function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) throw new Error('Route path must not be empty.');
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : withLeading;
}

/**
 * Turn a list of CMS entities into per-entity routes. Each entity gets the
 * path from `path` and the content from `content`, so a directory, profile or
 * careers collection generates static params without hand-written routes.
 */
export function buildEntityRoutes<T>(
  entities: readonly T[],
  options: {
    /** Route path for one entity, e.g. (post) => `/articles/${post.slug}`. */
    path: (entity: T, index: number) => string;
    /** Page content for one entity. */
    content: (entity: T, index: number) => PageContent;
  }
): EntityRoute<T>[] {
  const seen = new Set<string>();
  return entities.map((entity, index) => {
    const path = normalizePath(options.path(entity, index));
    if (seen.has(path)) throw new Error(`Duplicate route path: ${path}`);
    seen.add(path);
    return { path, content: options.content(entity, index), entity };
  });
}

/**
 * Build an index route plus one route per entity. Use the index for a
 * directory or resource hub and the item routes for profiles or articles.
 */
export function buildCollectionRoutes<T>(
  entities: readonly T[],
  options: {
    indexPath: string;
    indexContent: (entities: readonly T[]) => PageContent;
    itemPath: (entity: T, index: number) => string;
    itemContent: (entity: T, index: number) => PageContent;
  }
): { index: CollectionRoute; items: EntityRoute<T>[] } {
  return {
    index: {
      path: normalizePath(options.indexPath),
      content: options.indexContent(entities),
    },
    items: buildEntityRoutes(entities, {
      path: options.itemPath,
      content: options.itemContent,
    }),
  };
}

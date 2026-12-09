import { describe, expect, it } from 'vitest';
import { buildCollectionRoutes, buildEntityRoutes } from './routes';
import type { PageContent } from './types';

type Entity = { slug: string; name: string };

const entities: Entity[] = [
  { slug: 'atlas-studio', name: 'Atlas Studio' },
  { slug: 'fieldnote', name: 'Fieldnote' },
];

function content(name: string): PageContent {
  return {
    template: 'profile',
    seo: { title: name, description: `${name} profile` },
    sections: [{ kind: 'page-header', title: name }],
  };
}

describe('buildEntityRoutes', () => {
  it('maps a list of entities to one route each', () => {
    const routes = buildEntityRoutes(entities, {
      path: (entity) => `/directory/${entity.slug}`,
      content: (entity) => content(entity.name),
    });
    expect(routes.map((route) => route.path)).toEqual([
      '/directory/atlas-studio',
      '/directory/fieldnote',
    ]);
    expect(routes[0].entity.name).toBe('Atlas Studio');
    expect(routes[1].content.seo.title).toBe('Fieldnote');
  });

  it('normalizes missing leading and trailing slashes', () => {
    const routes = buildEntityRoutes([entities[0]], {
      path: (entity) => `directory/${entity.slug}/`,
      content: (entity) => content(entity.name),
    });
    expect(routes[0].path).toBe('/directory/atlas-studio');
  });

  it('rejects duplicate paths', () => {
    expect(() =>
      buildEntityRoutes(entities, {
        path: () => '/directory/same',
        content: (entity) => content(entity.name),
      })
    ).toThrow('Duplicate route path');
  });

  it('builds an index plus item routes', () => {
    const routes = buildCollectionRoutes(entities, {
      indexPath: '/directory',
      indexContent: () => ({
        template: 'directory',
        seo: { title: 'Directory', description: 'All profiles' },
        sections: [{ kind: 'page-header', title: 'Directory' }],
      }),
      itemPath: (entity) => `/directory/${entity.slug}`,
      itemContent: (entity) => content(entity.name),
    });
    expect(routes.index.path).toBe('/directory');
    expect(routes.items).toHaveLength(2);
  });
});

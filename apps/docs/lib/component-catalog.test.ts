import { describe, expect, it } from 'vitest';
import {
  buildCatalogSearch,
  countCatalog,
  filterCatalog,
  packageLabel,
  parseCatalogParams,
  runtimeLabel,
  type CatalogGroup,
} from './component-catalog';

const groups: CatalogGroup[] = [
  {
    title: 'Actions',
    items: [
      { label: 'Button', href: '/docs/components/button', tier: 'atom', description: 'Clickable action' },
      { label: 'CommandPalette', href: '/docs/components/command-palette', tier: 'molecule', description: 'Keyboard search' },
    ],
  },
  {
    title: 'AI chat',
    items: [
      {
        label: 'StreamingIndicator',
        href: '/docs/components/streaming-indicator',
        tier: 'atom',
        description: 'Generating dots',
      },
    ],
  },
];

describe('filterCatalog', () => {
  it('returns every group for an empty query and the all category', () => {
    const result = filterCatalog(groups, '', 'all');
    expect(countCatalog(result)).toBe(3);
    expect(result.map((group) => group.title)).toEqual(['Actions', 'AI chat']);
  });

  it('filters by label, description and category title', () => {
    expect(filterCatalog(groups, 'streaming', 'all')[0]?.items[0]?.label).toBe('StreamingIndicator');
    expect(filterCatalog(groups, 'clickable', 'all')[0]?.items[0]?.label).toBe('Button');
    expect(filterCatalog(groups, 'ai', 'all')[0]?.title).toBe('AI chat');
  });

  it('ANDs terms and is case-insensitive', () => {
    expect(countCatalog(filterCatalog(groups, 'KEYBOARD SEARCH', 'all'))).toBe(1);
    expect(countCatalog(filterCatalog(groups, 'keyboard button', 'all'))).toBe(0);
  });

  it('honours the category chip', () => {
    expect(countCatalog(filterCatalog(groups, '', 'Actions'))).toBe(2);
    expect(countCatalog(filterCatalog(groups, '', 'AI chat'))).toBe(1);
  });

  it('drops groups that have no matching items', () => {
    const result = filterCatalog(groups, 'streaming', 'all');
    expect(result).toHaveLength(1);
    expect(result[0]?.title).toBe('AI chat');
  });

  it('returns an empty list for an unmatched query', () => {
    expect(filterCatalog(groups, 'zzz-no-match', 'all')).toEqual([]);
    expect(countCatalog([])).toBe(0);
  });

  it('matches curated use-case keywords in addition to names and descriptions', () => {
    const withKeywords: CatalogGroup[] = [
      {
        title: 'AI chat',
        items: [
          {
            label: 'PromptInput',
            href: '/docs/components/prompt-input',
            description: 'Message composer',
            keywords: ['chat input', 'composer', 'stop generation'],
          },
          {
            label: 'DataTable',
            href: '/docs/components/data-table',
            description: 'Rows and columns',
            keywords: ['table with filters', 'sortable table'],
          },
        ],
      },
    ];
    expect(filterCatalog(withKeywords, 'chat input', 'all')[0]?.items[0]?.label).toBe('PromptInput');
    expect(filterCatalog(withKeywords, 'table with filters', 'all')[0]?.items[0]?.label).toBe('DataTable');
    expect(filterCatalog(withKeywords, 'sortable nonexistent', 'all')).toEqual([]);
  });

  it('round-trips q and category through URL params and ignores unknown categories', () => {
    expect(parseCatalogParams('?q=chat+input&category=AI+chat', groups)).toEqual({
      query: 'chat input',
      category: 'AI chat',
    });
    expect(parseCatalogParams('?category=no-such-group', groups)).toEqual({
      query: '',
      category: 'all',
    });
    expect(buildCatalogSearch('  table ', 'Actions')).toBe('?q=table&category=Actions');
    expect(buildCatalogSearch('', 'all')).toBe('');
  });

  it('labels the package and runtime badges for catalog cards', () => {
    expect(packageLabel('@slipstream-ui/core')).toBe('Core');
    expect(packageLabel('@slipstream-ui/ai')).toBe('AI');
    expect(packageLabel(undefined)).toBeUndefined();
    expect(runtimeLabel('rsc-safe')).toBe('RSC-safe');
    expect(runtimeLabel('client')).toBe('Client');
    expect(runtimeLabel(undefined)).toBeUndefined();
  });
});

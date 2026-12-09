import { describe, expect, it } from 'vitest';
import {
  CmsMappingError,
  fromContentful,
  fromPayload,
  fromSanity,
  fromStoryblok,
  fromWordPress,
} from './cms';

const sections = [
  { kind: 'page-header', title: 'Weekly rhythm', description: 'A cadence' },
  {
    kind: 'prose',
    blocks: [
      { type: 'paragraph', text: 'Most planning breaks between meetings.' },
      { type: 'heading', level: 2, text: 'Start from decisions' },
    ],
  },
];

const expected = {
  template: 'article',
  seo: {
    title: 'Weekly rhythm | Northwind',
    description: 'A cadence for operations teams.',
    canonical: 'https://example.com/resources/weekly-rhythm',
  },
  sections,
};

describe('CMS adapters', () => {
  it('maps WordPress ACF content and Yoast SEO to the shared shape', () => {
    const page = fromWordPress({
      title: { rendered: 'Weekly rhythm' },
      excerpt: { rendered: 'A cadence for operations teams.' },
      content: { rendered: '<p>Body</p>' },
      link: 'https://example.com/resources/weekly-rhythm',
      yoast_head_json: {
        title: 'Weekly rhythm | Northwind',
        description: 'A cadence for operations teams.',
        canonical: 'https://example.com/resources/weekly-rhythm',
      },
      acf: { template: 'article', sections },
    });
    expect(page).toEqual(expected);
  });

  it('maps the same content from Sanity', () => {
    const page = fromSanity({
      title: 'Weekly rhythm',
      template: 'article',
      seo: {
        title: 'Weekly rhythm | Northwind',
        description: 'A cadence for operations teams.',
        canonical: 'https://example.com/resources/weekly-rhythm',
      },
      sections,
    });
    expect(page).toEqual(expected);
  });

  it('maps Contentful fields', () => {
    const page = fromContentful({
      fields: {
        title: 'Weekly rhythm',
        template: 'article',
        seo: {
          fields: {
            title: 'Weekly rhythm | Northwind',
            description: 'A cadence for operations teams.',
            canonical: 'https://example.com/resources/weekly-rhythm',
          },
        },
        sections: sections.map((section) => ({ fields: section })),
      },
    });
    expect(page.template).toBe('article');
    expect(page.sections).toHaveLength(2);
  });

  it('maps Storyblok components', () => {
    const page = fromStoryblok({
      story: {
        name: 'Weekly rhythm',
        content: {
          component: 'page',
          template: 'article',
          seo: { title: 'Weekly rhythm | Northwind', description: 'A cadence.' },
          body: [
            { component: 'page_header', title: 'Weekly rhythm' },
            { component: 'prose', blocks: [{ type: 'paragraph', text: 'Body' }] },
          ],
        },
      },
    });
    expect(page.template).toBe('article');
    expect(page.sections[0].kind).toBe('page-header');
  });

  it('maps Payload layout blocks', () => {
    const page = fromPayload({
      doc: {
        title: 'Weekly rhythm',
        template: 'article',
        seo: { title: 'Weekly rhythm | Northwind', description: 'A cadence.' },
        layout: [
          { blockType: 'page_header', title: 'Weekly rhythm' },
          { blockType: 'prose', blocks: [{ type: 'paragraph', text: 'Body' }] },
        ],
      },
    });
    expect(page.template).toBe('article');
    expect(page.sections[1].kind).toBe('prose');
  });

  it('falls back to an article body for plain WordPress content', () => {
    const page = fromWordPress({
      title: { rendered: 'Plain post' },
      excerpt: { rendered: 'Summary' },
      content: { rendered: '<p>First paragraph.</p><p>Second paragraph.</p>' },
    });
    expect(page.template).toBe('article');
    expect(page.sections[0].kind).toBe('page-header');
    expect(page.sections[1].kind).toBe('prose');
    if (page.sections[1].kind === 'prose') {
      expect(page.sections[1].blocks).toHaveLength(2);
    }
  });

  it('throws an actionable path for an unknown section kind', () => {
    expect(() =>
      fromSanity({
        title: 'Bad page',
        sections: [{ kind: 'carousel' }],
      })
    ).toThrow(CmsMappingError);
    try {
      fromSanity({ title: 'Bad page', sections: [{ kind: 'carousel' }] });
    } catch (error) {
      expect(error).toBeInstanceOf(CmsMappingError);
      expect((error as CmsMappingError).path).toBe('sanity.sections[0]');
    }
  });
});

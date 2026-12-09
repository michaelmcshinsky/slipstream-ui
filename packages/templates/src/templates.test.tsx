import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import {
  SAMPLE_PAGES,
  TEMPLATE_COMPONENTS,
  TEMPLATE_REQUIREMENTS,
  buildMetadata,
  validateTemplateContent,
} from './index';
import type { PageContent, TemplateId } from './types';

const CASES = Object.entries(SAMPLE_PAGES) as [TemplateId, PageContent][];

describe('page templates', () => {
  it.each(CASES)('renders %s from a typed content object', async (id, content) => {
    const Component = TEMPLATE_COMPONENTS[id] as React.ComponentType<{ content: PageContent }>;
    const { container } = render(<Component content={content} />);

    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(container.querySelector('header')).toBeInTheDocument();
    if (id !== 'trends') expect(container.querySelector('footer')).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });

  it.each(CASES)('satisfies the %s required/optional contract', (id, content) => {
    expect(content.template).toBe(id);
    const validation = validateTemplateContent(content);
    expect(validation.missing).toEqual([]);
    expect(validation.unsupported).toEqual([]);
    expect(validation.valid).toBe(true);
  });

  it('reports missing required sections without rendering', () => {
    const validation = validateTemplateContent({
      template: 'landing',
      seo: { title: 'Landing', description: 'No hero yet.' },
      sections: [],
    });
    expect(validation.valid).toBe(false);
    expect(validation.missing).toContain('hero');
    expect(validation.missing).toContain('cta');
  });

  it('reports section kinds the template does not support', () => {
    const validation = validateTemplateContent({
      template: 'article',
      seo: { title: 'Article', description: 'Wrong section.' },
      sections: [
        { kind: 'page-header', title: 'Article' },
        { kind: 'calculator', title: 'Nope', currency: 'USD', resultLabel: 'Total', inputs: [] },
      ],
    });
    expect(validation.unsupported).toContain('calculator');
  });

  it('documents required and optional sections for every template', () => {
    for (const id of Object.keys(SAMPLE_PAGES)) {
      const requirement = TEMPLATE_REQUIREMENTS[id as TemplateId];
      expect(requirement.required.length).toBeGreaterThan(0);
      expect(requirement.description).not.toBe('');
    }
  });

  it('builds router-agnostic metadata from SEO fields', () => {
    const metadata = buildMetadata({
      seo: {
        title: 'Northwind',
        description: 'Operations software',
        canonical: 'https://example.com/',
        image: 'https://example.com/og.png',
      },
    });
    expect(metadata.title).toBe('Northwind');
    expect(metadata.alternates?.canonical).toBe('https://example.com/');
    expect(metadata.openGraph.images).toEqual(['https://example.com/og.png']);
    expect(metadata.twitter.card).toBe('summary_large_image');
  });
});

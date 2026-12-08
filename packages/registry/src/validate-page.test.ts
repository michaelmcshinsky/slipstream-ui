import { describe, expect, it } from 'vitest';
import { validatePage, type PageSpec } from './validate-page';
import { BLOCKS } from './blocks';
import { PAGE_RECIPES } from './page-recipes';
import { loadRegistry } from './index';

const SEO = {
  title: 'Acme — ship faster',
  description: 'The component library for AI-first interfaces.',
};

function codes(result: ReturnType<typeof validatePage>) {
  return result.issues.map((issue) => issue.code);
}

describe('block and page-recipe data', () => {
  it('ships unique block and recipe ids', () => {
    expect(new Set(BLOCKS.map((b) => b.id)).size).toBe(BLOCKS.length);
    expect(new Set(PAGE_RECIPES.map((r) => r.id)).size).toBe(PAGE_RECIPES.length);
  });

  it('every block points at a real component manifest id shape', () => {
    for (const block of BLOCKS) {
      expect(block.component).toMatch(/^[a-z0-9-]+$/);
      expect(block.slots.length).toBeGreaterThan(0);
    }
  });

  it('every recipe section references a known block or component id', { timeout: 20000 }, () => {
    const componentIds = new Set(loadRegistry().map((manifest) => manifest.id));
    const blockIds = new Set(BLOCKS.map((block) => block.id));
    for (const recipe of PAGE_RECIPES) {
      for (const section of recipe.sections) {
        const known = section.kind === 'component' ? componentIds.has(section.id) : blockIds.has(section.id);
        expect(known, `${recipe.id} -> ${section.id}`).toBe(true);
      }
    }
  });
});

describe('validatePage', () => {
  it('accepts a well-formed landing spec', () => {
    const spec: PageSpec = {
      recipe: 'landing',
      seo: SEO,
      sections: [
        { block: 'site-header', props: { brand: 'Acme', items: [{ label: 'Docs', href: '/docs' }] } },
        { block: 'hero', props: { title: 'Ship faster', media: { src: '/hero.png', alt: 'Dashboard preview' } } },
        { block: 'section-heading', props: { title: 'Features' } },
        { block: 'feature-grid', props: { features: [{ title: 'Fast', description: 'Quick builds' }] } },
        { block: 'cta-section', props: { title: 'Start free' } },
        { block: 'site-footer', props: { columns: [{ title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] }] } },
      ],
    };
    const result = validatePage(spec);
    expect(result.issues.filter((i) => i.severity === 'error')).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('rejects unknown blocks with an actionable fix', () => {
    const result = validatePage({
      seo: SEO,
      sections: [{ block: 'mega-hero' }],
    });
    expect(result.valid).toBe(false);
    expect(codes(result)).toContain('unknown-block');
    const issue = result.issues.find((i) => i.code === 'unknown-block');
    expect(issue?.fix).toContain('hero');
  });

  it('rejects invalid block slots', () => {
    const result = validatePage({
      seo: SEO,
      sections: [
        { block: 'hero', props: { title: 'Hi', headLine: 'oops', align: 'center' } },
      ],
    });
    expect(codes(result)).toContain('invalid-slot');
    const issue = result.issues.find((i) => i.code === 'invalid-slot');
    expect(issue?.fix).toContain('title');
    // align is a real Hero prop -> comes from the component manifest, allowed.
    expect(result.issues.filter((i) => i.code === 'invalid-slot')).toHaveLength(1);
  });

  it('requires mandatory slots', () => {
    const result = validatePage({
      seo: SEO,
      sections: [{ block: 'hero', props: { description: 'No title' } }],
    });
    expect(codes(result)).toContain('missing-slot');
  });

  it('flags image slots without alt text', () => {
    const result = validatePage({
      seo: SEO,
      sections: [
        { block: 'hero', props: { title: 'Hi', media: { src: '/h.png' } } },
      ],
    });
    expect(codes(result)).toContain('missing-alt');
  });

  it('catches multiple h1 blocks', () => {
    const result = validatePage({
      seo: SEO,
      sections: [
        { block: 'hero', props: { title: 'One' } },
        { block: 'page-header', props: { title: 'Two' } },
      ],
    });
    expect(codes(result)).toContain('multiple-h1');
  });

  it('honors a level prop override when counting h1s', () => {
    const result = validatePage({
      seo: SEO,
      sections: [
        { block: 'page-header', props: { title: 'Dir' } },
        { block: 'hero', props: { title: 'Sub', level: 2 } },
      ],
    });
    expect(codes(result)).not.toContain('multiple-h1');
  });

  it('catches skipped heading levels', () => {
    const result = validatePage({
      seo: SEO,
      sections: [
        { block: 'hero', props: { title: 'Top' } },
        { block: 'cta-section', props: { title: 'Mid' } },
        { block: 'section-heading', props: { title: 'Deep', level: 3 } },
      ],
    });
    // h1 -> h2 (cta) -> h2 default? section-heading defaults level 2; set level 3 via props is a component prop, not slot.
    // headingLevel is declared per block manifest (2), so levels are [1,2,2] -> no skip.
    // Force a skip with two h1-free jumps instead: hero(h1) then article-card(h3).
    const skipped = validatePage({
      seo: SEO,
      sections: [
        { block: 'page-header', props: { title: 'Dir' } },
        { block: 'article-card', props: { title: 'Post', href: '/p', media: { src: '/c.png', alt: 'Cover' } } },
      ],
    });
    expect(codes(skipped)).toContain('skipped-heading-level');
    expect(result.valid).toBe(true);
  });

  it('requires SEO title and description', () => {
    const result = validatePage({ sections: [{ block: 'hero', props: { title: 'Hi' } }] });
    expect(codes(result)).toEqual(expect.arrayContaining(['missing-seo-title', 'missing-seo-description']));
  });

  it('enforces required recipe sections', () => {
    const result = validatePage({
      recipe: 'landing',
      seo: SEO,
      sections: [{ block: 'hero', props: { title: 'Hi' } }],
    });
    expect(codes(result)).toContain('missing-section');
    const issue = result.issues.find((i) => i.code === 'missing-section');
    expect(issue?.message).toContain('site-header');
    expect(issue?.fix).toContain('site-header');
  });

  it('warns on sections outside the recipe and errors on missing required ones', () => {
    const result = validatePage({
      recipe: 'article',
      seo: SEO,
      sections: [
        { block: 'site-header', props: { brand: 'A', items: [] } },
        { block: 'page-header', props: { title: 'Post' } },
        { block: 'prose', props: { content: '# Hi' } },
        { block: 'pricing-table', props: { tiers: [] } },
        // site-footer deliberately omitted -> required by the article recipe
      ],
    });
    expect(codes(result)).toContain('unexpected-section'); // pricing-table
    expect(codes(result)).toContain('missing-section'); // site-footer
  });

  it('rejects sections naming neither block nor component', () => {
    const result = validatePage({
      seo: SEO,
      sections: [{ props: {} } as never],
    });
    expect(codes(result)).toContain('invalid-section');
  });

  it('validates component sections against the manifest', () => {
    const result = validatePage({
      seo: SEO,
      sections: [{ component: 'data-table' }],
    });
    // data-table has required props (columns/data) -> missing-required-prop
    expect(codes(result)).toContain('missing-required-prop');
    const ok = validatePage({
      seo: SEO,
      sections: [{ component: 'badge', props: { children: 'New' } }],
    });
    expect(ok.issues.filter((i) => i.severity === 'error' && i.code !== 'missing-h1')).toEqual([]);
  });

  it('accepts the blocks alias for sections', () => {
    const result = validatePage({
      seo: SEO,
      blocks: [{ block: 'hero', props: { title: 'Hi' } }],
    });
    expect(result.summary.sections).toBe(1);
  });
});

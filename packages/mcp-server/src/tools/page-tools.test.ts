import { describe, expect, it } from 'vitest';
import { listBlocksTool } from './list-blocks';
import { getPageTemplateTool } from './get-page-template';
import { validatePageTool } from './validate-page';

describe('list_blocks tool', () => {
  it('lists all blocks', async () => {
    const result = await listBlocksTool.handler({});
    const blocks = JSON.parse(result.content[0].text) as Array<{ id: string; category: string }>;
    expect(blocks.length).toBeGreaterThan(0);
    expect(blocks.some((block) => block.id === 'hero')).toBe(true);
  });

  it('filters by category', async () => {
    const result = await listBlocksTool.handler({ category: 'marketing' });
    const blocks = JSON.parse(result.content[0].text) as Array<{ category: string }>;
    expect(blocks.length).toBeGreaterThan(0);
    expect(blocks.every((block) => block.category === 'marketing')).toBe(true);
  });
});

describe('get_page_template tool', () => {
  it('lists recipes when no recipe id is given', async () => {
    const result = await getPageTemplateTool.handler({});
    const recipes = JSON.parse(result.content[0].text) as Array<{ id: string }>;
    expect(recipes.map((recipe) => recipe.id)).toContain('landing');
    expect(recipes.map((recipe) => recipe.id)).toContain('auth');
  });

  it('returns an ordered section plan and JSX skeleton for a recipe', async () => {
    const result = await getPageTemplateTool.handler({ recipe: 'landing' });
    const payload = JSON.parse(result.content[0].text) as {
      recipe: { id: string };
      sections: Array<{ id: string; required?: boolean; resolved: { tag: string; known: boolean } }>;
      skeleton: string;
    };
    expect(payload.recipe.id).toBe('landing');
    expect(payload.sections.length).toBeGreaterThan(0);
    expect(payload.sections.every((section) => section.resolved.known)).toBe(true);
    expect(payload.skeleton).toContain('<');
  });

  it('rejects an unknown recipe', async () => {
    await expect(getPageTemplateTool.handler({ recipe: 'nope' })).rejects.toThrow(/Unknown page recipe/);
  });
});

describe('validate_page tool', () => {
  it('flags an empty spec and missing SEO', async () => {
    const result = await validatePageTool.handler({ spec: { sections: [] } });
    const payload = JSON.parse(result.content[0].text) as {
      valid: boolean;
      issues: Array<{ code: string }>;
    };
    expect(payload.valid).toBe(false);
    const codes = payload.issues.map((issue) => issue.code);
    expect(codes).toContain('empty-page');
    expect(codes).toContain('missing-seo-title');
    expect(codes).toContain('missing-seo-description');
    expect(result.isError).toBe(true);
  });

  it('accepts a spec object or flattened arguments', async () => {
    const spec = {
      seo: { title: 'Acme — Analytics for teams', description: 'Track what matters.' },
      sections: [
        { block: 'site-header' },
        { block: 'hero', props: { title: 'Ship faster' } },
        { block: 'cta-section' },
        { block: 'site-footer' },
      ],
    };
    const viaSpec = await validatePageTool.handler({ spec });
    const viaFlat = await validatePageTool.handler({ ...spec });
    const a = JSON.parse(viaSpec.content[0].text) as { valid: boolean; summary: { errors: number } };
    const b = JSON.parse(viaFlat.content[0].text) as { valid: boolean; summary: { errors: number } };
    expect(a.valid).toBe(b.valid);
    expect(a.summary.errors).toBe(b.summary.errors);
  });

  it('catches heading and alt problems with actionable fixes', async () => {
    const result = await validatePageTool.handler({
      spec: {
        seo: { title: 'T', description: 'D' },
        sections: [
          { block: 'hero', props: { title: 'One', headingLevel: 1 } },
          { block: 'hero', props: { title: 'Two', headingLevel: 1 } },
        ],
      },
    });
    const payload = JSON.parse(result.content[0].text) as {
      issues: Array<{ code: string; fix?: string }>;
    };
    const codes = payload.issues.map((issue) => issue.code);
    expect(codes).toContain('multiple-h1');
    for (const issue of payload.issues) {
      expect(issue.fix, issue.code).toBeTruthy();
    }
  });

  it('throws when no spec is provided', async () => {
    await expect(validatePageTool.handler({})).rejects.toThrow(/page spec/);
  });
});

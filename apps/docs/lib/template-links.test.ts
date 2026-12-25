import { describe, expect, it } from 'vitest';
import { SAMPLE_PAGES } from '@slipstream-ui/templates/content';
import { neutralizeTemplateHrefs } from './template-links';

const samples = Object.values(SAMPLE_PAGES);
const serialized = JSON.stringify(samples);
const INTERNAL_HREF = /"href":"\/(?!\/)/;

describe('template preview link neutralization', () => {
  it('replaces root-relative placeholder routes with fragments', () => {
    expect(serialized).toMatch(INTERNAL_HREF);
    const neutralized = samples.map((sample) => JSON.stringify(neutralizeTemplateHrefs(sample)));
    expect(neutralized.join('\n')).not.toMatch(INTERNAL_HREF);
    expect(neutralized.join('\n')).toContain('"href":"#"');
  });

  it('does not mutate the sample content', () => {
    const before = JSON.stringify(SAMPLE_PAGES.landing);
    neutralizeTemplateHrefs(SAMPLE_PAGES.landing);
    expect(JSON.stringify(SAMPLE_PAGES.landing)).toBe(before);
  });

  it('keeps external URLs intact', () => {
    const result = neutralizeTemplateHrefs({
      ...SAMPLE_PAGES.landing,
      sections: [],
      chrome: {
        brand: { label: 'Example', href: 'https://example.com' },
        nav: [{ label: 'External', href: 'https://example.com/docs' }],
        footer: { columns: [] },
      },
    });
    expect(result.chrome?.brand.href).toBe('https://example.com');
    expect(result.chrome?.nav[0]?.href).toBe('https://example.com/docs');
  });
});

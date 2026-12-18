import { describe, expect, it } from 'vitest';
import { UI_LOCALES } from '@slipstream-ui/i18n';
import { MARKETING_COPY } from './marketing';

describe('marketing copy coverage', () => {
  it('ships a complete catalog for every locale offered by the switcher', () => {
    expect(Object.keys(MARKETING_COPY).sort()).toEqual([...UI_LOCALES].sort());
  });
<<<<<<< HEAD

  it('publishes a complete comparison legend in every locale', () => {
    for (const [locale, copy] of Object.entries(MARKETING_COPY)) {
      expect(copy.home.comparisonFootnote, locale).toContain('✅');
      expect(copy.home.comparisonFootnote, locale).toContain('🟡');
      expect(copy.home.comparisonFootnote, locale).toContain('❌');
      expect(copy.home.stats, locale).toHaveLength(4);
    }
  });

  it('names both analytics processors in every privacy policy', () => {
    for (const [locale, copy] of Object.entries(MARKETING_COPY)) {
      const text = copy.privacy.sections
        .flatMap((section) => section.blocks)
        .map((block) => (block.type === 'p' ? block.text : block.type === 'ul' ? block.items.join(' ') : ''))
        .join(' ');
      expect(text, locale).toContain('Google');
      expect(text, locale).toContain('Cloudflare');
      expect(text, locale).toMatch(/G-QDQXNJV9MD|Cloudflare Web Analytics/);
    }
  });
=======
>>>>>>> feat/complete-translations
});

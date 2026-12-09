import { describe, expect, it, vi } from 'vitest';
import { resolveLocale, resolveLocaleFromAcceptLanguage, directionFor } from './locales';
import { getMessages, pseudoMessages } from './messages';
import { en } from './messages/en';
import { translate, translatePlural, getMessage } from './translate';
import { formatCurrency, formatNumber, formatPercent, formatRelativeTime } from './format';

describe('locale resolution', () => {
  it('resolves base locales from BCP-47 tags and falls back to English', () => {
    expect(resolveLocale('ar-EG')).toBe('ar');
    expect(resolveLocale('es-MX')).toBe('es');
    expect(resolveLocale('ko-KR')).toBe('ko');
    expect(resolveLocale('ja-JP')).toBe('ja');
    expect(resolveLocale('ru-RU')).toBe('ru');
    expect(resolveLocale('zh-CN')).toBe('zh');
    expect(resolveLocale('fr-FR')).toBe('fr');
    expect(resolveLocale(undefined)).toBe('en');
  });

  it('respects Accept-Language quality values', () => {
    expect(resolveLocaleFromAcceptLanguage('fr;q=0.9, es;q=0.8, en;q=0.7')).toBe('fr');
    expect(resolveLocaleFromAcceptLanguage('ar;q=0.4, es;q=0.9')).toBe('es');
    expect(resolveLocaleFromAcceptLanguage('de-DE, fr;q=0.8')).toBe('fr');
  });

  it('maps Arabic to RTL and others to LTR', () => {
    expect(directionFor('ar')).toBe('rtl');
    expect(directionFor('en')).toBe('ltr');
    expect(directionFor('es')).toBe('ltr');
  });
});

describe('translations', () => {
  it('interpolates parameters', () => {
    const messages = getMessages('en');
    expect(translate(messages, 'reasoning.stepLabel', { index: 2 })).toBe('Step 2');
  });

  it('returns the key when a message is missing', () => {
    expect(translate({}, 'app.title')).toBe('app.title');
  });

  it('selects plural forms with Intl.PluralRules', () => {
    const messages = getMessages('en');
    expect(translatePlural(messages, 'en', 'reasoning.step', 1)).toBe('1 step');
    expect(translatePlural(messages, 'en', 'reasoning.step', 3)).toBe('3 steps');
    const arabic = getMessages('ar');
    expect(translatePlural(arabic, 'ar', 'reasoning.step', 2)).toBe('خطوات 2');
  });

  it('ships every key in every locale', () => {
    const en = getMessages('en');
    for (const locale of ['fr', 'ar', 'es', 'ko', 'ja', 'ru', 'zh'] as const) {
      expect(Object.keys(getMessages(locale))).toEqual(Object.keys(en));
    }
  });

  it('translates the app title', () => {
    expect(translate(getMessages('ar'), 'app.title')).toContain('الذكاء');
    expect(translate(getMessages('es'), 'app.title')).toContain('chat');
  });

  it('translates the French component catalog', () => {
    const fr = getMessages('fr');
    expect(translate(fr, 'components.filters.panelTitle')).toBe('Filtres');
    expect(translate(fr, 'components.marketplace.loadMoreLoad')).toBe('Charger plus');
    expect(translate(fr, 'components.forms.finish')).toBe('Terminer');
  });

  it('falls back to English with a development warning for a missing key', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const partial = { components: { forms: { next: 'Suivant' } } };
    expect(translate(partial, 'components.forms.next', undefined, en)).toBe('Suivant');
    expect(translate(partial, 'components.forms.back', undefined, en)).toBe('Back');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('components.forms.back'));
    warn.mockRestore();
  });
});

describe('formatting', () => {
  it('formats numbers per locale', () => {
    expect(formatNumber('en', 1234.5)).toBe('1,234.5');
    expect(formatNumber('es', 1234.5)).toBe('1234,5');
  });

  it('formats currency and percent per locale', () => {
    expect(formatCurrency('en', 1234.5, 'USD')).toBe('$1,234.50');
    expect(formatCurrency('fr', 1234.5, 'EUR')).toMatch(/1[\s\u202f]234,50\s?€/);
    expect(formatPercent('en', 0.123)).toBe('12%');
    expect(formatPercent('fr', 0.123, { maximumFractionDigits: 1 })).toMatch(/12,3\s?%/);
  });

  it('formats relative time per locale', () => {
    const now = Date.UTC(2026, 10, 5, 12, 0, 0);
    expect(formatRelativeTime('en', now - 60_000, now)).toBe('1 minute ago');
    expect(formatRelativeTime('ar', now - 60_000, now)).toContain('دقيقة');
  });
});

describe('pseudo-locale', () => {
  function leafKeys(value: unknown, prefix = ''): string[] {
    if (typeof value === 'string') return [prefix];
    if (value && typeof value === 'object') {
      return Object.entries(value as Record<string, unknown>).flatMap(([key, entry]) =>
        leafKeys(entry, prefix ? `${prefix}.${key}` : key)
      );
    }
    return [];
  }

  it('mirrors the English key tree', () => {
    expect(leafKeys(pseudoMessages).sort()).toEqual(leafKeys(en).sort());
  });

  it('expands the copy for layout stress', () => {
    const original = getMessage(en, 'app.title');
    const pseudo = getMessage(pseudoMessages, 'app.title');
    expect(original).toBeTruthy();
    expect(pseudo).toContain('[[');
    expect((pseudo ?? '').length).toBeGreaterThan((original ?? '').length);
  });
});

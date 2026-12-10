import { describe, expect, it } from 'vitest';
import { catalogs } from './messages';
import { en } from './messages/en';
import { SUPPORTED_LOCALES, type Locale } from './locales';

type FlatCatalog = Record<string, string>;

function flatten(value: unknown, prefix = '', out: FlatCatalog = {}): FlatCatalog {
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      flatten(child, path, out);
    } else {
      out[path] = String(child);
    }
  }
  return out;
}

function placeholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

const flatEn = flatten(en);

/**
 * Strings that are legitimately identical to English in each locale: proper
 * nouns, product names, tool identifiers, and words that are spelled the same
 * in that language. Anything else must be translated.
 */
const ALLOWED_IDENTICAL: Record<Exclude<Locale, 'en'>, string[]> = {
  ar: ['mock.toolName', 'nav.items.tailwindV4', 'nav.items.vercelAiSdk', 'nav.items.reactHookForm', 'shell.github'],
  es: [
    'app.backendTitle',
    'tool.error',
    'mock.toolName',
    'nav.groups.marketing',
    'nav.groups.marketplace',
    'nav.items.tailwindV4',
    'nav.items.streaming',
    'nav.items.reactHookForm',
    'site.props.title',
    'site.props.prop',
    'site.feedback.no',
    'shell.github',
  ],
  ko: [
    'mock.toolName',
    'nav.items.tailwindV4',
    'nav.items.vercelAiSdk',
    'nav.items.reactHookForm',
    'site.props.title',
    'site.props.prop',
    'shell.github',
  ],
  ja: [
    'mock.toolName',
    'nav.items.tailwindV4',
    'nav.items.vercelAiSdk',
    'nav.items.reactHookForm',
    'site.props.title',
    'site.props.prop',
    'shell.github',
  ],
  ru: [
    'mock.toolName',
    'nav.items.tailwindV4',
    'nav.items.vercelAiSdk',
    'nav.items.reactHookForm',
    'site.props.title',
    'site.props.prop',
    'shell.github',
  ],
  zh: [
    'mock.toolName',
    'nav.items.tailwindV4',
    'nav.items.vercelAiSdk',
    'nav.items.reactHookForm',
    'site.props.title',
    'site.props.prop',
    'shell.github',
  ],
  fr: [
    'app.title',
    'app.sources',
    'app.backendTitle',
    'chat.assistant',
    'citations.sources',
    'tool.arguments',
    'mock.toolName',
    'nav.sections.guides',
    'nav.groups.actions',
    'nav.groups.marketing',
    'nav.items.introduction',
    'nav.items.installation',
    'nav.items.tailwindV4',
    'nav.items.vercelAiSdk',
    'nav.items.reactHookForm',
    'site.sidebarAria',
    'site.footer.introduction',
    'site.footer.installation',
    'site.footer.contact',
    'site.demo.code',
    'site.demo.types',
    'site.props.title',
    'site.props.prop',
    'site.props.type',
    'site.props.description',
    'site.page.composition',
    'site.page.paginationAria',
    'shell.github',
  ],
};

describe('translation coverage', () => {
  it('every locale defines every message key', () => {
    const expected = Object.keys(flatEn).sort();
    for (const locale of SUPPORTED_LOCALES) {
      expect(Object.keys(flatten(catalogs[locale])).sort()).toEqual(expected);
    }
  });

  it('translates every string except allowlisted proper nouns', () => {
    const untranslated: Record<string, string[]> = {};
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === 'en') continue;
      const flat = flatten(catalogs[locale]);
      const allowed = new Set(ALLOWED_IDENTICAL[locale]);
      const leftovers = Object.keys(flatEn).filter(
        (key) => flat[key] === flatEn[key] && !allowed.has(key)
      );
      if (leftovers.length > 0) untranslated[locale] = leftovers;
    }
    expect(untranslated).toEqual({});
  });

  it('preserves interpolation placeholders in every translation', () => {
    const broken: Record<string, string[]> = {};
    for (const locale of SUPPORTED_LOCALES) {
      if (locale === 'en') continue;
      const flat = flatten(catalogs[locale]);
      const mismatched = Object.keys(flatEn).filter(
        (key) => placeholders(flat[key]).join(',') !== placeholders(flatEn[key]).join(',')
      );
      if (mismatched.length > 0) broken[locale] = mismatched;
    }
    expect(broken).toEqual({});
  });
});

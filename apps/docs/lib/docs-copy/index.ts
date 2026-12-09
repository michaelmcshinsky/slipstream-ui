import type { Locale } from '@slipstream-ui/i18n';
import { gettingStarted } from './getting-started';
import { introduction } from './introduction';
import type { DocsPageCopy, DocsPageId } from './types';

/**
 * Locale-keyed docs prose. English is the source; a locale without a reviewed
 * body falls back to English. Add a page by extending `DocsPageId` and adding
 * its catalog here.
 */
const PAGES: Record<DocsPageId, Partial<Record<Locale, DocsPageCopy>>> = {
  introduction,
  gettingStarted,
};

export function getDocsPageCopy(page: DocsPageId, locale: Locale): DocsPageCopy {
  const translated = PAGES[page];
  const english = translated.en;
  if (!english) throw new Error(`Missing English copy for ${page}`);
  return translated[locale] ?? english;
}

/**
 * Docs routes whose body is translated for every locale. Everything else is
 * English-only and shows the translation notice.
 */
export const TRANSLATED_DOC_PATHS: readonly string[] = ['/docs', '/docs/getting-started'];

export type { DocsPageCopy, DocsPageId, ProseBlock, ProsePart } from './types';

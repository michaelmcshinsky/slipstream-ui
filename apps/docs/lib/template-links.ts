import type { PageContent } from '@slipstream-ui/templates';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function neutralize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(neutralize);
  if (!isRecord(value)) return value;

  const result: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    // Sample templates use plausible root-relative routes (/events/...,
    // /signup, ...) that only exist inside the example. The live preview sits
    // on the real docs origin, so those anchors would be crawled as 404s.
    // Keep external links intact and turn internal placeholders into fragments.
    result[key] =
      key === 'href' && typeof entry === 'string' && entry.startsWith('/') && !entry.startsWith('//')
        ? '#'
        : neutralize(entry);
  }
  return result;
}

/** Rewrite placeholder root-relative links in sample content to fragments. */
export function neutralizeTemplateHrefs(content: PageContent): PageContent {
  return neutralize(content) as PageContent;
}

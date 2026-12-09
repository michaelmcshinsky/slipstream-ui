import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * RTL guard for the marketing, filter, marketplace and form surfaces added in
 * the Axial adoption epic. Logical utilities (ms/me/ps/pe/start/end) keep the
 * layout mirrored; physical ones silently pin spacing to one side.
 */
const DIRS = [
  'logo-cloud',
  'feature-grid',
  'feature-row',
  'testimonial',
  'process-steps',
  'article-card',
  'newsletter',
  'contact-strip',
  'announcement-bar',
  'video-testimonial',
  'team-grid',
  'pricing-table',
  'audio-embed',
  'featured-post',
  'promo-card',
  'tag-filter',
  'author-card',
  'share-bar',
  'related-posts',
  'multi-select',
  'filter-panel',
  'date-range-picker',
  'applied-filters',
  'deal-card',
  'entity-card',
  'tombstone-card',
  'document-card',
  'load-more',
  'form-wizard',
  'phone-input',
  'currency-input',
  'form-error-summary',
  'result-panel',
];

const PHYSICAL = /(?:\b(?:ml|mr|pl|pr|left|right)-[^\s'"]+|\btext-(?:left|right)\b)/g;

describe('RTL layout safety', () => {
  it('uses logical direction utilities in the new surfaces', () => {
    const offenders: string[] = [];
    for (const dir of DIRS) {
      const componentDir = path.join(process.cwd(), 'src', 'components', dir);
      if (!fs.existsSync(componentDir)) continue;
      for (const file of fs.readdirSync(componentDir)) {
        if (!file.endsWith('.tsx') || file.includes('.test.')) continue;
        const source = fs.readFileSync(path.join(componentDir, file), 'utf8');
        for (const match of source.matchAll(PHYSICAL)) {
          offenders.push(`${dir}/${file}: ${match[0]}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

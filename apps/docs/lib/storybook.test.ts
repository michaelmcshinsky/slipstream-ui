import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { storyIdFor, storybookHref } from './storybook';
import { storybookHrefForManifest } from './storybook-stories';
import { STORYBOOK_STORY_IDS } from './storybook-stories.generated';

type Manifest = { id: string; name: string; tier: string };

function manifests(): Manifest[] {
  return ['core', 'ai'].flatMap((pkg) => {
    const dir = join(__dirname, '..', '..', '..', 'packages', pkg, 'src', 'manifests');
    return readdirSync(dir)
      .filter((file) => file.endsWith('.json'))
      .map((file) => JSON.parse(readFileSync(join(dir, file), 'utf8')) as Manifest);
  });
}

describe('storybook story ids', () => {
  it('matches the ids Storybook derives from the generated titles', () => {
    // Hard-coded so a change in the slug rule is caught, not mirrored.
    expect(storyIdFor('atom', 'Button')).toBe('components-atom-button--default');
    expect(storyIdFor('molecule', 'Source / Sources')).toBe(
      'components-molecule-source-sources--default'
    );
    expect(storyIdFor('organism', 'PricingTable')).toBe(
      'components-organism-pricingtable--default'
    );
  });

  it('builds the manager story URL', () => {
    expect(storybookHref('organism', 'Hero')).toBe(
      '/storybook/?path=/story/components-organism-hero--default'
    );
  });

  it('generated map covers every manifest with its derived story id', () => {
    const all = manifests();
    expect(all.length).toBeGreaterThan(100);
    for (const manifest of all) {
      expect(STORYBOOK_STORY_IDS[manifest.id]).toBe(storyIdFor(manifest.tier, manifest.name));
    }
    const ids = Object.values(STORYBOOK_STORY_IDS);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('resolves component page links, including ids whose display name differs', () => {
    expect(storybookHrefForManifest('button')).toBe(
      '/storybook/?path=/story/components-atom-button--default'
    );
    // The page id is "sources" but the manifest id/story are "source"/"Source / Sources".
    expect(storybookHrefForManifest('source')).toBe(
      '/storybook/?path=/story/components-molecule-source-sources--default'
    );
    expect(storybookHrefForManifest('pricing-table')).toBe(
      '/storybook/?path=/story/components-organism-pricingtable--default'
    );
    expect(storybookHrefForManifest('not-a-component')).toBeUndefined();
  });
});

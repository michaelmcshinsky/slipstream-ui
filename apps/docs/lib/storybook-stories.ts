/**
 * Component page -> Storybook story links.
 *
 * The registry payload's `name` is the registry slug (e.g. "pricing-table"),
 * not the manifest display name the story title is built from, so pages cannot
 * re-derive the story id themselves. `scripts/generate-stories.ts` writes the
 * committed id map; this module turns it into manager URLs.
 */
import { STORYBOOK_STORY_IDS } from './storybook-stories.generated';

/** Storybook manager URL for a registry/manifest id, when it has a story. */
export function storybookHrefForManifest(id: string): string | undefined {
  const storyId = STORYBOOK_STORY_IDS[id];
  return storyId ? `/storybook/?path=/story/${storyId}` : undefined;
}

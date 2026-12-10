/**
 * Storybook URL helpers.
 *
 * The catalog lives at `/storybook` (the docs build copies the static
 * Storybook output there) and stories are generated one-per-manifest by
 * `scripts/generate-stories.ts` with the title
 * `Components/<Tier>/<manifest.name>`.
 *
 * Storybook derives a story id by slugging the title and appending the story
 * export name, so `Components/Molecule/Source / Sources` + `Default` becomes
 * `components-molecule-source-sources--default`. This module reproduces that
 * derivation for the generator and its tests; component pages read the
 * committed id map instead of re-deriving it (see storybook-stories.ts).
 */

/** Storybook's id slug: lowercase, non-alphanumerics collapse to one dash. */
function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Stable story id for the default story of a component manifest. */
export function storyIdFor(tier: string, name: string): string {
  return `${slug(`Components/${tier}/${name}`)}--default`;
}

/** Storybook manager URL that opens the default story of a component. */
export function storybookHref(tier: string, name: string): string {
  return `/storybook/?path=/story/${storyIdFor(tier, name)}`;
}

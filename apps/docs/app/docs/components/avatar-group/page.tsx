import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/avatar-group', {
  title: 'AvatarGroup',
  description:
    'An overlapping avatar row that collapses overflow into a counted +N bubble, with a named group and announced hidden count.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('avatar-group')}
      id="avatar-group"
      title="AvatarGroup"
      description="An overlapping avatar row that collapses the overflow into a counted +N bubble. The group owns the overlap and the ring between faces; each avatar keeps its own image and fallback."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        {
          name: 'children',
          type: 'ReactNode',
          description: 'Avatar children. Only the first max - 1 render when the list overflows.',
        },
        {
          name: 'max',
          type: 'number',
          defaultValue: '4',
          description: 'Most avatars before collapsing into the +N bubble; counts the bubble itself. Values below 1 are clamped.',
        },
        {
          name: 'label',
          type: 'string',
          defaultValue: '"Group members"',
          description: 'Accessible name for the group; aria-label overrides it.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Additional CSS classes for spacing, size or alignment.',
        },
      ]}
      accessibility={[
        'role=group with an aria-label (label prop or aria-label override) so the set is announced before its people.',
        'The +N bubble is aria-hidden and paired with visually hidden "and N more" text.',
        'Each avatar keeps its own AvatarImage alt and AvatarFallback text; the group never replaces per-person names.',
        'max counts the bubble: with max={4}, three faces and a +N bubble render.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/team-grid', {
  title: 'TeamGrid',
  description:
    'Responsive grid of person cards — avatar, role, bio and social links for about and team pages. Member hrefs link the identity block.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('team-grid')}
      id="team-grid"
      title="TeamGrid"
      description="About/team pages as data: a responsive grid of person cards with Avatar fallback chain, role, optional bio and SocialLinks. Stacks to one column on small screens."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'members', type: 'TeamMember[]', description: 'name, role, bio, href, avatarSrc, avatar, social per person.' },
        { name: 'columns', type: '2 | 3 | 4', defaultValue: '3', description: 'Columns at lg and up; always one column on small screens.' },
        { name: 'label', type: 'string', defaultValue: "'Team'", description: 'Accessible name for the grid region.' },
        { name: 'linkComponent', type: 'ElementType', description: 'Router link element for member hrefs.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Prop carrying the destination on linkComponent.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Renders role=list with a labelled region and role=listitem per card.',
        'AvatarImage + AvatarFallback initials cover members without photos.',
        'member.href links the identity block — social links stay valid siblings, never nested anchors.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

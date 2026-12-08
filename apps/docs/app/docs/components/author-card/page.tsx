import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/author-card', {
  title: 'AuthorCard',
  description: 'Author byline card with avatar, name, role, bio and optional social links for article and resource pages.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('author-card')}
      id="author-card"
      title="AuthorCard"
      description="Author byline card with avatar, name, role, bio and optional social links for article and resource pages."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'name', type: 'string', defaultValue: 'required', description: 'Author name.' },
        { name: 'role', type: 'string', description: 'Role or title.' },
        { name: 'bio', type: 'string', description: 'Short bio, clamped to three lines.' },
        { name: 'avatarSrc', type: 'string', description: 'Avatar image URL; falls back to initials.' },
        { name: 'avatarAlt', type: 'string', defaultValue: "''", description: 'Avatar alt text; empty by default since the name is adjacent.' },
        { name: 'href', type: 'string', description: 'Author profile destination; only the name links out.' },
        { name: 'links', type: 'SocialLink[]', description: 'Social/profile links rendered via SocialLinks.' },
        { name: 'linkComponent', type: 'React.ElementType', description: 'Custom link element for routers.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Prop name used to pass the destination to linkComponent.' },
        { name: 'variant', type: "'card' | 'plain'", defaultValue: "'card'", description: 'Card surface or plain byline row.' },
      ]}
      accessibility={[
        'The name renders as a heading or a named link so bylines read as distinct sections.',
        'Initials render while the avatar loads and whenever it is missing or fails.',
        'Social links are named destinations via SocialLinks.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

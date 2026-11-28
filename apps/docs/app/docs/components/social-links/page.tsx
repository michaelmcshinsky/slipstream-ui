import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/social-links', {
  title: 'SocialLinks',
  description:
    'Accessible row of outbound social and profile links — every destination named, safe external attributes, icon or text links.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('social-links')}
      id="social-links"
      title="SocialLinks"
      description="Row of outbound social/profile links. Icon-only links get aria-label from each entry's label; every link renders target=_blank rel=noopener noreferrer."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'links', type: 'SocialLink[]', defaultValue: 'required', description: '{ href, label, icon? } — icon may be an SVG element or component.' },
        { name: 'label', type: 'string', defaultValue: "'Social links'", description: 'Accessible name for the navigation landmark.' },
        { name: 'iconSize', type: "IconProps['size']", defaultValue: "'md'", description: 'Icon size passed through to Icon.' },
        { name: 'iconTone', type: "IconProps['tone']", defaultValue: "'muted'", description: 'Icon tone passed through to Icon.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'Icon-only links are named via aria-label={label}; text links use visible text.',
        'All destinations render target=_blank rel=noopener noreferrer.',
        'Hit area is h-9 w-9 for icon links, above the 24px minimum.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/site-footer', {
  title: 'SiteFooter',
  description: 'Marketing footer with brand, link columns and a legal bar.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('site-footer')}
      id="site-footer"
      title="SiteFooter"
      description="Marketing footer with brand, social links, link columns, a newsletter band and a legal bar; router-agnostic via linkComponent."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'brand', type: 'ReactNode', description: 'Brand slot.' },
        { name: 'tagline', type: 'string', description: 'Short line under the brand.' },
        { name: 'contact', type: 'ReactNode', description: 'Contact block under the tagline (address, email, phone).' },
        { name: 'socialLinks', type: 'SocialLink[]', description: 'Social/profile links under the contact block, rendered via SocialLinks.' },
        { name: 'columns', type: 'SiteFooterColumn[]', defaultValue: 'required', description: 'Link columns: { title, links: { label, href, external? }[] }. Up to 3 columns use a 4-track grid; 4+ widen to 5/6 tracks.' },
        { name: 'newsletter', type: 'ReactNode', description: 'Capture slot (typically <Newsletter />) as a full-width band above the legal bar.' },
        { name: 'legal', type: 'ReactNode', description: 'Bottom bar (copyright, legal, status links).' },
        { name: 'linkComponent', type: 'React.ElementType', description: 'Router link element.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Prop used to pass the destination to linkComponent.' },
        { name: 'activeHref', type: 'string', description: 'Current route; marks the matching link aria-current="page".' },
        { name: 'match', type: "'prefix' | 'exact'", defaultValue: "'prefix'", description: 'Prefix matching highlights /docs when on /docs/installation.' },
      ]}
      accessibility={['Renders a <footer> landmark with headed link groups.', 'External links get target=_blank + rel=noopener.']}
    >
      <Demo />
    </ComponentPage>
  );
}

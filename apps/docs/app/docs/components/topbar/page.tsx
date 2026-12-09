import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/topbar', {
  title: 'Topbar',
  description: 'Application bar with leading control, breadcrumbs, search, actions and a user slot that wraps cleanly on small screens.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('topbar')}
      id="topbar"
      title="Topbar"
      description="Application bar with leading control, breadcrumbs, search, actions and a user slot that wraps cleanly on small screens."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'leading', type: 'ReactNode', description: 'Menu button, logo or back link before the breadcrumbs.' },
        { name: 'breadcrumbs', type: 'ReactNode', description: 'Breadcrumb trail or page context; hidden below md.' },
        { name: 'search', type: 'ReactNode', description: 'Search field or command trigger; wraps to its own row below sm.' },
        { name: 'actions', type: 'ReactNode', description: 'Action buttons shown before the user slot.' },
        { name: 'user', type: 'ReactNode', description: 'User menu or avatar at the trailing edge.' },
        { name: 'bordered', type: 'boolean', defaultValue: 'true', description: 'Show the bottom border.' },
        { name: 'sticky', type: 'boolean', defaultValue: 'false', description: 'Stick to the top of the scroll container.' },
        { name: 'label', type: 'string', defaultValue: "'Application toolbar'", description: 'Accessible name for the toolbar group.' },
      ]}
      accessibility={[
        'Renders role="group" with an accessible name; Topbar itself adds no interactive controls.',
        'Give the search input a label and icon-only actions an aria-label.',
        'Below sm the search moves to its own row instead of shrinking controls under the 24px target.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

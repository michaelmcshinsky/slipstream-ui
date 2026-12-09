import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/saved-search-menu', {
  title: 'SavedSearchMenu',
  description: 'Trigger and panel for applying or deleting saved searches, with separate hit areas for apply and delete.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('saved-search-menu')}
      id="saved-search-menu"
      title="SavedSearchMenu"
      description="Trigger and panel for applying or deleting saved searches, with separate hit areas for apply and delete."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'searches', type: 'SavedSearch[]', defaultValue: 'required', description: 'Saved searches with id and name, plus an optional description.' },
        { name: 'onApply', type: '(search: SavedSearch) => void', defaultValue: 'required', description: 'Called when a search is applied; the panel closes.' },
        { name: 'onDelete', type: '(search: SavedSearch) => void', description: 'Shows the per-row delete control when provided.' },
        { name: 'emptyLabel', type: 'string', defaultValue: "'No saved searches yet'", description: 'Empty-state copy.' },
        { name: 'label', type: 'string', defaultValue: "'Saved searches'", description: 'Trigger name and visible label from sm up.' },
        { name: 'title', type: 'string', defaultValue: "'Saved searches'", description: 'Panel heading.' },
        { name: 'deleteLabel', type: 'string', defaultValue: "'Delete'", description: 'Accessible delete verb; the search name is appended.' },
      ]}
      accessibility={[
        'The row area applies the search; the delete control is a separate sibling button named “Delete <search>”.',
        'Applying closes the panel; deleting keeps it open so several entries can be removed.',
        'The trigger hides its visible text below sm but keeps the accessible name from label.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

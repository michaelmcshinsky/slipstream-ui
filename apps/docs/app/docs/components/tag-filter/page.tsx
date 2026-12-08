import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/tag-filter', {
  title: 'TagFilter',
  description: 'Selectable tag chips for filtering content-hub lists, with counts, single/multi mode, clear-all and an announced selection state.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('tag-filter')}
      id="tag-filter"
      title="TagFilter"
      description="Selectable tag chips for filtering content-hub lists, with counts, single/multi mode, clear-all and an announced selection state."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'options', type: 'TagFilterOption[]', defaultValue: 'required', description: 'Tags to offer — { key, label, count? }.' },
        { name: 'value', type: 'string[]', description: 'Controlled selection of option keys.' },
        { name: 'defaultValue', type: 'string[]', defaultValue: '[]', description: 'Initial selection for uncontrolled usage.' },
        { name: 'onChange', type: '(selected: string[]) => void', description: 'Fired with the next selection whenever it changes.' },
        { name: 'onClearAll', type: '() => void', description: 'Fired when the clear-all action is used.' },
        { name: 'mode', type: "'single' | 'multi'", defaultValue: "'multi'", description: "'single' keeps at most one tag selected." },
        { name: 'label', type: 'string', defaultValue: "'Filter by tag'", description: 'Accessible name for the filter group.' },
        { name: 'showClear', type: 'boolean', defaultValue: 'true', description: 'Shows a clear-all action while anything is selected.' },
        { name: 'clearLabel', type: 'string', defaultValue: "'Clear all'", description: 'Label for the clear-all action.' },
        { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Chip scale.' },
      ]}
      accessibility={[
        'Each chip is a button with aria-pressed, so selection state is announced.',
        'A polite live region announces the selection count ("N tags selected").',
        'Native buttons — Tab, Enter and Space work with no extra wiring.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

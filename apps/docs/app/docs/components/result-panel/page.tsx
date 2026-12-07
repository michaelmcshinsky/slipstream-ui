import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/result-panel', {
  title: 'ResultPanel',
  description:
    'End-of-flow result panel — status-toned card announcing success/error/pending/info with role=alert or role=status and next-action slots.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('result-panel')}
      id="result-panel"
      title="ResultPanel"
      description="End-of-flow result panel: status-toned card announcing success/error/pending/info via role=alert (error) or role=status (others), with slots for detail copy and next actions."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'status', type: 'ResultPanelStatus', defaultValue: 'required', description: "'success' | 'error' | 'pending' | 'info' — drives role and tone." },
        { name: 'title', type: 'ReactNode', defaultValue: 'required', description: 'Headline.' },
        { name: 'children', type: 'ReactNode', description: 'Supporting detail under the title.' },
        { name: 'actions', type: 'ReactNode', description: 'Next actions — buttons or links.' },
      ]}
      accessibility={[
        'role=alert for error, role=status + aria-live=polite for success/pending/info.',
        'Mount the panel when the outcome is known so it announces.',
        'Semantic token pairs audited for contrast in both themes.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

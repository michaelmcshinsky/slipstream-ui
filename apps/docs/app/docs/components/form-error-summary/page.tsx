import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/form-error-summary', {
  title: 'FormErrorSummary',
  description:
    'Focusable form error summary — role=alert panel listing each error as an in-page link to its field, focus moved on mount.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('form-error-summary')}
      id="form-error-summary"
      title="FormErrorSummary"
      description="Focusable error summary for long forms: role=alert panel listing each error as an in-page link to its field, and moves focus to itself on mount so users land on the summary first. Renders nothing when there are no errors."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'errors', type: 'readonly FormErrorItem[]', defaultValue: 'required', description: 'Errors with fieldId, label and message; renders nothing when empty.' },
        { name: 'title', type: 'ReactNode', defaultValue: "'There is a problem'", description: 'Heading text.' },
      ]}
      accessibility={[
        'role=alert announces the summary; focus moves to the panel on mount.',
        'Each error links to #fieldId — the target input must carry that id.',
        'Pair with FormField error props so the same message appears beside the field.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

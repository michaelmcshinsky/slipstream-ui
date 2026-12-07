import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/form-wizard', {
  title: 'FormWizard',
  description:
    'Multi-step form container with Stepper progress, mounted step panels that preserve values, Back/Next navigation and a validateStep gate.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('form-wizard')}
      id="form-wizard"
      title="FormWizard"
      description="Multi-step form container: Stepper progress, per-step content panels that stay mounted so uncontrolled inputs keep their values, Back/Next navigation and an optional validateStep gate. The last step's primary action becomes Finish and fires onComplete."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'steps', type: 'readonly FormWizardStep[]', defaultValue: 'required', description: 'Steps with id, label, optional description and content.' },
        { name: 'current', type: 'number', description: 'Zero-based active step (controlled).' },
        { name: 'defaultCurrent', type: 'number', defaultValue: '0', description: 'Initial step when uncontrolled.' },
        { name: 'onStepChange', type: '(index: number) => void', description: 'Called whenever the active step changes.' },
        { name: 'validateStep', type: '(index: number) => boolean | Promise<boolean>', description: 'Gate run before Next; false or a throw blocks advancement.' },
        { name: 'onComplete', type: '() => void', description: 'Called when Finish is pressed on the last step.' },
        { name: 'showProgress', type: 'boolean', defaultValue: 'true', description: 'Render the Stepper progress.' },
        { name: 'allowStepJump', type: 'boolean', defaultValue: 'true', description: 'Jump to already-visited steps via the progress indicator.' },
        { name: 'nextLabel', type: 'ReactNode', defaultValue: "'Next'", description: 'Next button label.' },
        { name: 'backLabel', type: 'ReactNode', defaultValue: "'Back'", description: 'Back button label.' },
        { name: 'finishLabel', type: 'ReactNode', defaultValue: "'Finish'", description: 'Finish button label on the last step.' },
        { name: 'busy', type: 'boolean', defaultValue: 'false', description: 'Disables all navigation while submitting.' },
      ]}
      accessibility={[
        'Section is labelled "Step N of M: label"; the Stepper is an ordered list with aria-current=step.',
        'Inactive steps render hidden, not unmounted — focus and input values survive navigation.',
        'validateStep runs only before Next; Back is never gated.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/icon-button', {
  title: 'IconButton',
  description:
    'Square icon-only button built on Button — label is required and becomes aria-label, so icon controls always have an accessible name.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('icon-button')}
      id="icon-button"
      title="IconButton"
      description="Square icon-only button on Button's icon size. label is required in TypeScript and rendered as aria-label. All Button variants, loading and asChild are inherited."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'label', type: 'string', defaultValue: 'required', description: 'Accessible name rendered as aria-label.' },
        { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Square edge: sm h-8, md h-10, lg h-11.' },
        { name: 'variant', type: 'Button variant', description: 'Inherited from Button.' },
        { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Inherited: spinner, disabled and aria-busy.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'label is required by the type and mapped to aria-label — icon-only controls can never ship unnamed.',
        'Inherits Button focus-visible ring, disabled and loading (aria-busy) semantics.',
        'sm is h-8 w-8, above the 24px WCAG target minimum.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/icon', {
  title: 'Icon',
  description:
    'Consistent sizing and tinting wrapper for consumer-supplied SVG icons — spacing-scale sizes, semantic tones, decorative by default.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('icon')}
      id="icon"
      title="Icon"
      description="Consistent sizing and tinting for consumer-supplied SVG icons. Decorative by default (aria-hidden); pass label to expose the icon as role=img when it carries meaning on its own."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'md'", description: 'Icon edge length aligned to the spacing scale.' },
        { name: 'tone', type: "'default' | 'muted' | 'primary' | 'success' | 'warning' | 'info' | 'destructive'", defaultValue: "'default'", description: 'Semantic text color via currentColor.' },
        { name: 'icon', type: 'ComponentType<SVGProps<SVGSVGElement>>', description: 'Icon component to render; alternatively pass the SVG as children.' },
        { name: 'label', type: 'string', description: 'Accessible name; when set the icon is role=img instead of aria-hidden.' },
        { name: 'className', type: 'string', description: 'Additional CSS classes to apply.' },
      ]}
      accessibility={[
        'aria-hidden by default; pass label for icons that convey meaning without adjacent text.',
        'Tones use semantic ink tokens audited for AA contrast on tinted surfaces.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

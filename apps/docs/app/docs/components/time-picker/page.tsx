import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/time-picker', {
  title: 'TimePicker',
  description: 'Time field with an HH:MM contract: a native 24h input or a 12h hour/minute/AM-PM panel, plus minute steps and min/max bounds.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('time-picker')}
      id="time-picker"
      title="TimePicker"
      description="Time field with an HH:MM contract: a native 24h input or a 12h hour/minute/AM-PM panel, plus minute steps and min/max bounds."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'value', type: 'string', description: '"HH:MM" (24h), controlled.' },
        { name: 'defaultValue', type: 'string', description: '"HH:MM", initial value.' },
        { name: 'onValueChange', type: '(value: string) => void', description: "Fired with the time string; '' when cleared." },
        { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Shows a clear button once a value exists.' },
        { name: 'clearLabel', type: 'string', defaultValue: "'Clear time'", description: 'Accessible label for the clear button.' },
        { name: 'format', type: "'24h' | '12h'", defaultValue: "'24h'", description: "'24h' renders input[type=time]; '12h' renders a button trigger with an hour/minute/AM-PM panel. Both emit HH:MM." },
        { name: 'minuteStep', type: 'number', defaultValue: '1', description: 'Minute granularity for panel options and the native input step.' },
        { name: 'min', type: 'string', description: 'Earliest selectable time, "HH:MM" inclusive.' },
        { name: 'max', type: 'string', description: 'Latest selectable time, "HH:MM" inclusive.' },
        { name: 'placeholder', type: 'string', defaultValue: "'Pick a time' (12h)", description: 'Text on the 12h trigger before a time is chosen.' },
      ]}
      accessibility={['24h renders input[type=time]; the OS picker and keyboard editing apply.', '12h renders a labelled button trigger opening a Popover of native selects.', 'Out-of-range hours and periods are disabled, not rejected after commit.', 'Label the moment, not the control type.']}
    >
      <Demo />
    </ComponentPage>
  );
}

import * as React from 'react';
import type { Preview } from '@storybook/react-vite';
import { Section } from '@slipstream-ui/core';
import { I18nProvider } from '@slipstream-ui/i18n/react';
import '../app/globals.css';

/**
 * Global toolbar:
 * - surface: light | dark | inverse, so design can review one story on every
 *   theme without a second story file.
 * - direction: ltr | rtl, used by the generated RTL stories for overlays and
 *   forms. Sets `dir` on the story wrapper and switches the i18n locale so
 *   translated labels mirror too.
 * - motion: full | reduced, used by the generated reduced-motion stories.
 *   `.sb-reduced-motion` collapses transitions and animations (see globals.css)
 *   without depending on OS settings.
 */
const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    options: {
      storySort: {
        order: ['Components', ['Marketing', 'Content', 'Navigation', 'Data display', 'Forms', 'Overlays', 'AI chat', 'AI agent']],
      },
    },
    a11y: {
      config: {
        rules: [{ id: 'region', enabled: false }],
      },
    },
  },
  globalTypes: {
    surface: {
      name: 'Surface',
      description: 'Theme surface for visual review',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'inverse', title: 'Inverse' },
        ],
        dynamicTitle: true,
      },
    },
    direction: {
      name: 'Direction',
      description: 'Text direction for the rendered story',
      toolbar: {
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'LTR' },
          { value: 'rtl', title: 'RTL' },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      name: 'Motion',
      description: 'Reduce transitions and animations',
      toolbar: {
        icon: 'time',
        items: [
          { value: 'full', title: 'Full motion' },
          { value: 'reduced', title: 'Reduced motion' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { surface: 'light', direction: 'ltr', motion: 'full' },
  decorators: [
    (Story, context) => {
      const surface = String(context.globals.surface ?? 'light');
      const direction = String(context.globals.direction ?? 'ltr');
      const motion = String(context.globals.motion ?? 'full');
      const className = [
        surface === 'inverse' ? '' : 'min-h-screen bg-background p-6 text-foreground',
        surface === 'dark' ? 'dark' : '',
        motion === 'reduced' ? 'sb-reduced-motion' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return (
        <I18nProvider locale={direction === 'rtl' ? 'ar' : 'en'}>
          <div dir={direction} className={className}>
            {surface === 'inverse' ? (
              <Section tone="inverse" padding="lg">
                <Story />
              </Section>
            ) : (
              <Story />
            )}
          </div>
        </I18nProvider>
      );
    },
  ],
};

export default preview;

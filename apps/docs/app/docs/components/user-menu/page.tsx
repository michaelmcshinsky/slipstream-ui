import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/user-menu', {
  title: 'UserMenu',
  description: 'Account trigger with avatar fallback, name, router-aware actions and sign out, built on the accessible Menu primitive.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('user-menu')}
      id="user-menu"
      title="UserMenu"
      description="Account trigger with avatar fallback, name, router-aware actions and sign out, built on the accessible Menu primitive."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'name', type: 'string', defaultValue: 'required', description: 'Display name shown in the trigger and menu header.' },
        { name: 'email', type: 'string', description: 'Secondary line in the trigger and menu header.' },
        { name: 'avatarSrc', type: 'string', description: 'Avatar image URL; falls back to initials.' },
        { name: 'initials', type: 'string', description: 'Initials override; derived from name by default.' },
        { name: 'actions', type: 'UserMenuAction[]', defaultValue: '[]', description: 'Account actions with label plus href or onSelect.' },
        { name: 'onSignOut', type: '() => void', description: 'Render a sign-out item and call this handler.' },
        { name: 'signOutLabel', type: 'string', defaultValue: "'Sign out'", description: 'Sign-out item label.' },
        { name: 'menuLabel', type: 'string', defaultValue: "'Account'", description: 'Menu header label.' },
        { name: 'label', type: 'string', description: 'Accessible trigger name; defaults to “Account menu for <name>”.' },
        { name: 'showName', type: 'boolean', defaultValue: 'true', description: 'Show the name and email beside the avatar from sm up.' },
        { name: 'linkComponent', type: 'React.ElementType', description: 'Router-aware link element for action hrefs.' },
        { name: 'linkHrefProp', type: "'href' | 'to'", defaultValue: "'href'", description: 'Destination prop on linkComponent.' },
      ]}
      accessibility={[
        'The trigger is named “Account menu for <name>” and exposes aria-haspopup="menu".',
        'Arrow keys, Home/End, typeahead and Escape come from Menu; Escape restores focus to the trigger.',
        'The avatar image is decorative and the initials are visible text, so identity never depends on the image loading.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

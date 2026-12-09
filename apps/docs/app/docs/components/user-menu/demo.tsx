'use client';

import { useState } from 'react';
import { UserMenu } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  const [lastAction, setLastAction] = useState('No action yet');

  return (
    <>
      <DemoCard
        title="Account menu"
        preview={
          <div className="flex min-h-44 flex-col items-start gap-4">
            <UserMenu
              name="Ada Lovelace"
              email="ada@example.com"
              actions={[
                { label: 'Profile', onSelect: () => setLastAction('Profile') },
                { label: 'Settings', onSelect: () => setLastAction('Settings') },
                { label: 'Billing', href: '/settings/billing' },
              ]}
              onSignOut={() => setLastAction('Sign out')}
            />
            <p role="status" className="text-sm text-muted-foreground">
              {lastAction}
            </p>
          </div>
        }
        code={`<UserMenu
  name="Ada Lovelace"
  email="ada@example.com"
  actions={[
    { label: 'Profile', onSelect: openProfile },
    { label: 'Settings', onSelect: openSettings },
    { label: 'Billing', href: '/settings/billing' },
  ]}
  onSignOut={signOut}
/>`}
        usage={`// Actions with href render as links; actions with onSelect render as
// buttons. Both close the menu. Sign out always sits last and uses the
// destructive tone.`}
        types={`type UserMenuAction = {
  label: string;
  href?: string;
  onSelect?: () => void;
  icon?: React.ReactNode;
  destructive?: boolean;
};

type UserMenuProps = LinkLikeProps & {
  name: string;
  email?: string;
  avatarSrc?: string;
  initials?: string;
  actions?: UserMenuAction[];
  onSignOut?: () => void;
  signOutLabel?: string;
  menuLabel?: string;
  label?: string;
  showName?: boolean;
  className?: string;
};`}
      />
      <DemoCard
        title="Initials fallback, avatar only"
        preview={
          <UserMenu
            name="Riley Chen"
            showName={false}
            actions={[{ label: 'Profile', onSelect: () => setLastAction('Profile') }]}
            onSignOut={() => setLastAction('Sign out')}
          />
        }
        code={`<UserMenu
  name="Riley Chen"
  showName={false}
  actions={[{ label: 'Profile', onSelect: openProfile }]}
  onSignOut={signOut}
/>`}
        usage={`// showName={false} keeps just the avatar in dense toolbars. The derived
// initials ("RC") remain visible text and the trigger keeps its full name.`}
      />
    </>
  );
}

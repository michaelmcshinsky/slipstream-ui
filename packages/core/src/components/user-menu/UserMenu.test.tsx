import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { UserMenu } from './UserMenu';

describe('UserMenu', () => {
  it('exposes an accessible account trigger', () => {
    render(<UserMenu name="Ada Lovelace" email="ada@example.com" />);
    const trigger = screen.getByRole('button', { name: 'Account menu for Ada Lovelace' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getByText('ada@example.com')).toBeInTheDocument();
  });

  it('opens the menu and runs actions', async () => {
    const user = userEvent.setup();
    const onProfile = vi.fn();
    const onSignOut = vi.fn();
    render(
      <UserMenu
        name="Ada Lovelace"
        actions={[{ label: 'Profile', onSelect: onProfile }]}
        onSignOut={onSignOut}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Account menu for Ada Lovelace' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.click(screen.getByRole('menuitem', { name: 'Profile' }));
    expect(onProfile).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Account menu for Ada Lovelace' }));
    await user.click(screen.getByRole('menuitem', { name: 'Sign out' }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  it('renders link actions through a router link component', async () => {
    const user = userEvent.setup();
    const RouterLink = ({
      to,
      children,
      ...rest
    }: {
      to: string;
      children: React.ReactNode;
    }) => (
      <a href="#" data-router-to={to} {...rest}>
        {children}
      </a>
    );

    render(
      <UserMenu
        name="Ada Lovelace"
        linkComponent={RouterLink}
        linkHrefProp="to"
        actions={[{ label: 'Settings', href: '/settings' }]}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Account menu for Ada Lovelace' }));
    const item = screen.getByRole('menuitem', { name: 'Settings' });
    expect(item.tagName).toBe('A');
    expect(item).toHaveAttribute('data-router-to', '/settings');
  });

  it('closes on Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<UserMenu name="Ada Lovelace" actions={[{ label: 'Profile' }]} />);
    const trigger = screen.getByRole('button', { name: 'Account menu for Ada Lovelace' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('has no axe violations when open', async () => {
    const user = userEvent.setup();
    render(
      <UserMenu
        name="Ada Lovelace"
        email="ada@example.com"
        actions={[{ label: 'Profile', onSelect: () => {} }]}
        onSignOut={() => {}}
      />
    );
    await user.click(screen.getByRole('button', { name: 'Account menu for Ada Lovelace' }));
    await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations();
  });
});


describe('UserMenu secondary line', () => {
  it('shows a custom secondary line instead of the email', async () => {
    const user = userEvent.setup();
    render(<UserMenu name="Ada" email="ada@example.com" secondary="Pro plan" />);
    expect(screen.getByText('Pro plan')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Account menu/ }));
    expect(screen.getAllByText('Pro plan').length).toBeGreaterThan(0);
  });
});

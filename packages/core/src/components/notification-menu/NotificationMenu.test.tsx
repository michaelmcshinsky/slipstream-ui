import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { NotificationMenu } from './NotificationMenu';

const notifications = [
  {
    id: 'n1',
    title: 'New comment on Atlas',
    description: 'Riley mentioned you in the launch thread.',
    time: '2m',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Invoice paid',
    time: '1h',
    unread: false,
  },
];

describe('NotificationMenu', () => {
  it('announces the unread count in the trigger name', () => {
    render(<NotificationMenu notifications={notifications} />);
    expect(
      screen.getByRole('button', { name: 'Notifications (1 unread)' })
    ).toBeInTheDocument();
  });

  it('opens the panel and lists notifications', async () => {
    const user = userEvent.setup();
    render(<NotificationMenu notifications={notifications} />);
    await user.click(screen.getByRole('button', { name: 'Notifications (1 unread)' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getByText('New comment on Atlas')).toBeInTheDocument();
    expect(screen.getByText('Invoice paid')).toBeInTheDocument();
    expect(screen.getByText('Riley mentioned you in the launch thread.')).toBeInTheDocument();
  });

  it('marks an unread row with text, not colour alone', async () => {
    const user = userEvent.setup();
    render(<NotificationMenu notifications={notifications} />);
    await user.click(screen.getByRole('button', { name: 'Notifications (1 unread)' }));
    expect(screen.getAllByText('Unread', { exact: false }).length).toBeGreaterThan(0);
  });

  it('calls mark-all-read and row handlers, then closes', async () => {
    const user = userEvent.setup();
    const onMarkAllRead = vi.fn();
    const onOpenItem = vi.fn();
    const onSelect = vi.fn();
    render(
      <NotificationMenu
        notifications={[{ ...notifications[0], onSelect }]}
        onMarkAllRead={onMarkAllRead}
        onOpenItem={onOpenItem}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Notifications (1 unread)' }));
    await user.click(screen.getByRole('button', { name: 'Mark all read' }));
    expect(onMarkAllRead).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /New comment on Atlas/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onOpenItem).toHaveBeenCalledWith('n1');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes the panel when the trigger is clicked again', async () => {
    const user = userEvent.setup();
    render(<NotificationMenu notifications={notifications} />);
    const trigger = screen.getByRole('button', { name: 'Notifications (1 unread)' });
    await user.click(trigger);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    await user.click(trigger);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('renders the empty state', async () => {
    const user = userEvent.setup();
    render(<NotificationMenu notifications={[]} />);
    await user.click(screen.getByRole('button', { name: 'Notifications' }));
    expect(screen.getByText('No notifications')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Mark all read' })).not.toBeInTheDocument();
  });

  it('has no axe violations when open', async () => {
    const user = userEvent.setup();
    render(<NotificationMenu notifications={notifications} onMarkAllRead={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'Notifications (1 unread)' }));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations();
  });
});


describe('NotificationMenu wiring', () => {
  it('reports open state and routes href rows through linkComponent', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const RouterLink = ({ to, children, ...rest }: React.ComponentProps<'a'> & { to: string }) => (
      <a href={to} data-router="true" {...rest}>{children}</a>
    );
    render(
      <NotificationMenu
        notifications={[{ id: '1', title: 'Payout sent', href: '/payouts/1' }]}
        onOpenChange={onOpenChange}
        linkComponent={RouterLink}
        linkHrefProp="to"
      />
    );
    await user.click(screen.getByRole('button', { name: /Notifications/ }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    const row = screen.getByRole('link', { name: /Payout sent/ });
    expect(row).toHaveAttribute('data-router', 'true');
    expect(row).toHaveAttribute('href', '/payouts/1');
  });
});

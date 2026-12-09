import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { InboxMenu } from './InboxMenu';

const messages = [
  {
    id: 'm1',
    from: 'Riley Chen',
    subject: 'Launch checklist',
    preview: 'Two items left before we ship.',
    time: '5m',
    unread: true,
  },
  {
    id: 'm2',
    from: 'Payments',
    subject: 'Invoice received',
    time: '2h',
    unread: false,
  },
];

describe('InboxMenu', () => {
  it('announces the unread count in the trigger name', () => {
    render(<InboxMenu messages={messages} />);
    expect(screen.getByRole('button', { name: 'Inbox (1 unread)' })).toBeInTheDocument();
  });

  it('opens the panel and lists messages', async () => {
    const user = userEvent.setup();
    render(<InboxMenu messages={messages} />);
    await user.click(screen.getByRole('button', { name: 'Inbox (1 unread)' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Inbox' })).toBeInTheDocument();
    expect(screen.getByText('Riley Chen')).toBeInTheDocument();
    expect(screen.getByText('Launch checklist')).toBeInTheDocument();
    expect(screen.getByText('Two items left before we ship.')).toBeInTheDocument();
  });

  it('marks unread messages with text and calls the open handler', async () => {
    const user = userEvent.setup();
    const onOpenMessage = vi.fn();
    render(
      <InboxMenu
        messages={[messages[0]]}
        onOpenMessage={onOpenMessage}
        viewAllHref="/inbox"
      />
    );
    await user.click(screen.getByRole('button', { name: 'Inbox (1 unread)' }));
    expect(screen.getByText('Unread', { exact: false })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View all' })).toHaveAttribute('href', '/inbox');

    await user.click(screen.getByRole('button', { name: /Riley Chen/ }));
    expect(onOpenMessage).toHaveBeenCalledWith('m1');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('renders the empty state', async () => {
    const user = userEvent.setup();
    render(<InboxMenu messages={[]} />);
    await user.click(screen.getByRole('button', { name: 'Inbox' }));
    expect(screen.getByText('No messages')).toBeInTheDocument();
  });

  it('has no axe violations when open', async () => {
    const user = userEvent.setup();
    render(<InboxMenu messages={messages} viewAllHref="/inbox" />);
    await user.click(screen.getByRole('button', { name: 'Inbox (1 unread)' }));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations();
  });
});

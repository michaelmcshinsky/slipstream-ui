'use client';

import { useState } from 'react';
import { InboxMenu, type InboxMessage } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const messages: InboxMessage[] = [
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
    preview: 'The December invoice has been paid.',
    time: '2h',
  },
  {
    id: 'm3',
    from: 'Design',
    subject: 'Token review notes',
    preview: 'Three contrast pairs need a second look.',
    time: '1d',
    unread: true,
  },
];

export default function Demo() {
  const [lastOpened, setLastOpened] = useState('Nothing opened yet');

  return (
    <>
      <DemoCard
        title="Inbox with a full-inbox link"
        preview={
          <div className="flex min-h-44 flex-col items-start gap-4">
            <InboxMenu
              messages={messages}
              onOpenMessage={(id) => setLastOpened(id)}
              viewAllHref="/inbox"
            />
            <p role="status" className="text-sm text-muted-foreground">
              {lastOpened}
            </p>
          </div>
        }
        code={`<InboxMenu
  messages={messages}
  onOpenMessage={openMessage}
  viewAllHref="/inbox"
/>`}
        usage={`// The panel is a preview, not a mail client. Rows without href report
// through onOpenMessage and close the panel; viewAllHref adds the route to
// the full inbox.`}
        types={`type InboxMessage = {
  id: string;
  from: string;
  subject: string;
  preview?: string;
  time?: string;
  href?: string;
  unread?: boolean;
};

type InboxMenuProps = {
  messages: InboxMessage[];
  unreadCount?: number;
  onOpenMessage?: (id: string) => void;
  emptyLabel?: string;
  label?: string;
  title?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
};`}
      />
      <DemoCard
        title="Empty state"
        preview={<InboxMenu messages={[]} viewAllHref="/inbox" />}
        code={'<InboxMenu messages={[]} viewAllHref="/inbox" />'}
        usage={`// The empty message replaces the list; the full-inbox link still renders
// so the route stays reachable.`}
      />
    </>
  );
}

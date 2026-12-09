'use client';

import { useState } from 'react';
import { NotificationMenu, type NotificationItem } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const initial: NotificationItem[] = [
  {
    id: 'n1',
    title: 'New comment on Atlas',
    description: 'Riley mentioned you in the launch thread.',
    time: '2m',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Deployment finished',
    description: 'Production is serving the new build.',
    time: '18m',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Invoice paid',
    time: '1h',
  },
];

export default function Demo() {
  const [notifications, setNotifications] = useState(initial);
  const [lastOpened, setLastOpened] = useState('Nothing opened yet');

  const markAllRead = () =>
    setNotifications((current) => current.map((item) => ({ ...item, unread: false })));

  return (
    <>
      <DemoCard
        title="Activity bell"
        preview={
          <div className="flex min-h-44 flex-col items-start gap-4">
            <NotificationMenu
              notifications={notifications}
              onMarkAllRead={markAllRead}
              onOpenItem={(id) => setLastOpened(id)}
            />
            <p role="status" className="text-sm text-muted-foreground">
              {lastOpened}
            </p>
          </div>
        }
        code={`<NotificationMenu
  notifications={notifications}
  onMarkAllRead={markAllRead}
  onOpenItem={openNotification}
/>`}
        usage={`// The unread count is derived from the items; mark-all-read is only
// rendered while unread items exist. Selection closes the panel and calls
// onOpenItem before the row's own onSelect.`}
        types={`type NotificationItem = {
  id: string;
  title: string;
  description?: string;
  time?: string;
  href?: string;
  unread?: boolean;
  onSelect?: () => void;
};

type NotificationMenuProps = {
  notifications: NotificationItem[];
  unreadCount?: number;
  onMarkAllRead?: () => void;
  onOpenItem?: (id: string) => void;
  emptyLabel?: string;
  label?: string;
  title?: string;
  markAllLabel?: string;
  className?: string;
};`}
      />
      <DemoCard
        title="Empty state"
        preview={<NotificationMenu notifications={[]} />}
        code={'<NotificationMenu notifications={[]} />'}
        usage={`// The trigger still renders normally so the bell keeps its place in
// the toolbar; opening it shows the empty message and no mark-all action.`}
      />
    </>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/notification-menu', {
  title: 'NotificationMenu',
  description: 'Bell trigger with an unread badge and a panel that announces unread state as text, not colour alone.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('notification-menu')}
      id="notification-menu"
      title="NotificationMenu"
      description="Bell trigger with an unread badge and a panel that announces unread state as text, not colour alone."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'notifications', type: 'NotificationItem[]', defaultValue: 'required', description: 'Notifications with id, title and optional description, time, href, unread and onSelect.' },
        { name: 'unreadCount', type: 'number', description: 'Unread count override; derived from the items by default.' },
        { name: 'onMarkAllRead', type: '() => void', description: 'Shows the mark-all-read action when provided.' },
        { name: 'onOpenItem', type: '(id: string) => void', description: 'Called with the item id when a row is selected.' },
        { name: 'emptyLabel', type: 'string', defaultValue: "'No notifications'", description: 'Empty-state copy.' },
        { name: 'label', type: 'string', defaultValue: "'Notifications'", description: 'Trigger name; the unread count is appended.' },
        { name: 'title', type: 'string', defaultValue: "'Notifications'", description: 'Panel heading.' },
        { name: 'markAllLabel', type: 'string', defaultValue: "'Mark all read'", description: 'Mark-all-read label.' },
      ]}
      accessibility={[
        'The trigger name includes the unread count, for example “Notifications (2 unread)”.',
        'Each unread row carries a screen-reader “Unread” prefix in addition to the dot.',
        'Popover supplies the dialog semantics, Escape handling and focus restore; selection closes the panel.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

import type { Metadata } from 'next';
import Demo from './demo';
import { ComponentPage } from '@/components/component-page';
import { getRegistryManifest } from '@/lib/registry-manifests.generated';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/components/inbox-menu', {
  title: 'InboxMenu',
  description: 'Compact inbox trigger and panel with unread announcements, message previews and a full-inbox link.',
});

export default function Page() {
  return (
    <ComponentPage
      manifest={getRegistryManifest('inbox-menu')}
      id="inbox-menu"
      title="InboxMenu"
      description="Compact inbox trigger and panel with unread announcements, message previews and a full-inbox link."
      npmPackages="@slipstream-ui/core"
      propsRows={[
        { name: 'messages', type: 'InboxMessage[]', defaultValue: 'required', description: 'Messages with id, from and subject, plus optional preview, time, href and unread.' },
        { name: 'unreadCount', type: 'number', description: 'Unread count override; derived from the items by default.' },
        { name: 'onOpenMessage', type: '(id: string) => void', description: 'Called with the message id for rows without a href.' },
        { name: 'emptyLabel', type: 'string', defaultValue: "'No messages'", description: 'Empty-state copy.' },
        { name: 'label', type: 'string', defaultValue: "'Inbox'", description: 'Trigger name; the unread count is appended.' },
        { name: 'title', type: 'string', defaultValue: "'Inbox'", description: 'Panel heading.' },
        { name: 'viewAllHref', type: 'string', description: 'Footer link to the full inbox.' },
        { name: 'viewAllLabel', type: 'string', defaultValue: "'View all'", description: 'Footer link label.' },
      ]}
      accessibility={[
        'The trigger name includes the unread count, and unread rows carry a screen-reader “Unread” prefix.',
        'Rows read sender, subject, preview and time in DOM order; selection closes the panel.',
        'The panel is a Popover dialog: labelled by the trigger, Escape restores focus, outside click closes.',
      ]}
    >
      <Demo />
    </ComponentPage>
  );
}

# InboxMenu

Compact inbox trigger and panel for application chrome, with unread announcements and a full-inbox link.

> Component ID: `inbox-menu`
> Import: `import { InboxMenu } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/inbox-menu
> Registry: https://slipstreamui.com/registry/inbox-menu.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/core@0.23.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Messages and alerts are different surfaces. InboxMenu keeps the message preview small and scannable, shows sender, subject and a one-line preview, and gives people a direct route to the full inbox instead of turning the panel into a mail client.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| messages | `InboxMessage[]` | — | yes | Messages in display order. Each entry has id, from and subject, plus optional preview, time, href and unread. |
| unreadCount | `number` | — | no | Unread count override; defaults to the number of unread messages. |
| onOpenMessage | `(id: string) => void` | — | no | Called with the message id when a row without a href is selected. |
| emptyLabel | `string` | `No messages` | no | Shown when there are no messages. |
| label | `string` | `Inbox` | no | Accessible name for the trigger; the unread count is appended. |
| title | `string` | `Inbox` | no | Panel heading. |
| viewAllHref | `string` | — | no | Footer link to the full inbox. |
| viewAllLabel | `string` | `View all` | no | Footer link label. |

## Examples

### Inbox with a full-inbox link

The trigger announces 'Inbox (1 unread)' and the footer links to the full list.

```tsx
<InboxMenu
  messages={[
    { id: 'm1', from: 'Riley Chen', subject: 'Launch checklist', preview: 'Two items left.', time: '5m', unread: true },
    { id: 'm2', from: 'Payments', subject: 'Invoice received', time: '2h' },
  ]}
  onOpenMessage={openMessage}
  viewAllHref="/inbox"
/>
```

### Linked messages

Rows with href render as links.

```tsx
<InboxMenu messages={messages.map(m => ({ ...m, href: `/inbox/${m.id}` }))} />
```

## Anti-patterns

- **Don't put full message bodies in the panel** — The panel is a preview surface. Open the message route for the full thread so reading and replying stay on one page.
- **Don't use it for system alerts** — Use NotificationMenu for activity and status alerts. Mixing both in one list makes unread counts ambiguous.

## Accessibility

- **Unread count**: The trigger's accessible name includes the count, and each unread row carries a screen-reader 'Unread' prefix
- **Dialog panel**: Built on Popover: labelled by the trigger, closes on Escape and outside click, restores focus
- **Row name**: Rows read sender, subject, preview and time in order; the unread prefix comes first

## Composition

- Compose with **Topbar** — Place beside NotificationMenu in the actions slot
  
  ```tsx
  <Topbar actions={<><NotificationMenu notifications={alerts} /><InboxMenu messages={messages} /></>} />
  ```
- Compose with **NotificationMenu** — Keep messages and alerts separate
  
  ```tsx
  <><NotificationMenu notifications={alerts} /><InboxMenu messages={messages} viewAllHref="/inbox" /></>
  ```
- Related: Topbar, NotificationMenu, Popover, EmptyState


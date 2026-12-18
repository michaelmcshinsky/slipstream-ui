# NotificationMenu

Bell trigger with an unread badge and a notification panel that announces unread state as text.

> Component ID: `notification-menu`
> Import: `import { NotificationMenu } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/notification-menu
> Registry: https://slipstreamui.com/registry/notification-menu.json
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

Dashboards need one stable place for activity alerts. NotificationMenu standardises the bell, unread count, mark-all-read action and row anatomy, and makes the unread state audible instead of colour-only.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| notifications | `NotificationItem[]` | — | yes | Notifications in display order. Each entry has id and title, plus optional description, time, href, unread and onSelect. |
| unreadCount | `number` | — | no | Unread count override; defaults to the number of unread items. |
| onMarkAllRead | `() => void` | — | no | Renders a mark-all-read action inside the panel when provided. |
| onOpenItem | `(id: string) => void` | — | no | Called with the item id when a row is selected. |
| emptyLabel | `string` | `No notifications` | no | Shown when there are no notifications. |
| label | `string` | `Notifications` | no | Accessible name for the trigger; the unread count is appended. |
| title | `string` | `Notifications` | no | Panel heading. |
| markAllLabel | `string` | `Mark all read` | no | Mark-all-read action label. |
| onOpenChange | `(open: boolean) => void` | — | no | Called when the panel opens or closes, e.g. to mark notifications read on open. |
| linkComponent | `React.ElementType` | — | no | Router link element for rows with an href. |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop name used to pass the destination to linkComponent. |

## Examples

### Activity bell

The trigger announces 'Notifications (1 unread)' and the panel offers mark-all-read.

```tsx
<NotificationMenu
  notifications={[
    { id: 'n1', title: 'New comment on Atlas', description: 'Riley mentioned you.', time: '2m', unread: true },
    { id: 'n2', title: 'Invoice paid', time: '1h' },
  ]}
  onMarkAllRead={markAllRead}
  onOpenItem={openNotification}
/>
```

### Linked notifications

Rows with href render as links and still close the panel on selection.

```tsx
<NotificationMenu
  notifications={items.map(n => ({ ...n, href: `/activity/${n.id}` }))}
/>
```

## Anti-patterns

- **Don't poll inside the component** — Fetch and persist notifications in the application, then pass the current list. The component has no transport or storage.
- **Don't use colour as the only unread signal** — Rows already get a dot plus an 'Unread' screen-reader suffix. Replacing the row content with colour-only styling loses that signal.

## Accessibility

- **Unread count**: The trigger's accessible name includes the count, and each unread row carries a screen-reader 'Unread' prefix
- **Dialog panel**: Built on Popover: role=dialog labelled by the trigger, focuses the panel, closes on Escape and restores focus
- **Mark all read**: A real button with a visible label, only rendered when unread items exist and a handler is supplied

## Composition

- Compose with **Topbar** — Place in the actions slot
  
  ```tsx
  <Topbar actions={<NotificationMenu notifications={items} />} />
  ```
- Compose with **InboxMenu** — Pair with InboxMenu for messages; keep alerts and messages distinct
  
  ```tsx
  <><NotificationMenu notifications={alerts} /><InboxMenu messages={messages} /></>
  ```
- Related: Topbar, InboxMenu, Popover, Badge


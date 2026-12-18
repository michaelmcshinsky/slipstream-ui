# Topbar

Horizontal application bar with leading control, breadcrumbs, search, actions and a user slot.

> Component ID: `topbar`
> Import: `import { Topbar } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/topbar
> Registry: https://slipstreamui.com/registry/topbar.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: organism · Package: @slipstream-ui/core@0.23.0
=======
> Tier: organism · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: organism · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Product chrome repeats the same five-part row on every screen: navigation control, page context, search, actions and identity. Topbar owns that layout and its responsive wrapping so each page does not rebuild the same flex row and breakpoint rules.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| leading | `ReactNode` | — | no | Slot before the breadcrumbs: a menu button, logo or back link. |
| breadcrumbs | `ReactNode` | — | no | Breadcrumb trail or page context, hidden below the md breakpoint. |
| search | `ReactNode` | — | no | Search field or command trigger; wraps to its own full-width row below sm. |
| actions | `ReactNode` | — | no | Action buttons shown before the user slot. |
| user | `ReactNode` | — | no | User menu or avatar at the trailing edge. |
| bordered | `boolean` | `true` | no | Show the bottom border. |
| sticky | `boolean` | `false` | no | Stick to the top of the scroll container. |
| label | `string` | `Application toolbar` | no | Accessible name for the toolbar group. |

## Examples

### Dashboard chrome

The common application bar with all five regions filled.

```tsx
<Topbar
  leading={<IconButton label="Open navigation" icon={<MenuIcon />} />}
  breadcrumbs={<Breadcrumb items={trail} />}
  search={<Input aria-label="Search" placeholder="Search workspace" />}
  actions={<Button size="sm">Invite</Button>}
  user={<UserMenu name="Ada Lovelace" email="ada@example.com" />}
/>
```

### Search-first mobile layout

Below sm the search moves to its own row while the actions and identity stay on the first line.

```tsx
<Topbar
  breadcrumbs={<Breadcrumb items={trail} />}
  search={<Input aria-label="Search" />}
  actions={<NotificationMenu notifications={items} />}
  user={<UserMenu name="Ada Lovelace" />}
/>
```

## Anti-patterns

- **Don't nest another header landmark** — AppShell already renders the header element. Topbar is layout inside it; rendering a second header on the same page creates duplicate banner landmarks.
- **Don't put page navigation in the action cluster** — Actions are commands for the current page. Primary destinations belong in the sidebar or a menu.

## Accessibility

- **Toolbar group**: Renders role=group with an accessible name from the label prop
- **Slot content**: Topbar adds no interactivity; every control keeps its own name and focus ring
- **Responsive wrapping**: Search wraps below sm instead of shrinking controls below the 24px target

## Composition

- Compose with **AppShell** — Place Topbar in AppShell's header slot; set hideMobileMenu when Topbar owns its leading control
  
  ```tsx
  <AppShell header={<Topbar leading={<MenuButton />} user={<UserMenu name="Ada" />} />} sidebar={<Sidebar ... />}>...</AppShell>
  ```
- Compose with **UserMenu** — Fills the user slot
  
  ```tsx
  <Topbar user={<UserMenu name="Ada Lovelace" />} />
  ```
- Related: AppShell, Sidebar, UserMenu, Breadcrumb, Search


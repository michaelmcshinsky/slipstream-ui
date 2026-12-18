# UserMenu

Account trigger with avatar, name and a keyboard-accessible menu for profile actions and sign out.

> Component ID: `user-menu`
> Import: `import { UserMenu } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/user-menu
> Registry: https://slipstreamui.com/registry/user-menu.json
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

Every product shell ends with the same identity control. UserMenu owns the avatar/initials fallback, the account header and the menu keyboard contract so applications do not reimplement sign-out and profile routing in each header.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| name | `string` | — | yes | Display name shown in the trigger and menu header. |
| email | `string` | — | no | Secondary line in the trigger and menu header. |
| avatarSrc | `string` | — | no | Avatar image URL. Falls back to initials when absent. |
| initials | `string` | — | no | Initials override; derived from name by default. |
| actions | `UserMenuAction[]` | `[]` | no | Account actions rendered above the sign-out item. Each entry has label plus either href or onSelect. |
| onSignOut | `() => void` | — | no | Render a sign-out item and call this handler when selected. |
| signOutLabel | `string` | `Sign out` | no | Sign-out item label. |
| menuLabel | `string` | `Account` | no | Menu header label. |
| label | `string` | `Account menu for <name>` | no | Accessible name for the trigger. |
| showName | `boolean` | `true` | no | Show the name and email beside the avatar from the sm breakpoint. |
| linkComponent | `React.ElementType` | — | no | Custom link element for router-aware action links. |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop name used to pass the destination to linkComponent. |
| secondary | `ReactNode` | — | no | Custom secondary line (plan, team, role); overrides email in the trigger and header. |

## Examples

### Account menu with profile and billing

Links use href; sign out calls the handler.

```tsx
<UserMenu
  name="Ada Lovelace"
  email="ada@example.com"
  avatarSrc="/avatar.jpg"
  actions={[
    { label: 'Profile', href: '/settings/profile' },
    { label: 'Billing', href: '/settings/billing' },
  ]}
  onSignOut={() => signOut()}
/>
```

### Initials fallback

Without an image the trigger shows derived initials and the menu works the same.

```tsx
<UserMenu name="Riley Chen" onSignOut={handleSignOut} />
```

## Anti-patterns

- **Don't use it as a navigation list** — The menu is for account-level actions. Primary destinations belong in the sidebar or top navigation.
- **Don't hide sign-out behind a second menu** — Users expect sign out in the account menu. Nested account menus add a step and break the arrow-key model.

## Accessibility

- **Trigger name**: The trigger is labelled 'Account menu for <name>' by default and exposes aria-haspopup=menu
- **Keyboard menu**: Arrow keys, Home/End, typeahead and Escape are handled by the shared Menu primitive; Escape restores focus to the trigger
- **Avatar fallback**: The image is decorative (alt="") and initials are visible text; the trigger name carries the identity

## Composition

- Compose with **Topbar** — Fills the user slot
  
  ```tsx
  <Topbar user={<UserMenu name="Ada Lovelace" onSignOut={signOut} />} />
  ```
- Compose with **Menu** — Built on Menu; use Menu directly for non-account actions
  
  ```tsx
  <Menu><MenuTrigger>Actions</MenuTrigger><MenuContent>...</MenuContent></Menu>
  ```
- Related: Topbar, Menu, Avatar, AppShell


# Site header

Sticky marketing header with brand, primary nav (flat or grouped mega-menu), utility strip and actions; collapses to a grouped drawer on small screens.

> Block ID: `site-header`
> Renders: `site-header` as `<SiteHeader>`
> Category: chrome
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| brand | text | yes | Brand slot (logo/lockup), wrapped in a link to brandHref. |
| items | list | yes | Primary navigation items; {label, href} or grouped {label, columns}. |
| actions | component | no | Right-aligned actions. — allows: button, icon-button, theme-toggle |
| topBar | component | no | Slim utility strip above the brand row. |

## Content rules

- Every nav item needs a visible label; grouped items expose aria-expanded/aria-controls.
- Keep top-level items to 3-7; move the rest into grouped columns.

## Responsive

Desktop nav hides below the md breakpoint into an accessible drawer.

## Accessibility

- **Landmark**: Renders a banner/header landmark with labelled navigation.
- **Keyboard**: Mega menus open on focus/Enter, close on Escape and outside click.
- **Active state**: Current route marked with aria-current="page" via activeHref.

## Example

```tsx
<SiteHeader brand={<Logo />} items={navItems} actions={<Button>Sign in</Button>} linkComponent={Link} />
```

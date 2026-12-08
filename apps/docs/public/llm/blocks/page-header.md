# Page header

Standard page heading: optional breadcrumbs, level-1 title, description, right-aligned actions and a sub-row slot.

> Block ID: `page-header`
> Renders: `page-header` as `<PageHeader>`
> Category: app
> Heading level: h1

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Page title — the page's single h1. |
| description | text | no | Supporting line under the title. |
| subtitle | text | no | Secondary line. |
| breadcrumbs | component | no | Breadcrumb trail above the title. — allows: breadcrumb |
| actions | component | no | Right-aligned actions. — allows: button, button-group |

## Content rules

- Exactly one page-header (or other h1 block) per page.

## Responsive

Actions wrap below the title on narrow screens.

## Accessibility

- **Heading**: Title renders as the page's h1 (as="h1" default for level 1).
- **Breadcrumbs**: Breadcrumb trail exposes aria-label="Breadcrumb".

## Example

```tsx
<PageHeader title="Invoices" description="All billing documents" actions={<Button>New invoice</Button>} />
```

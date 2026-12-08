# Logo cloud

Trust strip for member, customer or partner logos with captions, columns and optional links.

> Block ID: `logo-cloud`
> Renders: `logo-cloud` as `<LogoCloud>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| items | list | yes | Logos: [{src|logo, alt, href?, caption?}]. |
| caption | text | no | Caption above the strip. |

## Content rules

- 4-8 logos read best; every logo needs alt text naming the organization.

## Responsive

Columns collapse to a wrapped row on small screens.

## Accessibility

- **Alt text**: Each logo image carries alt text; linked logos keep the link name.
- **Decorative option**: Mark purely decorative repeats alt="" and aria-hidden.

## Example

```tsx
<LogoCloud items={customers} caption="Trusted by" columns={6} />
```

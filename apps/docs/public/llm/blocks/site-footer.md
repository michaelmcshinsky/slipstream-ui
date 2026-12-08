# Site footer

Marketing footer with brand/contact column, link columns, optional social links and newsletter band, and a legal bar.

> Block ID: `site-footer`
> Renders: `site-footer` as `<SiteFooter>`
> Category: chrome
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| brand | text | no | Brand slot (logo/lockup). |
| tagline | text | no | Short line under the brand. |
| contact | component | no | Contact block under the tagline. |
| columns | list | yes | Link columns: [{title, links: [{label, href}]}]. |
| newsletter | component | no | Capture band between grid and legal bar. — allows: newsletter |
| legal | component | no | Bottom bar: copyright, legal, status links. |

## Content rules

- Include a legal bar with copyright and privacy/terms links on public pages.
- Keep column titles short (1-3 words) and links descriptive.

## Responsive

Grid stacks to 1-2 columns on small screens; newsletter and legal bars go full width.

## Accessibility

- **Landmark**: Renders a contentinfo landmark.
- **Links**: External links get target=_blank + rel=noopener noreferrer.

## Example

```tsx
<SiteFooter brand={<Logo />} columns={footerColumns} legal={<Copyright />} linkComponent={Link} />
```

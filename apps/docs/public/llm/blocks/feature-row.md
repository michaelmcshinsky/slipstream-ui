# Feature row

Alternating media and copy row for mid-page feature sections.

> Block ID: `feature-row`
> Renders: `feature-row` as `<FeatureRow>`
> Category: marketing
> Heading level: h2

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Feature title — renders at headingLevel (default h2). |
| description | text | no | Feature copy. |
| eyebrow | text | no | Small label above the title. |
| actions | component | no | Optional CTA. — allows: button, link |
| media | image (alt required) | no | Feature visual; alternates sides via mediaPosition. |

## Content rules

- Use 1-3 rows per page; each row should add a distinct benefit.

## Responsive

Media and copy stack on small screens; mediaPosition alternates for rhythm.

## Accessibility

- **Alt text**: media requires alt text describing the visual.
- **Heading order**: Keep level monotonic with the page outline.

## Example

```tsx
<FeatureRow title="Realtime sync" description="..." media={{ src: "/sync.png", alt: "Sync diagram" }} actions={<Link href="/docs">Docs</Link>} />
```

# Feature grid

Grid of feature or benefit cards with an icon, title, copy and optional link.

> Block ID: `feature-grid`
> Renders: `feature-grid` as `<FeatureGrid>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| features | list | yes | Cards: [{icon, title, description, href?}]. |

## Content rules

- 3-6 cards per grid; each card title is a short noun phrase.
- Pair with a section-heading block for the section title.

## Responsive

Columns collapse 3→2→1 across breakpoints.

## Accessibility

- **Headings**: Card titles are not page headings; do not fake outline levels.
- **Links**: Card links have descriptive text, not "learn more" alone.

## Example

```tsx
<SectionHeading title="Features" /><FeatureGrid features={features} columns={3} />
```

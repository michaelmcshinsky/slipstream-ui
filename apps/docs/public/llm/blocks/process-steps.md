# Process steps

Ordered process cards with derived step numbers or custom icons.

> Block ID: `process-steps`
> Renders: `process-steps` as `<ProcessSteps>`
> Category: marketing
> Heading level: h2

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| steps | list | yes | Steps: [{title, description, icon?}]. |

## Content rules

- 3-5 steps; each step is one action the user takes.

## Responsive

Columns collapse to a vertical timeline on small screens.

## Accessibility

- **Order**: Renders an ordered structure; step numbers are derived, not decorative.
- **Headings**: headingLevel prop sets the section heading level.

## Example

```tsx
<ProcessSteps steps={[{ title: "Connect", description: "Link your data" }, { title: "Configure", description: "Pick a template" }]} />
```

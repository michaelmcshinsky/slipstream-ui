# Section heading

Section heading block: eyebrow, title (level 2-4), description and actions, with left/center alignment and three sizes.

> Block ID: `section-heading`
> Renders: `section-heading` as `<SectionHeading>`
> Category: content
> Heading level: h2

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Section title. |
| description | text | no | Supporting copy. |
| eyebrow | text | no | Small label above the title. |
| actions | component | no | Optional action beside the heading. — allows: link, button |

## Content rules

- Use level 2 for top-level page sections; descend only through real nesting.

## Responsive

Centers or left-aligns responsively; actions move under the title on small screens.

## Accessibility

- **Heading order**: level prop controls the rendered h2-h4; keep document order monotonic.

## Example

```tsx
<SectionHeading eyebrow="Features" title="Everything you need" description="One line of context" />
```

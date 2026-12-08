# CTA section

Full-width conversion band with eyebrow, headline, supporting copy and actions.

> Block ID: `cta-section`
> Renders: `cta-section` as `<CTASection>`
> Category: marketing
> Heading level: h2

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Call-to-action headline — renders at h2. |
| description | text | no | Supporting copy. |
| eyebrow | text | no | Small label above the title. |
| actions | component | no | CTA buttons. — allows: button, button-group |

## Content rules

- One CTA section per page; repeat the primary conversion goal.

## Responsive

Stacks copy above actions on small screens.

## Accessibility

- **Heading**: Title renders as h2 within the page outline.
- **Contrast**: tone="inverse"/"brand" variants keep button contrast.

## Example

```tsx
<CtaSection eyebrow="Get started" title="Start free today" actions={<Button size="lg">Sign up</Button>} />
```

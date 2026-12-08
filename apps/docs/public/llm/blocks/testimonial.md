# Testimonial

Semantic written testimonial with quote, person, role, company, avatar and logo slots.

> Block ID: `testimonial`
> Renders: `testimonial` as `<Testimonial>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| quote | text | yes | The testimonial quote. |
| name | text | yes | Person name. |
| role | text | no | Role/title. |
| company | text | no | Company or product. |
| avatar | image | no | Headshot; alt should name the person. |
| logo | image | no | Company logo; alt names the company. |

## Content rules

- Use real quotes with permission; never fabricate testimonials.
- Attribute every quote to a real person and company.

## Responsive

Card variant stacks avatar above quote on small screens.

## Accessibility

- **Semantics**: Quote uses blockquote/figure semantics with visible attribution.
- **Alt text**: avatar alt names the person; logo alt names the company.

## Example

```tsx
<Testimonial quote="It cut our setup time in half." name="Ada Lovelace" role="CTO" company="Analytical Engines" />
```

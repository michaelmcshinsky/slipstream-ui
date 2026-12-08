# Prose

Self-contained long-form typography for rendered markdown/MDX: headings, links, lists, code, tables, quotes and figures.

> Block ID: `prose`
> Renders: `prose` as `<Prose>`
> Category: content
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| content | richtext | yes | Rendered markdown/MDX body. |

## Content rules

- Article bodies own their h2/h3 outline; the page supplies exactly one h1 above.
- Images inside prose need alt text; decorative images use alt="".

## Responsive

Measure capped for readability; tables scroll on small screens.

## Accessibility

- **Headings**: Markdown heading levels must not skip (h2→h4 without h3).
- **Alt text**: Every content image carries alt text.
- **Links**: Link text is descriptive; no bare "click here".

## Example

```tsx
<Prose>{markdownContent}</Prose>
```

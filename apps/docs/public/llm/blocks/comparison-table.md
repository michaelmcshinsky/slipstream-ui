# Comparison table

Marketing comparison table with check/dash boolean cells, a highlighted column and responsive overflow.

> Block ID: `comparison-table`
> Renders: `comparison-table` as `<ComparisonTable>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| columns | list | yes | Compared plans/options. |
| rows | list | yes | Feature rows: [{label, values: boolean[]|string[] }]. |
| caption | text | no | Accessible table caption. |
| featureLabel | text | no | Label for the feature column. |

## Content rules

- Keep rows scannable (under ~12); group long comparisons.
- Always provide a caption describing what is compared.

## Responsive

Scrolls horizontally on small screens with the feature column pinned.

## Accessibility

- **Table semantics**: Real table markup with caption and column headers.
- **Boolean cells**: Check/dash cells carry sr-only yes/no text.

## Example

```tsx
<ComparisonTable columns={["Free","Pro"]} rows={rows} caption="Plan comparison" />
```

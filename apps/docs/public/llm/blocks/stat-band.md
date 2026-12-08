# Stat band

Semantic description list of headline stats with labels, optional hints and column presets.

> Block ID: `stat-band`
> Renders: `stat-band` as `<StatBand>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| items | list | yes | Stats: [{value, label, hint?}]. |

## Content rules

- Use real, current numbers only — never placeholder stats.
- 3-4 stats read best; values should be short ("10k+", "99.9%").

## Responsive

Columns collapse to a stacked list on small screens.

## Accessibility

- **Semantics**: Renders a description list so value/label pairs stay associated.

## Example

```tsx
<StatBand items={[{ value: "10k+", label: "Teams" }, { value: "99.9%", label: "Uptime" }]} columns={4} />
```

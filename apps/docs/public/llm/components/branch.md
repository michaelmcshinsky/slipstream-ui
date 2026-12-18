# Branch

Variant navigation for branched messages: previous/next arrows with an N/M position indicator.

> Component ID: `branch`
> Import: `import { Branch } from '@slipstream-ui/ai'`
> Docs: https://slipstreamui.com/docs/components/branch
> Registry: https://slipstreamui.com/registry/branch.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: atom · Package: @slipstream-ui/ai@0.23.0
=======
> Tier: atom · Package: @slipstream-ui/ai@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: atom · Package: @slipstream-ui/ai@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Let users compare alternative AI responses without leaving the transcript flow.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| count | `number` | — | yes | Total variants; renders nothing below 2. |
| selected | `number` | — | no | Controlled zero-based index. |
| defaultSelected | `number` | `0` | no | Uncontrolled initial index. |
| onSelect | `(index: number) => void` | — | no | Called with the chosen variant index. |
| labels | `object` | — | no | Overrides for previous/next aria-labels. |

## Examples

### Two variants

```tsx
<Branch count={variants.length} selected={i} onSelect={setI} />
```

## Anti-patterns

- **Do not swap message content without syncing selected** — In controlled mode the displayed variant must follow onSelect.

## Accessibility

- **Boundary disabling**: Arrows disable at ends instead of wrapping silently.
- **Position announcement**: N/M indicator uses aria-live=polite.

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **minimum**: Branch renders nothing when count is below 2 — Render Branch only when there are at least two variants.


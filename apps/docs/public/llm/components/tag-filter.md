# TagFilter

Selectable tag chips for filtering content-hub lists, with counts, single/multi modes and a clear-all action.

> Component ID: `tag-filter`
> Import: `import { TagFilter } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/tag-filter
> Registry: https://slipstreamui.com/registry/tag-filter.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/core@0.23.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Blog and resource hubs filter by topic. TagFilter owns the chip toggle semantics, pressed state, live-region count announcement and clear-all reset so consumers don't rebuild a button group each time.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| options | `TagFilterOption[]` | — | yes | Tags to offer. Each has key, label and optional count. |
| value | `string[]` | — | no | Controlled selection of option keys. Omit for uncontrolled usage. |
| defaultValue | `string[]` | `[]` | no | Initial selection for uncontrolled usage. |
| onChange | `(selected: string[]) => void` | — | no | Fired with the next selection whenever it changes. |
| onClearAll | `() => void` | — | no | Fired when the clear-all action is used. |
| mode | `'single' | 'multi'` | `multi` | no | 'single' keeps at most one tag selected; 'multi' toggles freely. |
| label | `string` | `Filter by tag` | no | Accessible name for the filter group. |
| showClear | `boolean` | `true` | no | Shows a clear-all action while anything is selected. |
| clearLabel | `string` | `Clear all` | no | Label for the clear-all action. |
| size | `'sm' | 'md'` | `md` | no | Chip scale. |
| options[].ariaLabel | `string` | — | no | Accessible name when the visible tag label is too terse. |

## Examples

### Topic filter

Controlled multi-select tag chips above a post grid.

```tsx
<TagFilter
  options={[
    { key: 'design', label: 'Design', count: 12 },
    { key: 'engineering', label: 'Engineering', count: 8 },
  ]}
  value={selected}
  onChange={setSelected}
/>
```

## Anti-patterns

- **Don't use for navigation** — TagFilter filters a list in place. Category navigation belongs in Breadcrumb or nav links.
- **Don't hide the pressed state** — aria-pressed communicates selection; removing visual pressed styling confuses sighted users.

## Accessibility

- **Toggle buttons**: Each chip is a button with aria-pressed reflecting selection
- **Live region**: A polite aria-live span announces the selection count
- **Group label**: role=group with an accessible name via label

## Composition

- Compose with **ArticleCard** — Filters the grid of article cards below it
  
  ```tsx
  <TagFilter options={tags} value={selected} onChange={setSelected} /><Grid>{filtered.map(p => <ArticleCard ... />)}</Grid>
  ```
- Compose with **AppliedFilters** — Shows the active tag selection as removable chips elsewhere on the page
  
  ```tsx
  <AppliedFilters filters={selectedTags} onRemove={remove} />
  ```
- Related: FilterChips, AppliedFilters, ArticleCard


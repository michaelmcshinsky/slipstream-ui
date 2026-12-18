# SavedSearchMenu

Trigger and panel for applying or deleting a member's saved searches without leaving the page.

> Component ID: `saved-search-menu`
> Import: `import { SavedSearchMenu } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/saved-search-menu
> Registry: https://slipstreamui.com/registry/saved-search-menu.json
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

Directory and dashboard pages let people keep recurring filters. SavedSearchMenu gives that list one consistent panel with an explicit apply target and a separate delete control, so a destructive action is never the same hit area as the primary one.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| searches | `SavedSearch[]` | — | yes | Saved searches in display order. Each entry has id and name, plus an optional description. |
| onApply | `(search: SavedSearch) => void` | — | yes | Called when a saved search is applied; the panel closes. |
| onDelete | `(search: SavedSearch) => void` | — | no | Enables the per-row delete control when provided. |
| renderItemAction | `(search: SavedSearch) => ReactNode` | — | no | Extra per-row control rendered before the delete button, such as an email-alert toggle or edit action. |
| footer | `ReactNode` | — | no | Footer slot below the list, such as a Save current search action. |
| emptyLabel | `string` | `No saved searches yet` | no | Shown when there are no saved searches. |
| label | `string` | `Saved searches` | no | Accessible name for the trigger; also the visible label from sm upward. |
| title | `string` | `Saved searches` | no | Panel heading. |
| deleteLabel | `string` | `Delete` | no | Accessible verb for the delete controls; the search name is appended. |

## Examples

### Apply and delete

Applying closes the panel; deleting keeps it open so several entries can be removed.

```tsx
<SavedSearchMenu
  searches={[
    { id: 's1', name: 'My open deals', description: 'Stage: proposal' },
    { id: 's2', name: 'Renewals this month' },
  ]}
  onApply={applySearch}
  onDelete={deleteSearch}
/>
```

### Row actions and footer

Keeps per-search extras (alert toggle) and a save action inside the same panel.

```tsx
<SavedSearchMenu
  searches={searches}
  onApply={applySearch}
  onDelete={deleteSearch}
  renderItemAction={(search) => (
    <IconButton label={search.alerts ? 'Pause alerts' : 'Enable alerts'} onClick={() => toggleAlerts(search)} />
  )}
  footer={<Button size="sm" onClick={saveCurrent}>Save current search</Button>}
/>
```

### Read-only list

Omit onDelete to hide the delete controls.

```tsx
<SavedSearchMenu searches={searches} onApply={applySearch} />
```

## Anti-patterns

- **Don't merge apply and delete into one row click** — The row is the apply target and the trash button is the delete target. Combining them makes an accidental delete one mis-click away.
- **Don't fetch or persist inside the component** — The component is presentational. Load searches in the page and update the array after delete or save.

## Accessibility

- **Separate hit areas**: The name/description area applies; a sibling icon button deletes with an aria-label of 'Delete <name>'
- **Dialog panel**: Built on Popover: labelled by the trigger, closes on Escape and outside click, restores focus
- **Empty state**: A plain text message replaces the list so the panel never shows an empty navigation region

## Composition

- Compose with **Topbar** — Place in the actions or search cluster
  
  ```tsx
  <Topbar actions={<SavedSearchMenu searches={searches} onApply={apply} />} />
  ```
- Compose with **FilterPanel** — Applying a saved search should set the filter state rendered by FilterPanel
  
  ```tsx
  <><SavedSearchMenu ... /><FilterPanel ... /></>
  ```
- Related: Topbar, FilterPanel, MultiSelect, Search


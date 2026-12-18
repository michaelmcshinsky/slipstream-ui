# EmptyState

Placeholder for empty collections, zero-result searches and unconfigured features, with title, description and action slots.

> Component ID: `empty-state`
> Import: `import { EmptyState } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/empty-state
> Registry: https://slipstreamui.com/registry/empty-state.json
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

Empty states are where users decide what to do next. A consistent icon/title/description/action hierarchy beats ad-hoc 'No data' strings, and a stable structure is easier for screen readers and tests.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| title | `string` | — | yes | Primary message. |
| description | `ReactNode` | — | no | Supporting copy; accepts inline links. |
| icon | `ReactNode` | — | no | Decorative icon/illustration above the title. |
| action | `ReactNode` | — | no | Primary action (Button or link). |
| actions | `ReactNode` | — | no | Alias for `action` for codebases that pass a list of actions. |
| secondaryAction | `ReactNode` | — | no | Secondary action beside the primary one. |
| titleAs | `'p' | 'h2' | 'h3' | 'h4'` | `p` | no | Heading level for the title. Defaults to a paragraph. |
| size | `'sm' | 'md'` | `md` | no | Compact padding for panels/table bodies. |
| align | `'center' | 'start'` | `center` | no | Horizontal alignment of content and actions. Use 'start' for content pages and filtered lists. |
| tone | `'plain' | 'panel'` | `plain` | no | Surface treatment. 'panel' is a tinted, solid-bordered surface for content pages; 'plain' keeps the dashed outline. |
| linkComponent | `React.ElementType` | — | no | Custom link element for action hrefs (Next Link, react-router Link). |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop used to pass the destination to linkComponent. |
| titleClassName | `string` | — | no | Extra classes for the title (display scale, ink colour). |
| descriptionClassName | `string` | — | no | Extra classes for the description. |

## Examples

### Empty collection

Title, explanation and one primary action.

```tsx
<EmptyState
  title="No classes yet"
  description="Create your first class to get started."
  action={<Button>New class</Button>}
/>
```

### Filtered-list panel

Left-aligned tinted panel with multiple actions for content pages.

```tsx
<EmptyState
  align="start"
  tone="panel"
  title="No matches"
  description="Try widening the filters or clearing them."
  action={{ label: 'Clear filters', onClick: reset }}
  secondaryAction={<Link href="/items">Browse all</Link>}
/>
```

## Anti-patterns

- **Don't use it for errors** — Empty is a normal state; failures need Alert/ErrorAlert with retry affordances.

## Accessibility

- **Action targets**: Actions are whatever you pass — use Button/link components so they stay focusable and announced

## Composition

- Compose with **Card** — Often rendered inside a Card body or a DataTable empty slot
  
  ```tsx
  <Card><CardContent><EmptyState … /></CardContent></Card>
  ```
- Related: Alert, Card, DataTable


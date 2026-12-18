# AvatarGroup

An overlapping avatar row that collapses the overflow into a counted +N bubble.

> Component ID: `avatar-group`
> Import: `import { AvatarGroup } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/avatar-group
> Registry: https://slipstreamui.com/registry/avatar-group.json
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/core@0.22.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.21.2
>>>>>>> feat/avatar-group-v2
=======
> Tier: molecule · Package: @slipstream-ui/core@0.22.1
>>>>>>> feat/manifest-validation-rules
=======
> Tier: molecule · Package: @slipstream-ui/core@0.23.0
>>>>>>> feat/validation-rules-surfaces
> Manifest schema: v1 · manifest: v1

## Design intent

People lists need one compact footprint without losing the sense that more people exist. AvatarGroup owns the overlap and the ring that separates each face from the one behind it, then replaces the tail with a +N bubble when the list exceeds max. Each avatar keeps its own image and fallback, so the group never replaces per-person accessible names.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| children | `ReactNode` | — | yes | Avatar children. Only the first max - 1 render when the list overflows. |
| max | `number` | `4` | no | Most avatars to show before collapsing the rest into a +N bubble. Values below 1 are clamped to 1. |
| label | `string` | `Group members` | no | Accessible name for the group. Default "Group members". |
| className | `string` | — | no | Additional CSS classes for spacing, size or alignment. |

## Examples

### Project members

Three faces and a +3 bubble; pass aria-label so the group is announced before its people.

```tsx
<AvatarGroup aria-label="Project members" max={4}>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MK</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>JS</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>RD</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>TP</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>CW</AvatarFallback></Avatar>
</AvatarGroup>
```

### Small team, no overflow

When the list fits inside max, every avatar renders and no bubble appears.

```tsx
<AvatarGroup aria-label="Design leads">
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MK</AvatarFallback></Avatar>
</AvatarGroup>
```

### Collapsed list

Two faces plus a +3 bubble; max includes the bubble itself.

```tsx
<AvatarGroup aria-label="Reviewers" max={3}>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>MK</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>JS</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>RD</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>TP</AvatarFallback></Avatar>
</AvatarGroup>
```

## Anti-patterns

- **Don't pass non-Avatar elements** — The group's negative spacing and ring target direct children, so buttons, badges or raw images break the overlap. Compose Avatar children only.
- **Don't rely on the bubble alone to name the list** — The +N bubble announces "and N more", but screen reader users still need to know what the set represents. Always pass label or aria-label.
- **Don't use the group when every person matters** — Collapsing hides names from sighted users. For approval lists or rosters that must show each person, render the avatars without max or use a table.

## Accessibility

- **Group semantics**: Renders role=group with an aria-label (default "Group members"); an aria-label prop overrides the default
- **Overflow announcement**: The +N bubble is aria-hidden and paired with visually hidden text "and N more"
- **Per-avatar names**: Children keep their own AvatarImage alt and AvatarFallback text; the group does not override them

## Composition

- Compose with **Avatar** — Direct children; each keeps its own image, fallback and size
  
  ```tsx
  <AvatarGroup max={4}><Avatar><AvatarFallback>AL</AvatarFallback></Avatar></AvatarGroup>
  ```
- Compose with **Badge** — Don't nest inside the group; show counts in the +N bubble or beside the group
  
  ```tsx
  <AvatarGroup max={2}>{avatars}</AvatarGroup>
  ```
- Compose with **Table** — For rosters where every person must stay visible, use Table or a plain flex row instead of collapsing
  
  ```tsx
  <Table>...</Table>
  ```
- Related: Avatar, Badge, Table


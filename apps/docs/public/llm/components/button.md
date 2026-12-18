# Button

A clickable button component with variants for different visual styles and sizes

> Component ID: `button`
> Import: `import { Button } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/button
> Registry: https://slipstreamui.com/registry/button.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: atom · Package: @slipstream-ui/core@0.23.0
=======
> Tier: atom · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: atom · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

The Button component is a fundamental interactive element that triggers actions or navigation. It provides visual feedback through hover/active states and supports multiple variants to match different semantic contexts (primary actions, destructive actions, navigation, etc.).

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| variant | `'default' | 'primary' | 'destructive' | 'danger' | 'success' | 'warning' | 'info' | 'outline' | 'outline-destructive' | 'outline-success' | 'outline-warning' | 'outline-info' | 'secondary' | 'ghost' | 'link' | 'contrast' | 'onDark'` | `default` | no | Visual style variant of the button |
| size | `'default' | 'sm' | 'xs' | 'lg' | 'icon'` | `default` | no | Size variant of the button |
| asChild | `boolean` | `false` | no | When true, renders as a child component using Radix Slot for composition |
| disabled | `boolean` | `false` | no | Disables the button and prevents interaction |
| children | `ReactNode` | — | no | Content to display inside the button |
| onClick | `(event: MouseEvent<HTMLButtonElement>) => void` | — | no | Handler called when button is clicked |
| type | `'button' | 'submit' | 'reset'` | `button` | no | HTML button type attribute |
| loading | `boolean` | `false` | no | Shows a spinner, disables the button and sets aria-busy. |
| loadingLabel | `string` | `'Loading'` | no | Screen-reader text while loading; localize this for non-English apps. |

## Examples

### Primary action button

Default variant for primary actions in the interface

```tsx
<Button>Click me</Button>
```

### Destructive action

Use for destructive or dangerous actions like delete, remove, etc.

```tsx
<Button variant="destructive">Delete</Button>
```

### Outline button

Secondary action with less visual weight

```tsx
<Button variant="outline">Cancel</Button>
```

### Small button

Compact size for dense interfaces

```tsx
<Button size="sm">Small</Button>
```

### Icon button

Square button for icon-only actions; always give it an aria-label

```tsx
<Button size="icon" aria-label="Add item"><Icon /></Button>
```

### As link

Button styled as a link, using asChild for composition

```tsx
<Button variant="link" asChild><a href="/docs">Learn more</a></Button>
```

## Anti-patterns

- **Don't use for navigation alone** — Buttons should trigger actions, not just navigate. Use proper navigation components.
- **Don't nest buttons** — Never nest buttons - it breaks accessibility and HTML validity
- **Don't use vague text** — Button text should clearly describe what will happen

## Accessibility

- **Keyboard navigation**: Button is natively focusable and can be activated with Enter or Space key
- **Screen reader support**: Button role is automatically announced. Content is read as button label
- **Disabled state**: Disabled buttons are not focusable and screen readers announce as disabled

## Composition

- Compose with **Icon** — Buttons can contain icons alongside text or as icon-only buttons
  
  ```tsx
  <Button><Icon />Text</Button> or <Button size="icon"><Icon /></Button>
  ```
- Compose with **Dialog** — Buttons commonly trigger dialog open/close actions
  
  ```tsx
  <Button onClick={() => setOpen(true)}>Open dialog</Button>
  ```
- Related: IconButton, Link, Tooltip


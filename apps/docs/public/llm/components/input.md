# Input

A text input field with support for various input types and standard HTML input attributes

> Component ID: `input`
> Import: `import { Input } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/input
> Registry: https://slipstreamui.com/registry/input.json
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

The Input component provides a styled text input that follows the design system. It supports all standard HTML input attributes and includes proper focus states, disabled states, and file input styling.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| type | `string` | `text` | no | HTML input type (text, password, email, number, etc.) |
| placeholder | `string` | — | no | Placeholder text to display when input is empty |
| value | `string` | — | no | Current value of the input (controlled component) |
| defaultValue | `string` | — | no | Default value for uncontrolled input |
| disabled | `boolean` | `false` | no | Disables the input |
| required | `boolean` | `false` | no | Marks the input as required for form validation |
| onChange | `(event: ChangeEvent<HTMLInputElement>) => void` | — | no | Handler called when input value changes |
| onFocus | `(event: FocusEvent<HTMLInputElement>) => void` | — | no | Handler called when input is focused |
| onBlur | `(event: FocusEvent<HTMLInputElement>) => void` | — | no | Handler called when input loses focus |

## Examples

### Basic text input

Simple text input with placeholder

```tsx
<Label htmlFor="name">Your name</Label>
<Input id="name" placeholder="Enter your name" />
```

### Email input

Input optimized for email addresses

```tsx
<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="user@example.com" />
```

### Password input

Input that obscures text for passwords

```tsx
<Label htmlFor="password">Password</Label>
<Input id="password" type="password" placeholder="Enter password" />
```

### Controlled input

Input with controlled state

```tsx
<Label htmlFor="search">Search</Label>
<Input
  id="search"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Controlled input"
/>
```

### Disabled input

Input that cannot be interacted with

```tsx
<Label htmlFor="disabled">Disabled field</Label>
<Input id="disabled" disabled placeholder="Disabled input" />
```

### File input

Input for file uploads with styled file button

```tsx
<Label htmlFor="file">Upload file</Label>
<Input id="file" type="file" />
```

## Anti-patterns

- **Don't use Input for multi-line text** — Input is for single-line text. Use Textarea for multi-line content.
- **Don't ignore validation** — Provide visual feedback for validation errors
- **Don't use vague placeholders** — Placeholders should describe what input is expected

## Accessibility

- **Keyboard navigation**: Input is natively focusable and supports all keyboard input
- **Screen reader support**: Input type and placeholder are announced. Use aria-label or aria-labelledby for additional context
- **Form validation**: Supports HTML5 validation attributes (required, pattern, min, max)
- **Disabled state**: Disabled inputs are not focusable and screen readers announce as disabled

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **accessibleName**: Input has no accessible name; placeholder text is not a label — Pair with <Label htmlFor="id"> and an id, or add aria-label/aria-labelledby.

## Composition

- Compose with **Label** — Inputs should always have associated labels for accessibility
  
  ```tsx
  <Label htmlFor="email">Email</Label><Input id="email" />
  ```
- Compose with **Form** — Inputs are typically used within form components for validation and submission
  
  ```tsx
  Form groups multiple inputs together for validation
  ```
- Related: Textarea, Label, Form, Select


# Select

Accessible select built on the native <select> with flat options, optgroups, a placeholder row and native multi-select.

> Component ID: `select`
> Import: `import { Select } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/select
> Registry: https://slipstreamui.com/registry/select.json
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

Native selects keep platform keyboard, mobile picker and screen-reader behavior for free. Groups cover coarse categorization, placeholder renders the 'choose one' affordance, and multiple switches the contract to string[] for tag-picker use cases without reimplementing a listbox.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| options | `SelectOption[]` | — | no | Flat options ({ value, label, disabled? }). Ignored when groups is provided. |
| label | `string` | — | no | Visible label rendered and associated via htmlFor/aria |
| labelHidden | `boolean` | `false` | no | Keep the label for assistive tech but hide it visually, so the control lines up with sibling inputs in a filter bar or toolbar. |
| value | `string | string[]` | — | no | Controlled value (string, or string[] when multiple). |
| defaultValue | `string | string[]` | — | no | Initial value when uncontrolled. |
| onChange | `React.ChangeEventHandler<HTMLSelectElement>` | — | no | Native change event, compatible with react-hook-form register(). |
| groups | `SelectOptionGroup[]` | — | no | Optgroups: [{ label, options }] rendered with a heading per section. |
| placeholder | `string` | — | no | Renders a disabled empty option as the 'choose one' affordance. |
| multiple | `boolean` | `false` | no | Native multi-select; value/defaultValue and onValueChange switch to string[]. |
| onValueChange | `(value: string | string[]) => void` | — | no | Value-based callback for controlled usage; string[] when multiple. |
| children | `React.ReactNode` | — | no | Native <option>/<optgroup> children for dynamic lists. Used only when neither options nor groups is provided; options takes precedence, groups takes precedence over options. |

## Examples

### Grouped options

Optgroups with a placeholder row.

```tsx
<Select
  label="Plan"
  placeholder="Choose a plan"
  groups={[
    { label: 'Individual', options: [{ value: 'free', label: 'Free' }] },
    { label: 'Business', options: [{ value: 'team', label: 'Team' }] },
  ]}
/>
```

### Multi-select

Native listbox with a string[] contract.

```tsx
<Select
  label="Channels"
  multiple
  value={channels}
  onValueChange={setChannels}
  options={[{ value: 'email', label: 'Email' }, { value: 'slack', label: 'Slack' }]}
/>
```

### Controlled select

Keep the selected value in state and render it back through value.

```tsx
const [size, setSize] = useState('default');

<Select
  label="Size"
  value={size}
  onValueChange={setSize}
  options={[
    { value: 'default', label: 'Default' },
    { value: 'sm', label: 'Small' },
    { value: 'lg', label: 'Large' },
  ]}
/>
```

### Native option children

When the option list is already JSX (dynamic labels, optgroups from data), pass children instead of options; the native change event keeps react-hook-form register() working.

```tsx
<Select label="State" {...register('state')}>
  {states.map((state) => (
    <option key={state.value} value={state.value}>{state.label}</option>
  ))}
</Select>
```

## Anti-patterns

- **Do not build a custom listbox for simple choices** — Hand-rolled listboxes rarely match native keyboard and screen-reader behavior. Use Select for flat option lists; consider CommandPalette for searchable command surfaces.

## Accessibility

- **Label association**: A visible label is connected with htmlFor/id; without one, aria-label is forwarded to the native select.
- **Platform keyboard and screen-reader support**: Built on the native select element, inheriting its full support matrix.

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **accessibleName**: Select has no accessible label — Add label="..." or pair an id with <Label htmlFor>, or add aria-label.
- **conflict**: Select with multiple cannot take a single string value — Pass value as string[] when multiple is set, or remove multiple.

## Composition

- Compose with **Button** — Pair Select with Button in filter toolbars; Button submits, Select filters.
- Related: Button, Input


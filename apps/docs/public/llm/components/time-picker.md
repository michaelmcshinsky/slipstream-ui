# TimePicker

Time field with an HH:MM contract: a native 24h input or a 12h hour/minute/AM-PM panel, plus minute steps and min/max bounds.

> Component ID: `time-picker`
> Import: `import { TimePicker } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/time-picker
> Registry: https://slipstreamui.com/registry/time-picker.json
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

Like DatePicker: the platform time control is already accessible and locale-aware for 24h. The 12h format uses a Popover panel of native selects because input[type=time] cannot render AM/PM portably; both formats emit the same HH:MM string so state never changes shape.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| value | `string` | — | no | "HH:MM" (24h), controlled. |
| defaultValue | `string` | — | no | "HH:MM", initial value. |
| onValueChange | `(value: string) => void` | — | no | Fired with the time string; '' when cleared. |
| clearable | `boolean` | `false` | no | Shows a clear button once a value exists. |
| clearLabel | `string` | `Clear time` | no | Accessible label for the clear button. |
| format | `'24h' | '12h'` | `'24h'` | no | Display contract. '24h' renders input[type=time]; '12h' renders a button trigger with an hour/minute/AM-PM panel. Both emit HH:MM. |
| minuteStep | `number` | `1` | no | Minute granularity: panel options and the native input step attribute. |
| min | `string` | — | no | Earliest selectable time, "HH:MM" inclusive. |
| max | `string` | — | no | Latest selectable time, "HH:MM" inclusive. |
| placeholder | `string` | `'Pick a time' (12h only)` | no | Text shown on the 12h trigger before a time is chosen. |

## Examples

### Time field

Controlled HH:MM value.

```tsx
<TimePicker aria-label="Starts at" value={start} onValueChange={setStart} clearable />
```

### 12-hour with minute steps

Button trigger + hour/minute/AM-PM panel; still emits HH:MM.

```tsx
<TimePicker aria-label="Doors open" format="12h" minuteStep={15} min="09:00" max="23:00" value={doors} onValueChange={setDoors} />
```

## Anti-patterns

- **Don't mix 12h display with 24h state** — State stays HH:MM; use format="12h" for AM/PM display — never store '9:30 PM' in value.

## Accessibility

- **Platform input**: 24h renders input[type=time]; 12h renders a labelled button trigger
- **12h panel**: Popover with three native selects (Hour, Minute, AM/PM) — platform keyboard and screen-reader behavior

## Composition

- Compose with **DatePicker** — Pair for date+time scheduling
  
  ```tsx
  <DatePicker aria-label="Date" /><TimePicker aria-label="Time" />
  ```
- Related: DatePicker, FormField, Input


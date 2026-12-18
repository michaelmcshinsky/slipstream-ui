# PhoneInput

Phone number input with a dial-code picker and an E.164 value contract: value/onValueChange are always '+14155552671'-style strings ('' when empty). National digits are stored raw; per-country formatting stays with the consumer.

> Component ID: `phone-input`
> Import: `import { PhoneInput } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/phone-input
> Registry: https://slipstreamui.com/registry/phone-input.json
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

Phone fields repeat dial-code pickers and ad-hoc formatting. PhoneInput fixes the value contract (E.164 out, digits in) without dragging in a phone-number library — national formatting rules vary too much for a dependency-free component.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| value | `string` | — | no | E.164 value ('+14155552671'); '' when empty. |
| defaultValue | `string` | — | no | Initial E.164 value when uncontrolled. |
| onValueChange | `(value: string) => void` | — | no | Called with the E.164 string or '' on every edit. |
| countries | `readonly PhoneCountry[]` | `DEFAULT_PHONE_COUNTRIES` | no | Countries offered in the dial-code picker. |
| defaultCountry | `string` | — | no | ISO code preselected when the value has no recognizable dial code. |
| countryLabel | `string` | `'Country code'` | no | Accessible label for the dial-code picker. |
| name | `string` | — | no | Renders a hidden input posting the E.164 value for native form submits. |

## Examples

### Controlled E.164

The contract is always E.164 — store and submit it directly.

```tsx
const [phone, setPhone] = useState('');
<PhoneInput value={phone} onValueChange={setPhone} />
// phone === '+14155552671'
```

### Native form submit

The hidden input posts the E.164 string with the form.

```tsx
<PhoneInput name="phone" defaultValue="+442071234567" />
```

## Anti-patterns

- **Don't expect national formatting** — The national part stores raw digits — display formatting is the consumer's choice at render time.
- **Don't rely on shared dial codes** — Countries sharing a dial code (+1 US/CA) resolve to the first match; pass defaultCountry or curate the countries list.

## Accessibility

- **Labels**: Dial picker is a labelled native Select; the number field takes aria-label or FormField wiring
- **Keyboard**: Native select + input — full keyboard support with no custom listbox
- **Autocomplete**: autoComplete=tel-national on the national part

## Composition

- Compose with **FormField** — Wrap for label/hint/error wiring; the field id lands on the national input
  
  ```tsx
  <FormField id="phone" label="Phone"><PhoneInput /></FormField>
  ```
- Compose with **Select** — Dial-code picker is a styled native Select
  
  ```tsx
  <Select options={countries.map(...)} />
  ```
- Related: Input, Select, FormField, InputGroup


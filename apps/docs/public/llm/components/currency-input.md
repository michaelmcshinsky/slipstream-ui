# CurrencyInput

Currency amount input with a minor-unit value contract: value/onValueChange are always integer minor units (1299 = $12.99). Display formats through Intl.NumberFormat on blur; name posts the minor-unit integer for native forms.

> Component ID: `currency-input`
> Import: `import { CurrencyInput } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/currency-input
> Registry: https://slipstreamui.com/registry/currency-input.json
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

Money inputs keep re-inventing float parsing and locale formatting. CurrencyInput fixes the contract — minor units out, formatted display in — using Intl so no formatting tables or dependencies are needed.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| value | `number | null` | — | no | Amount in minor units; null when empty. |
| defaultValue | `number | null` | — | no | Initial minor-unit amount when uncontrolled. |
| onValueChange | `(minorUnits: number | null) => void` | — | no | Called with minor units or null on every valid edit. |
| currency | `string` | `'USD'` | no | ISO 4217 currency code for display formatting. |
| locale | `string` | — | no | BCP 47 locale for display formatting. |
| decimals | `number` | — | no | Fraction-digit override; defaults to the currency's ISO minor unit. |
| name | `string` | — | no | Renders a hidden input posting the minor-unit integer for native form submits. |

## Examples

### Minor-unit contract

Store minor units — never floats — and format only for display.

```tsx
const [price, setPrice] = useState<number | null>(null);
<CurrencyInput value={price} onValueChange={setPrice} currency="EUR" locale="de-DE" />
// price === 1299 means €12.99
```

### Zero-decimal currency

JPY has no minor unit; decimals=0 keeps the contract honest.

```tsx
<CurrencyInput currency="JPY" decimals={0} />
```

## Anti-patterns

- **Don't store the formatted string** — value is minor units, not display text — '$12.99' never reaches onValueChange.
- **Don't pass floats as value** — The contract is integer minor units; 12.99 is not a valid value — pass 1299.

## Accessibility

- **Label**: Standard text input — label via aria-label or FormField
- **Input mode**: inputMode=decimal hints numeric keyboards
- **Formatting**: Display formats on blur via Intl.NumberFormat; raw digits while focused

## Composition

- Compose with **FormField** — Wrap for label/hint/error wiring
  
  ```tsx
  <FormField id="price" label="Price"><CurrencyInput /></FormField>
  ```
- Compose with **Input** — Renders a styled Input internally
  
  ```tsx
  <Input inputMode="decimal" />
  ```
- Related: Input, FormField, PhoneInput


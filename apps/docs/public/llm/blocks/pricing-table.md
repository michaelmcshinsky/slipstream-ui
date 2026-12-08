# Pricing table

Pricing tier cards with monthly/annual toggle, highlight badge and feature lists.

> Block ID: `pricing-table`
> Renders: `pricing-table` as `<PricingTable>`
> Category: marketing
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| tiers | list | yes | Tiers: [{name, price, period?, features[], cta, highlighted?}]. |
| billingLabel | text | no | Label for the billing toggle. |

## Content rules

- 3-4 tiers max; mark at most one tier highlighted.
- Every tier needs a CTA with a real destination.

## Responsive

Tiers stack vertically on small screens; toggle stays reachable.

## Accessibility

- **Toggle**: Billing toggle exposes pressed state and keyboard control.
- **Prices**: Price changes announce via aria-live or visible period text.

## Example

```tsx
<PricingTable tiers={tiers} billing="monthly" billingLabel="Monthly" linkComponent={Link} />
```

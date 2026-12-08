# Pricing

Plan comparison page: hero, tier table, feature-by-plan matrix, FAQ and a closing CTA.

> Recipe ID: `pricing`
> Goal: Let a visitor pick a plan and start a trial or talk to sales.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `hero` | block | yes | h1 states the pricing promise; level stays 1. |
| 3 | `pricing-table` | block | yes | — |
| 4 | `comparison-table` | block | no | Deep feature matrix when tiers need it. |
| 5 | `section-heading` | block | no | Optional h2 labeling the FAQ. |
| 6 | `accordion` | component | no | FAQ section; each question is a labelled disclosure. |
| 7 | `cta-section` | block | yes | Final conversion band ("questions? talk to sales"). |
| 8 | `site-footer` | block | yes | — |

## SEO

- Title: "Pricing" + brand; include "plans" or "cost" if natural.
- Description: Plan range + who it is for.
- Heading outline: h1 → h2 → h2 → h2

## Notes

- Prices must be real and current; billing toggle defaults to monthly.
- At most one highlighted tier.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.

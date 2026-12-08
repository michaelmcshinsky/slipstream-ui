# Landing page

Marketing landing page: hero with a single h1, trust signals, feature proof, social proof, pricing teaser, one CTA band and a capture footer.

> Recipe ID: `landing`
> Goal: Convert a first-time visitor into a signup or demo request.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `hero` | block | yes | The hero title is the page's only h1. |
| 3 | `logo-cloud` | block | no | Optional on early products; skip rather than fabricate logos. |
| 4 | `feature-grid` | block | yes | Pair with a section-heading block. |
| 5 | `stat-band` | block | no | Only with real numbers. |
| 6 | `section-heading` | block | no | Optional h2 introducing the feature grid. |
| 7 | `testimonial` | block | no | Repeat 1-3x or use a carousel; real quotes only. |
| 8 | `pricing-table` | block | no | Optional teaser; full pricing lives on /pricing. |
| 9 | `cta-section` | block | yes | — |
| 10 | `newsletter` | block | no | Optional capture alternative to the CTA. |
| 11 | `site-footer` | block | yes | — |

## SEO

- Title: Primary keyword + brand, under 60 chars.
- Description: Value proposition + CTA, 120-160 chars.
- Heading outline: h1 → h2 → h2 → h2 → h2 → h2

## Notes

- Exactly one h1 — the hero title.
- Every section after the hero opens at h2.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.

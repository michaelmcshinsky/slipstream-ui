# Lead form / contact

Single-goal conversion page: headline, one focused form with inline validation, trust copy and a quiet footer.

> Recipe ID: `lead-form`
> Goal: Collect one specific piece of information (demo request, contact, quote).

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `site-header` | block | yes | — |
| 2 | `hero` | block | yes | The hero title is the page's h1. |
| 3 | `form` | component | yes | Wrap fields in FormLayout/FormField; include form-error-summary. |
| 4 | `input` | component | no | Repeat per field; every input needs a label. |
| 5 | `button` | component | yes | Single submit with loading state. |
| 6 | `contact-strip` | component | no | Optional alternate contact paths. |
| 7 | `site-footer` | block | yes | — |

## SEO

- Title: The ask ("Request a demo", "Contact sales").
- Description: What happens after submitting and response time.
- Heading outline: h1 → h2

## Notes

- One form per page; do not split the goal across tabs.
- Errors surface in a focusable summary linked to fields.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.

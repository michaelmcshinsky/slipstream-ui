# Auth (sign in / sign up)

Single-purpose authentication page: brand, one form card, helper links and legal footer.

> Recipe ID: `auth`
> Goal: Let a user authenticate with minimal distraction.

## Sections

| # | Section | Kind | Required | Notes |
|---|---|---|---|---|
| 1 | `auth-layout` | block | yes | Owns the surface; centered or split variant. |
| 2 | `form` | component | yes | Fields inside FormLayout; label every input. |
| 3 | `input` | component | no | Email/password fields with autocomplete attributes. |
| 4 | `password-input` | component | no | For password fields. |
| 5 | `button` | component | yes | Submit with loading state. |
| 6 | `form-error-summary` | component | no | On failed submit, focusable role=alert summary. |
| 7 | `link` | component | no | Mode-switch and recovery links (forgot password, sign up). |

## SEO

- Title: "Sign in" or "Create account" + brand.
- Description: Short; auth pages are usually noindex — set robots accordingly.
- Heading outline: h1 → h2

## Notes

- One auth surface per page; no marketing nav or footer chrome.
- Autofocus the first field; errors announced via the summary.

Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.

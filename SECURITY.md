# Security Policy

## Supported versions

Security fixes are applied to the latest published minor of each package
(`@slipstream-ui/{core,ai,themes,cli,registry,mcp-server}`) on the default branch.
Older minors are not patched; upgrade to the latest release. After a major
release, the previous major receives security fixes for six months.

The full support window, deprecation policy and semver contract live in the
[versioning and support policy](https://slipstreamui.com/docs/versioning).

## Reporting a vulnerability

Please report security vulnerabilities privately via GitHub Security Advisories
(or email the maintainer through the profile linked on https://github.com/michaelmcshinsky).

Do **not** open a public issue for security reports.

Response targets:

| Step | Target |
| --- | --- |
| Acknowledgement | Within 72 hours |
| Initial assessment | Within 14 days |
| Critical fix released | Within 7 days of confirmation |
| High fix released | Within 30 days |
| Moderate / low | Next scheduled minor, or within 90 days |

Fixes for confirmed vulnerabilities are released as soon as practical.

## Open advisories

None as of 2026-11-28 (`pnpm check:audit` reports zero advisories).

- **GHSA-fc5q-39xc-vjpf (picomatch, high, reviewed 2026-11-17; no longer
  reproduces 2026-11-28).** Was reached only from the Tailwind build
  watcher/fast-glob, not shipped in runtime bundles. `pnpm check:audit`
  retains a dated allowlist entry as a safety net; remove it if the advisory
  stays absent on the next audit.

## Supply chain

- Packages publish from CI with **npm provenance** (SLSA v1 attestations); every
  release is verifiable on npm.
- Dependency updates are reviewed; known-failing majors (e.g. Prisma 7, Tailwind 4)
  are pinned with a documented rationale in `.github/dependabot.yml` until a
  dedicated migration lands.
- `pnpm check:audit` runs as part of the release gate; it fails on unallowlisted
  high/critical advisories and prints each allowlisted reason.

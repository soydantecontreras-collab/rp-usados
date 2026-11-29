## Why
Two moderate development-only advisories remain after the compatible maintenance pass: GHSA-3g3m-2fjr-6pw4 (glob) and GHSA-g3hv-75wg-m249 (minimatch). On 2026-11-29 the user expressly authorized controlled major updates exclusively in affected development/packaging dependencies, with rollback on regressions and local RC2 preparation only after all checks pass.

## What Changes
- Evaluate narrowly scoped Archiver utility -> glob 14.0.2 -> minimatch 11.0.1 selections.
- Preserve Archiver 7.0.1 and its factory API; no application or packaging implementation migration.
- Add regression checks for the dependency contracts and security fixes.
- Repeat all release tests, the same 40 integrated checks, six audits and comparisons against RC1 and the first maintenance pass.
- If all checks pass, prepare a local commit and annotated v1.0.0-rc2 candidate for user approval. No push or remote release.

## Capabilities
### New Capabilities
- `safe-packaging-majors`: scoped, verified major updates in build-only dependencies.
### Modified Capabilities
None in the application.

## Impact
Theme pnpm-workspace/lockfile; root test command; tooling regression tests and maintenance documentation. The previous 17 corrections are preserved. Runtime PHP/JS/CSS/templates/media, hosting, DNS, architecture, features and existing branch selection remain unchanged.

## Acceptance
No outstanding audit advisories in any of the three projects (full/dev/prod); contracts and all suites pass; output/screenshot/ZIP comparisons pass; local RC2 only, with source and artifact identity recorded. Revert this intervention to its preserved snapshot if regressions cannot be resolved within scope.

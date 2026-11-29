## Why
The 2026-11-29 audit found 19 advisories in the locked development and packaging dependencies of RC1. The user authorized compatible dependency corrections, backup, complete regression, visual comparison and local RC2 preparation only if all checks pass.

## What Changes
- Update vulnerable dependency selections and lockfiles within compatible major versions.
- Preserve application PHP/JS/CSS, templates, videos, functionality, architecture, hosting, DNS and existing branches.
- Record every original advisory, deployment reachability, correction or residual risk.
- Retain RC1 backup, repeat the existing suites and 40-check integrated flow, compare runtime artifacts and screenshots.
- Create no RC2 tag if any required check remains failed. No push or remote release.

## Capabilities
### New Capabilities
- `compatible-dependency-maintenance`: reproducible dependency maintenance preserving runtime behavior.
### Modified Capabilities
None: runtime product behavior remains unchanged.

## Impact
Dependency configuration/lockfiles in theme, plugin and tools; maintenance evidence in this change and docs/release. Build artifacts and ZIPs regenerated locally. No database schema or API changes.

## Acceptance
All original advisories accounted for; no forced incompatible major upgrade; backup verified; full suites and 40 integrated checks completed; visual/runtime comparison; remaining advisories and conditional RC2 status explicit.

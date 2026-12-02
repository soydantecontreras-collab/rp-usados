## Why

Seven advisory records were added to the audit database after RC2's recorded zero-result audits. Current controlled audits of unchanged RC2 and RC3 return the same advisories. Repository-level disclosures and fixed releases can predate database ingestion; the problem is not a new runtime dependency introduced by the five commercial fixes.

## What Changes

With owner authorization, evaluate only minimum fixed versions within existing majors: glob 14.0.2→14.0.6, minimatch 11.0.1→11.0.8, isomorphic-git 1.38.6→1.38.8, ws 8.21.0→8.23.0, fast-xml-parser 5.12.0→5.12.1. Retain scoped overrides and inspect the lockfile delta; required new transitives must be explained. No audit fix --force, major updates or application changes.

## Capabilities

### Modified Capabilities
- `reproducible-development-toolchain`: patched, auditable tools with the existing build/preview/package APIs and identical shipped RC3 payloads.

## Impact / Acceptance

Affected files: theme/tools pnpm-workspace.yaml and lockfiles; dedicated tool contracts/root test registration; supporting delivery docs. Functional PHP, CSS/JS, hero/media, security plugin, data schema and the five RC3 improvements stay frozen at 11f1425.

Done when the origin/risk of all seven advisories is documented, before/after graphs are compared, targeted contracts and the full regression/security/build/install path pass, all nine audits are reported, and ZIP bytes match the first RC3. Preserve original RC2/RC3 tags and artifacts. If a safe update fails compatibility, revert that scoped delta and report the residual risk instead. Local review only; no push or deployment.

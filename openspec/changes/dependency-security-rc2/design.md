## Context
RC1 main/tag is f9b9d9e3234bc6a325fb6f6c65fd29b48e21b206. A verified full Git bundle and both original ZIPs were created before edits. Original Desktop checkout remains untouched. Existing repository guidance permits the manual Spec workflow without installing a CLI.

## Goals / Non-Goals
Resolve compatible dependency advisories with minimum movement; retain application output and rerun all checks. No forced major upgrades, ignored advisories, application behavior changes, hosting or deployment.

## Decisions
- Pin theme/plugin Vite to the minimum corrected 6.4.x release and verify current audit results.
- Keep Playground 3.1.57 and its PHP/WP packages to avoid changing the test runtime. Override only vulnerable locked transitive versions to corrected versions within their current major, with scoped selectors and recorded justification.
- Preserve Archiver 7.0.1 initially. Its glob/minimatch chain has no published fixed release within the currently required majors. Archiver 8.0.0 changes from CommonJS factory to ESM, incompatible with tools/package-utils.mjs require('archiver') factory. Do not force that migration or hide alerts. Reassess with measured results; an unresolved audit prevents RC2 tagging.
- Explicit-entry ZIP generation uses append(Buffer) with a repository allowlist, not user-supplied glob patterns or AbortSignal traversal. These facts lower project-specific reachability but do not make the two advisories resolved.

## Architecture / Flow
Only dependency resolution/build tooling changes. Existing theme/plugin runtime stays byte-for-byte unchanged in source. Tests -> regenerated ZIPs -> clean installation -> runtime/visual comparison -> conditional local RC2.

## Risks / Trade-offs
Scoped dependency overrides require frozen-install and full integration verification. No exception or audit ignore is implicitly approved. If the compatible updates leave advisories, report them and do not claim a fully passing release.

## Rollout / Rollback
Local only. Restore bundle/RC1 ZIPs or the original dependency files to roll back. Never restore a test DB into a client installation. Preserve old evidence outside mutable preview directories.

## File ownership
Dependency configuration: theme/plugin package.json and pnpm-lock.yaml; tools/pnpm-workspace.yaml and pnpm-lock.yaml. Maintenance documentation: this change plus docs/release. Related unchanged callers: tools/package-utils.mjs, project-tasks.mjs, fixture-runtime and browser suites. Runtime PHP/CSS/JS, media, templates and schemas excluded from edits.

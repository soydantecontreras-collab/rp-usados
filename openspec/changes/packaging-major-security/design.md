## Context
The complete RC1 Git bundle, RC1 ZIPs, first intervention archive, builds and 39 screenshots remain preserved. An additional pre-intervention snapshot includes all eleven changed/new source/doc files. Work remains in the isolated clone; the original Desktop checkout is untouched.

## Decisions
- Scope the major override to archiver-utils@5.0.2>glob at 14.0.2, the first published fix for the cancellation advisory. Pin glob@14.0.2>minimatch at 11.0.1, the first fixed 11 release. No global major override and no audit fix --force.
- glob 14.0.2 itself declares minimatch ^11.0.0; the two major updates form an upstream-compatible pair rather than forcing minimatch 11 into glob 10 internals.
- Node 24 satisfies both packages' engine requirement (18 || 20 || >=22). Both provide CommonJS require exports. archiver-utils uses require('glob').sync(pattern, options), which remains exported. Archiver itself and tools/package-utils.mjs remain unchanged.
- Reviewed incompatibilities: glob CLI moved to another package; matching semantics for rooted ignore/Windows UNC and some Bash edge cases changed; internal Pattern/Matcher types changed. minimatch 11 removes regexp/AST/internal APIs and uses nonrecursive matchers. Project ZIP generation uses explicit append(Buffer) entries, not those APIs or arbitrary patterns. Additional contract tests cover the optional archiver-utils expansion surface, ordinary patterns, cancellation, and bounded preprocessing.
- Release criteria require source/build/pixel/ZIP equality in this workload, full audits, package reproducibility and installation. If the narrow override breaks contracts or changes behavior, restore the second-intervention snapshot and record residual risk rather than hide advisories.

## File ownership and traceability
Dependency resolution: theme/rp-usados/pnpm-workspace.yaml and pnpm-lock.yaml.
Tooling validation: tools/packaging-dependencies.test.mjs and root package.json test list.
Evidence/process: this change and docs/release/20261129_rc2.md.
Unchanged callers: tools/package-utils.mjs, theme/scripts/package-theme.mjs, tools/package-release.mjs.
Excluded: all runtime application files and infrastructure.

## Rollback
Restore the snapshotted first-intervention files, remove only this intervention's known new files, reinstall frozen dependencies and regenerate previous artifacts. Never alter RC1 history/tag or the original Desktop checkout. Candidate identity is local only until separate approval to push/publish.

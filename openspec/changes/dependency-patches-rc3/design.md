## Context and evidence

Baseline is clean 11f142531a76b720ef96fd7c6bac3f8e2d280059, branch rc3/seo-comercial. RC2 input declarations, overrides and lockfiles match RC3 byte-for-byte after LF normalization; root test scripts differ only. Node 24.18.0/pnpm 10.34.7 on Windows x64, registry.npmjs.org. Archived RC2 audits dated 29/11 show zero. Fresh audits of both unchanged versions show seven equal IDs, versions and paths. GitHub API published_at/database dates match npm audit created on 30/11–01/12; repository disclosures may be older. These timestamps do not mean the vulnerabilities were newly introduced or that no patch existed previously.

## Decisions

- Keep archiver-utils@5.0.2 scoped glob override, advance only glob patch to 14.0.6 and its minimatch pin to 11.0.8. No Archiver/GSAP/Vite/source changes. minimatch now requires Node 20 or >=22, still satisfied by the existing mandatory Node 24; new nonrecursive matcher and brace-expansion patch are required transitives.
- Advance the existing isomorphic-git and fast-xml-parser replacements to fixed 1.38.8/5.12.1; add only @php-wasm/node@3.1.57>ws 8.23.0 (minimum fixed version in major 8; parent previously pins 8.21.0). No Playground/Playwright/Express updates.
- Verify XML parser's added builder/naming/path dependencies, engines, scripts and caller API. isomorphic-git/ws dependency and Node requirements remain compatible. Preserve frozen installs after resolving the exact graph; reject unrelated version drift.
- Use real local compatibility checks: existing Archiver sync/mapping/cancellation; bounded ignore and literal escapes; Git init/commit/checkout in an owned sandbox; WebSocket echo/ping-pong on loopback; XML parse/build/validate. No exploit against user files or external services, and no untrusted repositories/imports.
- Run verify:rc, production/dev/full audits, forty vehicle controls and screenshot/build/package comparisons. Audit warnings remain fatal; no exceptions/ignores are introduced to obtain green output.

## Ownership / Scope

| File group | Layer | Purpose |
| --- | --- | --- |
| theme/tools pnpm-workspace.yaml + pnpm-lock.yaml | Development integration/configuration | Five minimum fixed tool versions and required dependency graph |
| tools/dependency-patch-contracts.test.mjs + root test script | Test tooling | Caller compatibility and security-regression contracts |
| openspec and release/readme/handoff docs | Documentation | Origin, risk, evidence, exact candidate identity |

No runtime files are editable for this change. The old RC3 tag remains an immutable review snapshot; identify the revision by a new commit/review tag without moving previous tags. Existing manual spec workflow is retained; no new tooling is installed to manage the process.

## Risks / rollback

Patch/minor labels alone do not prove compatibility. minimatch preprocessing and XML validator behavior intentionally change; tests must distinguish safety fixes from real output regressions. ws introduces bounded automatic pong buffering; normal traffic must still work. Additional XML/matcher dependencies need inspection. Runtime exposure is indirect through compromised build/preview tools, not execution within WordPress ZIPs; local-only/trusted-input use reduces but does not erase risk. Restore the four backed-up configuration/lock files and frozen reinstall if an incompatible change is found. Preserve all original artifacts and audit evidence.

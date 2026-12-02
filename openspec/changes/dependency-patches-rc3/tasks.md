# Controlled security review of RC3 tools

- [x] 1. Preserve original clean RC3, ZIPs and verified incremental bundle; compare RC2 declarations/locks, saved zero audits and current equal advisories; obtain official dates/ranges/patch metadata.
- [x] 2. Apply only minimum compatible versions in existing majors; inspect all lockfile drift, required transitives and engines; verify frozen install. Only six version changes; existing Node 24 remains supported.
- [x] 3. Add/run meaningful tool API/security contracts without runtime modifications. Seven packaging/patch contracts pass; the excessive minimatch expansion assertion now requires safe rejection instead of truncation.
- [x] 4. Repeat verify:rc, all nine audits, forty vehicle controls, screenshot/build comparisons and installation. Full verification exits zero, all nine audits are clean, vehicle 40/40 and ZIP installation 39/39 pass. Both ZIPs match original RC3 byte-for-byte; 37/39 captures are exact, two native-select text rendering differences reviewed with unchanged values/geometry.
- [x] 5. Document chronology, actual exposure, results and residual limits in docs/release/20261202_rc3-security.md; retain previous tags and backups. Local delivery must assert clean commit/tag/manifest, unchanged original checkout and installed ZIP hashes before approval; no push/deploy is authorized.

## Manual requirements verification

| Requirement | Code/evidence | Result |
| --- | --- | --- |
| Explain audit chronology | Unchanged RC2/RC3 lock hashes, saved Nov 29 audits, fresh equal audits, original repository and central advisory API dates | Feed incorporation differs from original disclosure; documented without claiming late discovery |
| Compatible minimal updates | Two scoped workspace override files and lockfiles; frozen setup; packaging-dependencies and dependency-patch-contracts tests | Existing majors retained, no force/ignore; six versions changed, contracts and full verify:rc pass |
| Preserve commercial candidate | Git runtime diff, compiled assets and package hashes against 11f1425; SEO 168, public 230, management 106, flow 40 | Five commercial improvements and application bytes preserved; two tiny screenshot differences reviewed |
| Report residual risk honestly | Nine after-audits; release record and delivery identity checks | All seven resolved; production, real phones and remote CI remain unvalidated |

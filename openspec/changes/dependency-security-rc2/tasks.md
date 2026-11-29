> Historical first-pass record; the blocked candidate was subsequently resolved by the user-authorized packaging-major-security change.

## 1. Baseline
- [x] Verify current commit and clean isolated/original checkout.
- [x] Create and verify pre-change full Git bundle and preserve both RC1 ZIPs, manifests, builds and screenshots.
- [x] Inspect all 19 original advisories and dependency/caller relationships.
## 2. Compatible correction
- [x] Apply minimum compatible updates without changing runtime source.
- [x] Run separate full and production-only dependency audits for all three projects.
- [x] Record resolved and outstanding advisories, reachability and incompatible paths avoided.
## 3. Verification
- [x] Frozen dependency setup, build, syntax/manifests and unit tests.
- [x] Security, management/service, cache, security HTTP, management HTTP and public frontend suites.
- [x] Repeat all 40 integrated vehicle controls on one isolated database.
- [x] Regenerate/reproduce ZIPs and run clean WordPress installation.
- [x] Compare RC1/updated runtime assets, screenshots and functional results.
- [x] Complete manual Spec consistency check and report.
## 4. Conditional candidate
- [ ] Only if every mandatory check passes: prepare local v1.0.0-rc2; no push or remote release.

Conditional candidate blocked: two moderate development/build advisories remain. No RC2 tag or remote publication.

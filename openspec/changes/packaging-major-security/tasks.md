## 1. Scope and baseline
- [x] Preserve prior backups and snapshot the first-intervention state.
- [x] Inspect dependency chain, exports, engines, callers and upstream incompatibilities.
## 2. Controlled implementation
- [x] Apply narrowly scoped corrected major pair and regenerate lockfile.
- [x] Run meaningful compatibility/cancellation/preprocessing regression checks.
- [x] Verify full, development-only and production-only audits across all projects.
## 3. Verification
- [x] Repeat frozen setup, build, syntax/manifests and unit tests.
- [x] Repeat security, service/management, cache, native security HTTP, management HTTP and public suites.
- [x] Repeat the same 40 integrated vehicle checks on one isolated DB.
- [x] Compare builds, runtime source, 39 screenshots and both ZIPs to baselines.
- [x] Regenerate reproducible ZIPs and verify clean WordPress installation.
## 4. Candidate
- [x] Complete manual Spec validation, risk/results report and source review.
- [x] Verify all gates and prepare the verified source/notes for local v1.0.0-rc2. Actual commit/tag and clean-source manifest are mandatory final checks in the external release record; no push or remote release.

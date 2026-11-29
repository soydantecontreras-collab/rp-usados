## ADDED Requirements
### Requirement: Scoped corrected dependency pair
The build environment SHALL resolve the affected Archiver utility through corrected glob/minimatch versions compatible with each other and Node 24.
#### Scenario: Frozen installation
- **WHEN** the three projects are installed from their lockfiles
- **THEN** the scoped versions SHALL resolve with no full/development/production audit advisories.

### Requirement: Preserve consumer contracts
The maintenance SHALL preserve the dependency APIs used by the packaging consumer and verify the two security fixes.
#### Scenario: Contract and regression tests
- **WHEN** package tests run
- **THEN** CommonJS/sync expansion, explicit packaging, cancellation and preprocessing bounds SHALL pass without changing application behavior.

### Requirement: Preserve runtime output
The release SHALL retain runtime sources, compiled builds, screenshots and installed ZIP content from the approved baseline.
#### Scenario: Full repeated verification
- **WHEN** all existing suites and the same 40 vehicle checks execute
- **THEN** functional checks SHALL pass and 39 baseline captures and generated artifacts SHALL be compared without altering the design.

### Requirement: Local candidate only
The candidate SHALL be prepared locally only after every mandatory check passes.
#### Scenario: Successful verification
- **WHEN** full verification succeeds
- **THEN** local v1.0.0-rc2 identity and artifact hashes SHALL be recorded with no push, remote release, deployment or infrastructure change.
#### Scenario: Regression
- **WHEN** the authorized dependency update introduces an unresolved regression
- **THEN** this intervention SHALL be reverted and residual risk documented instead of claiming RC2 readiness.

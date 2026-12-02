## ADDED Requirements

### Requirement: Explain audit chronology
The investigation SHALL distinguish database ingestion, repository disclosure and the audited dependency graph, using saved and fresh evidence.

#### Scenario: RC2 and RC3 under the same audit
- **WHEN** both unchanged graphs are audited with the same current client/registry
- **THEN** equal advisories and post-RC2 database dates establish the feed change, without claiming that every issue or fix was first public on that date.

### Requirement: Compatible minimal security updates
Corrections SHALL stay within existing majors, preserve supported Node 24 and existing callers, and include only required transitives.

#### Scenario: Candidate patched graph
- **WHEN** minimum corrected versions are resolved
- **THEN** inspect lock/dependency/API changes, run real contracts and frozen reinstall; revert an incompatible scoped update rather than forcing a major.

### Requirement: Preserve commercial candidate
The revised tools SHALL produce byte-identical RC3 WordPress ZIPs while preserving all five commercial fixes and visual assets.

#### Scenario: Full local validation
- **WHEN** patched tools build/package/install and run regression
- **THEN** functional/security/SEO/vehicle checks pass and actual package bytes match 11f1425's verified artifacts; prior tags and backups remain unchanged.

### Requirement: Report remaining risks honestly
Every complete/dev/prod audit SHALL be recorded and any unresolved notice shall remain visible with its actual scope and options.

#### Scenario: Final review
- **WHEN** reporting the revised candidate
- **THEN** identify exact local commit/ZIP hashes, resolved and residual notices, and production limitations without publishing or deploying.

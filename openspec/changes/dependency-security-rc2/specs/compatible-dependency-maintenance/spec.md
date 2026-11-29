## ADDED Requirements
### Requirement: Trace every advisory
The maintenance report SHALL classify all 19 original advisories by actual runtime reachability and resolution status.
#### Scenario: Development-only dependencies
- **WHEN** an affected package is excluded from installed WordPress artifacts
- **THEN** its development/build risk SHALL be stated without claiming direct production execution or silently dismissing its advisory.

### Requirement: Compatible updates only
The change SHALL preserve runtime behavior and avoid forced incompatible major dependency updates.
#### Scenario: No compatible packaging fix
- **WHEN** a dependency needs an incompatible major update to remove an advisory
- **THEN** the advisory SHALL remain visible and further scope SHALL require a user decision.

### Requirement: Complete reproducible verification
The change SHALL retain a pre-edit backup, execute all existing release suites, repeat the 40-check vehicle flow on one database and compare visual/runtime artifacts with RC1.
#### Scenario: Full local verification
- **WHEN** new artifacts are generated
- **THEN** build, security, management, cache, frontend, install, frozen setup, integrated flow and comparison evidence SHALL identify versions and outcomes.

### Requirement: Conditional local candidate
RC2 SHALL be prepared only if every required check passes and SHALL never be pushed or published under this authorization.
#### Scenario: Outstanding audit failure
- **WHEN** any mandatory dependency audit still fails
- **THEN** no RC2 tag or release approval SHALL be claimed.

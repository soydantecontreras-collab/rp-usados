# Requirements
## Isolated experiment
The lab SHALL run only on staging.rpusados.com, remain inside staging protection, and SHALL NOT alter production or original RC3 files.
Scenario: opening a lab path on any other hostname blocks animation and requests; original staging Home remains unchanged.
## Comparable variants
The lab SHALL provide original, scheduler-only original-video, 720p48 and 720p30 GOP1/2/4, plus combinations. Every page SHALL use one mobile source; desktop source and composition remain original.
Scenario: each profile records correct metadata and presents a corresponding first-frame poster. Scroll reverses, reaches last useful frame, exits into existing bridge/curve/content.
## Honest measurement
The lab SHALL record actual presentations separately from currentTime assignments, keep a single pending seek and latest target, and provide a local JSON export.
Scenario: fast scroll never accumulates stale seeks; metrics distinguish no callback support, unavailable memory data, cold browser cache and unknown CDN state. Desktop emulation SHALL NOT be labeled Android/iOS hardware results.

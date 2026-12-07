# Requirements
## Mobile-only rollout
The application SHALL select the tested 720p30 GOP1 media and RAF scheduler only for its existing mobile media query.
Scenario: coarse/portrait mobile uses 90 samples across the full original 3s trajectory; desktop uses original 144-sample controller and media.
## Safe release
The rollout SHALL be preceded by a current downloadable backup and retain original RC3 references/assets for code-only rollback.
Scenario: reverting PHP/manifest references and invalidating public cache restores the original hero without restoring DB or deleting recent stock.
## No collateral change
CSS, layout, backend, desktop media, access protections and noindex SHALL remain unchanged.
Scenario: asset hashes and scoped Git diff demonstrate no unrelated modifications; staging lab remains protected until safe retirement.

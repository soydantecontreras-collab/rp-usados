## Context

Manual specification workflow is already established by openspec/AGENTS.md; no CLI or dependencies are added. The theme has title-tag support, wp_head and existing vehicle data/contact helpers. WordPress rel_canonical emits only for singular queries; esc_url removes encoded line breaks. The plugin privately renders /gestion without the public header.

## Goals / Non-Goals

Implement the five approved corrections without new visual components, fields, settings, endpoints, SEO plugin, tracking or schema. Titles, sitemap, robots, sold/reserved indexing policy and all hero resources remain unchanged.

## Decisions

- Theme-level public presentation adapter inc/seo.php reads the queried context and existing vehicle meta only. Descriptions avoid free post_content/excerpts (could contain editorial prices); listing metadata never reads a vehicle price.
- Home/archive use approved institutional content and the existing local-institucional-960.jpg photo, not a stock unit chosen arbitrarily or a new hero asset. A vehicle uses its actual featured image; if absent on a legacy public item, explicitly fall back to the institutional photo without representing it as that vehicle's photo.
- OG uses website type, site_name, current title, description, clean URL, image with dimensions/type/alt and locale. No social-only prices, ratings, financing promises, hours, engine or VIN invented.
- Add explicit canonical only for non-singular Home/archive. WordPress retains singular vehicle/static-page canonicals; no filter rewriting unrelated pages. Query/tracking parameters do not enter OG/canonical URLs. Numbered archive URLs canonicalize to the archive because the existing query serves all stock without effective pagination.
- Use stable separator ' | ' in the already encoded WhatsApp text. Decode WordPress title entities into readable characters before stripping tags and encoding the URL. Do not weaken esc_url, double encode or strip protections.
- Remove only the unconfirmed hours span; existing map/meta layout and CSS are retained.

## Ownership / Relationships

| File | Layer / relationship | Task |
| --- | --- | --- |
| functions.php | Bootstrap -> public SEO adapter | 2 |
| inc/seo.php | Public metadata presentation -> WP query/title/canonical/media APIs and existing stock labels | 2 |
| inc/vehicle-data.php | Existing contact string -> frontend.php esc_url output | 3 |
| template-parts/home/location.php | Existing public text only | 3 |
| tests/seo, tools/seo-http-tests.mjs | Real WP/HTTP/HTML regression, excluded from packages | 4 |
| package.json scripts, tools/project-tasks.mjs | Integrate targeted test in the existing verify command; dependency fields unchanged | 4 |
| tools/gestion-http-qa.mjs | Retain the inherited public-source freeze with only four explicit approved PHP exceptions, also checking untracked files | 5 |

No persistence/role/backend changes. header.php, hero, CSS/JS, all images/videos, package dependencies and security plugin excluded after inspection. Tests cover installed/mounted real WP; existing full verification and paired RC2/RC3 captures check callers and visible scope.

## Risks / Rollback

Future third-party SEO plugins could duplicate metadata; none is installed, and such a configuration needs review. Platforms may cache/rewrite previews/snippets; localhost cannot certify remote rendering. Final origin comes from configured WordPress URLs; HTTPS/site URL must be validated on hosting. JPEG institution image is reused without editing. Rollback is the approved RC2 pair; no schema/data migration occurs. Backups and RC2 tag/assets are preserved.

## Validation

Targeted real HTTP tests: dynamic and static Home, archive with UTM/page parameters, available/reserved/sold/legacy missing-cover vehicles, draft/404/search/gestion/private REST, escaping malicious text, image fetches, list-price absence and WhatsApp decoded exact separators. Then project build/check/security/service/cache/HTTP/frontend/audit/package/install, forty vehicle controls and paired captures. Manual spec checklist and allowlist diff before local commit/tag/package.

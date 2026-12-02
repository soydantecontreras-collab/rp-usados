## Why

RC2 has no public descriptions/Open Graph and no explicit Home/archive canonical. A visible hours placeholder is unconfirmed, and WordPress URL escaping removes line separators from vehicle WhatsApp messages. The owner authorized only these five bounded corrections on 02/12/2026.

## What Changes

- Hours: from visible pending commercial text to omission of that unconfirmed line; no invented opening hours.
- Metadata: from absent descriptions/OG to one set derived from confirmed institutional facts or the current public vehicle, with existing institutional/vehicle images.
- Canonical: from missing Home/archive declarations to self references, preserving the native WordPress singular canonical without duplicates, including static Home.
- WhatsApp: from stripped newline separators to readable spaces and pipes, preserving destination, title and URL.

## Capabilities

### New Capabilities
- `public-commercial-metadata`: relevant escaped descriptions, OG and canonical output on authorized public routes.

### Modified Capabilities
- Existing hours line and vehicle enquiry text formatting only. No service, stock, permissions, media-processing, hero, design, architecture, dependencies or analytics changes.

## Impact

Runtime files: theme functions.php loader, new inc/seo.php, inc/vehicle-data.php message formatting, template-parts/home/location.php hours span. Tests/docs only otherwise. WordPress classic APIs remain authoritative. Source baseline ed899f0 contains RC2 a910959; independent branch rc3/seo-comercial. Original dirty documentation checkout is preserved.

Acceptance: unique nonempty descriptions/OG on Home/archive/published vehicles; correct image identity/URL/state; no list prices or secret/draft metadata; exactly one native-compatible canonical; readable WhatsApp href; only authorized visible hours change; passing targeted and existing regressions. RC3 remains local pending approval.

Verification finding: functional regressions pass; seven development-tool advisories were published after RC2 validation. Production dependency audit is clean. Dependencies remain outside the five authorized fixes; the non-green audit is documented, not ignored. RC3 is a local review candidate with this explicit exception, not an approved release.

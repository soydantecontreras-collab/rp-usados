## ADDED Requirements

### Requirement: Public descriptions and Open Graph
The theme SHALL emit one escaped relevant description and OG object on Home, vehicle archive and published individual vehicles using existing confirmed content/media, without adding prices to listings or new commercial claims.

#### Scenario: Home and archive
- **WHEN** either public route is requested, including tracking parameters
- **THEN** description and OG identify RP Usados in Ciudadela with approved institutional imagery and clean route URL.

#### Scenario: Vehicle and stock state
- **WHEN** a public available, reserved or sold vehicle is requested
- **THEN** its confirmed identity/year, state and featured image determine metadata; legacy missing photo uses an explicit institutional fallback without inventing data.

#### Scenario: Sensitive or unsupported request
- **WHEN** a draft, preview, private management, search, feed, unrelated page or 404 is requested
- **THEN** this adapter emits no public commercial metadata and does not weaken existing access/noindex controls.

#### Scenario: Untrusted content
- **WHEN** a field or title contains quotes, markup or special characters
- **THEN** output is safe, does not create tags/attributes and does not expose free content or editorial list prices.

### Requirement: Single native-compatible canonical
Home/archive SHALL have a single clean self canonical, with WordPress retaining canonical ownership on singular requests.

#### Scenario: Normal and static Home
- **WHEN** Home is a posts front page or a published static front page
- **THEN** exactly one canonical points to Home, without duplicating WordPress output.

#### Scenario: Archive and vehicle
- **WHEN** archive or a vehicle is requested with tracking parameters
- **THEN** exactly one clean canonical and matching OG URL identify that resource; a vehicle keeps the native WP canonical.

## MODIFIED Requirements

### Requirement: Confirmed hours only
The public location block SHALL omit unconfirmed hours without changing approved map/actions/layout styles or inventing a timetable.

#### Scenario: Hours remain unknown
- **WHEN** Home renders
- **THEN** no visible pending hours marker or replacement schedule is published; existing address/map/actions remain.

### Requirement: Readable contextual enquiry
Vehicle WhatsApp links SHALL preserve recipient, full title and URL with readable separators after native URL escaping.

#### Scenario: Rendered contact link
- **WHEN** a visitor opens a vehicle enquiry href
- **THEN** its decoded text separates greeting, title and URL with ' | ', with no double encoding or unsafe URL bypass.

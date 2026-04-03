# Content Schema Contract

## Purpose

Defines the internal content contract for mocked data used by the static podcast site. This is not a public API; it is the build-time agreement between content modules, route rendering, and tests.

## Episode Contract

Each episode record must provide:

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `slug` | string | Yes | Unique across all episodes |
| `episodeNumber` | number | Yes | Positive integer, unique across all episodes |
| `title` | string | Yes | Non-empty, unique across all episodes |
| `publishDate` | string | Yes | Valid display date value |
| `duration` | string | Yes | Non-empty runtime label |
| `summary` | string | Yes | Non-empty descriptive copy |
| `coverImage` | string | Yes | Points to local static asset or approved placeholder |
| `isFeatured` | boolean | Yes | Exactly one record must be `true` |

## FAQ Contract

Each FAQ item must provide:

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `id` | string | Yes | Unique across FAQ items |
| `question` | string | Yes | Non-empty |
| `answer` | string | Yes | Non-empty |
| `order` | number | Yes | Positive integer, unique across FAQ items |

Minimum collection rule: at least 5 FAQ items must exist.

## About Content Contract

The About content module must provide:

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `headline` | string | Yes | Non-empty |
| `mission` | string | Yes | Non-empty |
| `audience` | string | Yes | Non-empty |
| `hostBio` | string | Yes | Non-empty |
| `supportingSections` | array | No | If present, each section includes `heading` and `body` |

## Collection Invariants

- Exactly 20 episodes must be present.
- Exactly 1 episode must be featured.
- Every primary page must be able to render fully from local content modules.
- The site must not depend on any remote podcast feed for required content.
- Mocked content disclosure must be present where needed to avoid implying a live feed.
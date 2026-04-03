# Data Model: Modern Podcast Website

## Episode

**Purpose**: Represents one mocked podcast entry displayed in the catalog and optionally featured on the landing page.

**Fields**:
- `slug`: Stable string identifier for linking and testing.
- `episodeNumber`: Positive integer used for ordering and display.
- `title`: Unique episode title.
- `publishDate`: Human-readable or ISO-compatible publication date.
- `duration`: Display-friendly runtime string.
- `summary`: Short descriptive copy for listings and featured display.
- `coverImage`: Static asset reference for artwork.
- `isFeatured`: Boolean indicating whether the episode is the single homepage feature.

**Validation Rules**:
- Exactly 20 episode records must exist.
- Exactly one episode must have `isFeatured = true`.
- `slug`, `episodeNumber`, and `title` must all be unique.
- `summary` must be present for every episode.
- `coverImage` must resolve to a local static asset path or an approved placeholder.

**Relationships**:
- One `Episode` may be selected as the `Featured Episode` presentation on the landing page.

## Featured Episode View

**Purpose**: Derived presentation model for the episode highlighted on the homepage.

**Fields**:
- `episode`: Reference to the selected `Episode`.
- `highlightLabel`: Short UI label such as "Featured Episode".
- `primaryAction`: Label and destination for the homepage call to action.

**Validation Rules**:
- Must resolve to one of the 20 episode records.
- If no episode is explicitly flagged, the fallback selection must use a deterministic default from the embedded catalog.

**Relationships**:
- Wraps exactly one `Episode`.

## FAQ Item

**Purpose**: Represents one structured question-and-answer pair on the FAQ page.

**Fields**:
- `id`: Stable string identifier.
- `question`: FAQ prompt text.
- `answer`: FAQ response text.
- `order`: Positive integer for display ordering.

**Validation Rules**:
- At least 5 FAQ items must exist.
- `id` and `order` must be unique.
- `question` and `answer` must both be non-empty.

**Relationships**:
- FAQ items are displayed as an ordered collection on the FAQ page.

## About Content

**Purpose**: Represents the editorial content shown on the About page.

**Fields**:
- `headline`: Main heading for the page.
- `mission`: Short explanation of the podcast's purpose.
- `audience`: Description of who the podcast is for.
- `hostBio`: Summary of the host or creator background.
- `supportingSections`: Optional collection of short subsections for tone, format, or production notes.

**Validation Rules**:
- `headline`, `mission`, `audience`, and `hostBio` are required.
- Supporting sections, if present, must each include a heading and body copy.

**Relationships**:
- Used only by the About page.

## Site Page

**Purpose**: Represents a top-level navigable destination in the site.

**Fields**:
- `path`: Route path.
- `title`: Page title for metadata and navigation.
- `navLabel`: Label shown in shared navigation.
- `description`: Short summary used for metadata or page hero copy.

**Validation Rules**:
- The set of primary pages must include `/`, `/episodes`, `/about`, and `/faq`.
- Every primary page must be represented in navigation.

**Relationships**:
- Landing page consumes `Featured Episode View`.
- Episodes page consumes the collection of `Episode`.
- FAQ page consumes the collection of `FAQ Item`.
- About page consumes `About Content`.

## State Transitions

This feature does not rely on runtime persistence or multi-step business workflows. State changes are limited to build-time content selection:

- Episode collection loaded from embedded content files.
- Featured episode resolved from the collection.
- FAQ and About content rendered as static page content.
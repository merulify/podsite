# Research: Modern Podcast Website

## Rendering and Export Strategy

**Decision**: Use Next.js App Router with `output: 'export'` and prerender all routes as a static export.

**Rationale**: The site has a small fixed route set, no database, and embedded mocked content. Static export satisfies the constitution's static-first requirement, produces HTML per route for strong initial load performance, and keeps deployment compatible with generic static hosts.

**Alternatives considered**:
- Traditional server-rendered Next.js application: rejected because the feature does not need runtime rendering and it would introduce unnecessary hosting complexity.
- Client-only SPA: rejected because it would ship more client JavaScript and weaken the default SEO and first-load benefits of prerendered pages.

## Content Source Strategy

**Decision**: Store episode, About, and FAQ content in local typed source files within the repository.

**Rationale**: The feature explicitly uses mocked data and excludes real feed integration. Local content files make the data easy to version, test, validate, and render at build time without any network dependencies.

**Alternatives considered**:
- External podcast feed or CMS: rejected because it violates the current scope and adds runtime or editorial infrastructure that is not needed for mocked launch content.
- Hardcoding content directly inside page components: rejected because it mixes presentation with content and makes reuse, validation, and future updates harder.

## Testing Strategy

**Decision**: Use Playwright for route-level end-to-end verification and Vitest for lightweight content helper validation.

**Rationale**: The main risks are broken navigation, missing content, responsive regressions, and incorrect content invariants such as the episode count or featured fallback behavior. End-to-end tests cover the core user journeys, while small unit tests protect content logic without overbuilding the test suite.

**Alternatives considered**:
- Playwright only: rejected because simple content utility rules are cheaper and faster to validate in unit tests.
- Heavy component snapshot testing: rejected because a design-led static site would produce noisy snapshots with limited business value.

## Asset and Media Strategy

**Decision**: Favor static assets from `public/` and avoid default runtime image optimization features that are incompatible with pure static export.

**Rationale**: Static export does not support the default Next.js image optimization pipeline without extra loader configuration. Using standard static assets keeps the build predictable and hosting-agnostic.

**Alternatives considered**:
- Default `next/image` optimization: rejected because it depends on server-side behavior not available in pure static export.
- Third-party image CDN loader from day one: rejected because it adds operational setup that is unnecessary for mocked launch content.

## Project Structure Strategy

**Decision**: Use a single root-level Next.js app with route files in `app/`, shared UI in `components/`, content modules in `content/`, and minimal helpers in `lib/`.

**Rationale**: This structure stays simple for a fresh repository, matches Next.js conventions, and preserves a clean separation between routing, content, and presentation without introducing feature packages or monorepo complexity.

**Alternatives considered**:
- `src/` root with deeper layering: rejected because the project is small and does not need another level of nesting.
- Per-route deep feature folders from the outset: rejected because the site has only four routes and limited logic, so additional structure would be premature.
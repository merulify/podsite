# Implementation Plan: Modern Podcast Website

**Branch**: `001-podcast-site` | **Date**: 2026-04-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-podcast-site/spec.md`

## Summary

Build a visually distinctive podcast marketing site in Next.js using the App Router and full static export. The implementation will ship four responsive routes, embed a mocked content set of 20 episodes plus About and FAQ content directly in the repository, and keep the architecture compatible with static hosting by avoiding any database or runtime server features.

## Technical Context

**Language/Version**: TypeScript 5.x  
**Primary Dependencies**: Next.js 16 App Router, React 19, next/font, Playwright, Vitest  
**Storage**: N/A for persistent storage; mocked podcast, About, and FAQ content is embedded in local source files  
**Testing**: Playwright for end-to-end route checks and responsive smoke tests; Vitest for content validation helpers  
**Target Platform**: Static hosting/CDN serving modern desktop and mobile browsers  
**Project Type**: Static web application  
**Performance Goals**: Static prerendered pages, first meaningful content visible on standard mobile connections in under 2.5 seconds, smooth page interactions at 60 fps for lightweight UI effects  
**Constraints**: Must build with `output: 'export'`, no database, no server runtime, no request-dependent features, minimal client-side JavaScript, accessible keyboard navigation, responsive layouts for mobile-first usage  
**Scale/Scope**: 4 public routes, 20 mocked episodes, 5+ FAQ entries, single-site marketing experience with one featured episode

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Pass: Static-first delivery is preserved through Next.js static export with embedded content and no backend dependencies.
- Pass: Clear content and navigation are directly reflected in the four-page route structure and shared global navigation.
- Pass: Accessibility by default is planned through semantic page structure, keyboard-reachable navigation, readable contrast, and route-level verification.
- Pass: Fast, lightweight pages are supported by prerendered HTML, embedded content, and restraint around client components and third-party assets.
- Pass: Maintainable structure is preserved with a single app, colocated route files, shared components, and simple content modules.
- Post-design re-check: Pass. The generated data model, route contracts, and quickstart remain compatible with static hosting and do not introduce server-only complexity.

## Project Structure

### Documentation (this feature)

```text
specs/001-podcast-site/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
app/
├── about/
│   └── page.tsx
├── episodes/
│   └── page.tsx
├── faq/
│   └── page.tsx
├── globals.css
├── layout.tsx
├── page.tsx
├── robots.ts
└── sitemap.ts

components/
├── episode-card.tsx
├── featured-episode.tsx
├── page-hero.tsx
├── site-footer.tsx
└── site-header.tsx

content/
├── about.ts
├── episodes.ts
└── faq.ts

lib/
├── content-types.ts
└── content-utils.ts

public/
└── images/

tests/
├── e2e/
└── unit/
```

**Structure Decision**: Use a single Next.js application at the repository root. Keep routing in `app/`, share reusable presentational elements in `components/`, isolate mocked content in `content/`, and limit `lib/` to typed content helpers and validation logic so the site remains easy to export statically and easy to understand.

## Complexity Tracking

No constitution violations or justified complexity exceptions are required for this feature.

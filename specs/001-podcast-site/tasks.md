# Tasks: Modern Podcast Website

**Input**: Design documents from `/specs/001-podcast-site/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No dedicated test-authoring tasks are included because the feature spec did not explicitly request TDD or test-first delivery. Validation is still covered through quickstart and acceptance checkpoints.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the root Next.js project and core static-export configuration.

- [x] T001 Initialize the root Next.js application dependencies and scripts in package.json
- [x] T002 [P] Configure TypeScript compiler settings for the app in tsconfig.json
- [x] T003 [P] Configure static export and Next.js build behavior in next.config.ts
- [x] T004 [P] Create starter artwork and image placeholders in public/images/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the shared content model, layout shell, and design system that all stories depend on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T005 Create typed content models for episodes, FAQ entries, and About content in lib/content-types.ts
- [x] T006 Create content validation and featured-episode fallback helpers in lib/content-utils.ts
- [x] T007 [P] Author the 20-episode mocked catalog in content/episodes.ts
- [x] T008 [P] Author the About page source content in content/about.ts
- [x] T009 [P] Author the FAQ source content with at least five entries in content/faq.ts
- [x] T010 Create the shared root layout, base metadata, and navigation shell in app/layout.tsx
- [x] T011 [P] Build the shared site header navigation component in components/site-header.tsx
- [x] T012 [P] Build the shared site footer component in components/site-footer.tsx
- [x] T013 [P] Build the reusable page hero section component in components/page-hero.tsx
- [x] T014 Create the responsive global visual system and design tokens in app/globals.css

**Checkpoint**: Foundation ready. All user stories can now be implemented independently.

---

## Phase 3: User Story 1 - Discover the Featured Episode (Priority: P1) 🎯 MVP

**Goal**: Deliver a standout landing page that introduces the show and highlights one featured episode.

**Independent Test**: Open the homepage and verify that it shows the podcast identity, exactly one featured episode with title, number, duration, and summary, plus a clear path to the full episodes page.

### Implementation for User Story 1

- [x] T015 [P] [US1] Create the featured-episode presentation component in components/featured-episode.tsx
- [x] T016 [US1] Implement the landing page route with podcast branding and featured episode CTA in app/page.tsx
- [x] T017 [US1] Add homepage-specific featured fallback handling and mocked-content disclosure in app/page.tsx

**Checkpoint**: User Story 1 is fully functional and can be validated as the MVP on its own.

---

## Phase 4: User Story 2 - Browse the Episode Library (Priority: P2)

**Goal**: Deliver a dedicated episodes page that presents all 20 mocked episodes in a clean, scannable format.

**Independent Test**: Open the episodes page and verify that all 20 mocked episodes render with title, episode number, publication date, duration, and summary, and that the page remains readable on mobile and desktop widths.

### Implementation for User Story 2

- [x] T018 [P] [US2] Create the reusable episode card component in components/episode-card.tsx
- [x] T019 [US2] Implement the full episode library route using the mocked catalog in app/episodes/page.tsx
- [x] T020 [US2] Refine episode-list responsive behavior and long-summary handling in app/globals.css

**Checkpoint**: User Story 2 is fully functional and independently testable alongside the MVP.

---

## Phase 5: User Story 3 - Learn About the Podcast (Priority: P3)

**Goal**: Deliver clear About and FAQ pages that build trust and answer common listener questions.

**Independent Test**: Open the About and FAQ pages directly and verify that the About page explains the show purpose, audience, and host context, while the FAQ page renders at least five clear question-and-answer items.

### Implementation for User Story 3

- [x] T021 [P] [US3] Implement the About page route using embedded show content in app/about/page.tsx
- [x] T022 [P] [US3] Implement the FAQ page route using embedded question-and-answer content in app/faq/page.tsx
- [x] T023 [US3] Align informational page metadata and in-page navigation cues in app/about/page.tsx and app/faq/page.tsx

**Checkpoint**: User Story 3 is fully functional and independently testable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Complete shared delivery work that improves the full site across stories.

- [x] T024 [P] Add the static sitemap metadata route in app/sitemap.ts
- [x] T025 [P] Add the static robots metadata route in app/robots.ts
- [x] T026 Update local setup and deployment notes for the finished app in README.md
- [x] T027 Run the quickstart validation pass and record any implementation notes in specs/001-podcast-site/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies. Start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion and blocks all user story work.
- **User Stories (Phases 3-5)**: Depend on Foundational completion. They are technically independent after Phase 2, though recommended delivery follows priority order.
- **Polish (Phase 6)**: Depends on the completion of the user stories being shipped.

### User Story Dependencies

- **User Story 1 (P1)**: Depends only on Phase 2 and should be delivered first as the MVP.
- **User Story 2 (P2)**: Depends only on Phase 2 and can proceed in parallel with US1 if staffing allows, though it is recommended after US1 for incremental delivery.
- **User Story 3 (P3)**: Depends only on Phase 2 and can proceed in parallel with US1 or US2 if staffing allows.

### Within Each User Story

- Shared content and layout prerequisites must exist before route implementation.
- Reusable components should be created before the page that consumes them.
- Route implementation should be complete before metadata and edge-case refinements are finalized.
- Each story should be validated against its independent test before moving on.

### Parallel Opportunities

- T002, T003, and T004 can run in parallel after T001.
- T007, T008, and T009 can run in parallel after T005 and T006 are defined.
- T011, T012, T013, and T014 can run in parallel after T010 establishes the root layout contract.
- T018 and T021-T022 are independent story tasks once Phase 2 is complete.
- T024 and T025 can run in parallel during the polish phase.

---

## Parallel Example: User Story 1

```text
User Story 1 has limited safe parallelism after Phase 2.
Start with: T015 [US1] Create the featured-episode presentation component in components/featured-episode.tsx
Then continue with: T016 [US1] Implement the landing page route with podcast branding and featured episode CTA in app/page.tsx
```

## Parallel Example: User Story 2

```text
Task: T018 [US2] Create the reusable episode card component in components/episode-card.tsx
Task: T020 [US2] Refine episode-list responsive behavior and long-summary handling in app/globals.css
```

## Parallel Example: User Story 3

```text
Task: T021 [US3] Implement the About page route using embedded show content in app/about/page.tsx
Task: T022 [US3] Implement the FAQ page route using embedded question-and-answer content in app/faq/page.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate the landing page against the User Story 1 checkpoint before expanding scope.

### Incremental Delivery

1. Finish Setup and Foundational work once.
2. Deliver User Story 1 as the MVP.
3. Add User Story 2 for the full episode library.
4. Add User Story 3 for supporting About and FAQ content.
5. Finish with static metadata and documentation polish.

### Parallel Team Strategy

1. Complete Setup and Foundational tasks together.
2. Split story work after Phase 2:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Rejoin for the polish phase and quickstart validation.

---

## Notes

- All tasks follow the required checklist format with sequential IDs and exact file paths.
- No dedicated automated test-writing tasks were added because the feature spec did not explicitly request them.
- The recommended MVP scope is User Story 1 only.
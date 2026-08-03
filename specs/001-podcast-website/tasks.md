# Tasks: Modern Podcast Website

**Input**: Design documents from `/specs/001-podcast-website/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested in the feature specification — no automated test tasks included. Validate via `quickstart.md` manual checks and successful static export.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- Single Next.js App Router project at repository root (`app/`, `components/`, `data/`, `lib/`, `public/`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Next.js static-export project with TypeScript and Tailwind

- [x] T001 Scaffold Next.js App Router TypeScript project at repository root (`package.json`, `tsconfig.json`, `app/`, `next.config.ts`) using create-next-app or equivalent, without unnecessary sample pages beyond the default shell
- [x] T002 Configure static site export in `next.config.ts` (`output: 'export'`, and `images.unoptimized: true` if using `next/image`)
- [x] T003 [P] Install and configure Tailwind CSS with entry styles in `app/globals.css` and theme tokens for a distinctive podcast aesthetic
- [x] T004 [P] Create source directories `components/`, `data/`, `lib/`, `public/images/`, and `public/audio/` per plan.md structure
- [x] T005 [P] Add npm scripts in `package.json` for `dev`, `build`, and document static preview of `out/` (align with quickstart.md)

**Checkpoint**: `npm run dev` starts; project is empty shell ready for foundation content

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Embedded mock data, helpers, global chrome, and shared styling that ALL user stories require

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Define TypeScript types for Show, Host, Episode, and FAQItem in `lib/types.ts` matching `data-model.md`
- [x] T007 [P] Create show brand and host mock content in `data/show.ts` (name, tagline, description, at least one host)
- [x] T008 [P] Create exactly 20 mock episodes in `data/episodes.ts` with unique `id`, `slug`, `number`, titles, summaries, descriptions, `publishedAt`, `duration`, optional `coverSrc`/`audioSrc`, and exactly one `featured: true`
- [x] T009 Implement episode helpers in `lib/episodes.ts`: `getAllEpisodes`, `getFeaturedEpisode` (with latest fallback), `getEpisodeBySlug`, `getStaticEpisodeSlugs`
- [x] T010 Build site Header with primary nav links to `/`, `/episodes`, `/about`, `/faq` in `components/Header.tsx` using show name from `data/show.ts`
- [x] T011 [P] Build site Footer in `components/Footer.tsx`
- [x] T012 Wire global layout in `app/layout.tsx` (import `app/globals.css`, render Header/Footer, set document metadata from show name, semantic HTML structure)
- [x] T013 Implement shared not-found UI in `app/not-found.tsx` with link back to home and/or `/episodes`

**Checkpoint**: Layout renders on a placeholder home route; mock data importable; foundation ready for story pages

---

## Phase 3: User Story 1 - Discover the show and featured episode (Priority: P1) 🎯 MVP

**Goal**: Polished landing page with brand identity and exactly one featured episode that links to episode detail

**Independent Test**: Open `/`; see name/tagline and one featured episode; open featured CTA to episode detail with title and description

### Implementation for User Story 1

- [x] T014 [P] [US1] Build `components/FeaturedEpisode.tsx` showing featured episode title, summary, metadata cue, and link to `/episodes/{slug}`
- [x] T015 [US1] Implement landing page in `app/page.tsx` with hero brand (from `data/show.ts`), featured section via `getFeaturedEpisode()`, link to full catalog `/episodes`, and modern distinctive styling
- [x] T016 [US1] Implement basic episode detail page in `app/episodes/[slug]/page.tsx` with `generateStaticParams` from `getStaticEpisodeSlugs()`, render title, number, date, duration, full description; call `notFound()` for unknown slugs
- [x] T017 [US1] Ensure responsive mobile layout for landing and episode detail (no main-content horizontal scroll at ~375px) in `app/page.tsx`, `app/episodes/[slug]/page.tsx`, and related components

**Checkpoint**: MVP — visitor can discover the show, see one featured episode, and open its detail page

---

## Phase 4: User Story 2 - Browse and open any of 20 episodes (Priority: P1)

**Goal**: Full catalog of 20 episodes plus rich detail pages with playable mock audio when available

**Independent Test**: Open `/episodes`; count 20 entries; open several details; play/pause audio when present; navigate back via site chrome

### Implementation for User Story 2

- [x] T018 [P] [US2] Build `components/EpisodeCard.tsx` with title plus at least one of number/date/duration and link to `/episodes/{slug}`
- [x] T019 [P] [US2] Build `components/EpisodeList.tsx` rendering all episodes from `getAllEpisodes()`
- [x] T020 [US2] Implement episode catalog page in `app/episodes/page.tsx` listing all 20 episodes with clear page heading
- [x] T021 [P] [US2] Build `components/AudioPlayer.tsx` wrapping native `<audio controls>`; render only when `audioSrc` is set; do not break page if audio fails
- [x] T022 [US2] Enrich `app/episodes/[slug]/page.tsx` with `AudioPlayer`, optional cover art (with alt text), and polished show-notes layout
- [x] T023 [US2] Add optional short mock audio file(s) under `public/audio/` and wire at least one episode `audioSrc` in `data/episodes.ts` (remaining episodes may omit audio gracefully)
- [x] T024 [US2] Verify static paths: confirm `generateStaticParams` covers all 20 slugs and catalog links match `data/episodes.ts` slugs

**Checkpoint**: All 20 episodes discoverable and openable; audio works when provided

---

## Phase 5: User Story 3 - Learn about the show (Priority: P2)

**Goal**: About page with podcast premise and host profile(s)

**Independent Test**: Navigate to `/about`; read show story and at least one host name + bio; return via nav

### Implementation for User Story 3

- [x] T025 [P] [US3] Build `components/HostCard.tsx` for host name, bio, and optional image with alt text
- [x] T026 [US3] Implement About page in `app/about/page.tsx` using `data/show.ts` description and hosts list
- [x] T027 [US3] Apply responsive About layout and consistent visual theme with landing (spacing, typography) in `app/about/page.tsx`

**Checkpoint**: About is complete and reachable from primary nav

---

## Phase 6: User Story 4 - Resolve common questions (Priority: P3)

**Goal**: FAQ page with scannable mock Q&A pairs

**Independent Test**: Open `/faq`; see multiple distinct questions with answers; scan by clear headings or disclosures

### Implementation for User Story 4

- [x] T028 [P] [US4] Create mock FAQ items (minimum 4) in `data/faq.ts`
- [x] T029 [P] [US4] Build `components/FaqList.tsx` with scannable questions (headings or expandable items) and answers
- [x] T030 [US4] Implement FAQ page in `app/faq/page.tsx` composing `FaqList` and page heading
- [x] T031 [US4] Apply responsive FAQ layout consistent with site theme in `app/faq/page.tsx` and `components/FaqList.tsx`

**Checkpoint**: All four primary destinations (Home, Episodes, About, FAQ) work end-to-end

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Static export proof, accessibility polish, long-content edge cases, quickstart validation

- [x] T032 Run production static export (`npm run build`) and confirm `out/` contains HTML for `/`, `/episodes`, each `/episodes/{slug}`, `/about`, and `/faq`
- [x] T033 [P] Add or refine placeholder cover/host images under `public/images/` with meaningful `alt` text references in `data/episodes.ts` and `data/show.ts` where images are used
- [x] T034 [P] Harden responsive nav/header for small viewports in `components/Header.tsx` (usable mobile menu or wrapping links; keyboard reachable)
- [x] T035 Verify long titles/descriptions do not overflow or obscure nav (adjust styles in `components/EpisodeCard.tsx`, `components/FeaturedEpisode.tsx`, episode detail page as needed)
- [x] T036 Keyboard/accessibility pass: focus styles, semantic landmarks, native audio controls operable without mouse across primary pages
- [x] T037 Execute full manual validation from `specs/001-podcast-website/quickstart.md` and fix any gaps
- [x] T038 [P] Add root `README.md` with setup, dev, build, and static preview commands matching quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — **BLOCKS all user stories**
- **User Story 1 (Phase 3)**: Depends on Foundational — MVP
- **User Story 2 (Phase 4)**: Depends on Foundational; builds on US1 episode detail route (extends `app/episodes/[slug]/page.tsx`)
- **User Story 3 (Phase 5)**: Depends on Foundational only (uses `data/show.ts`); can run parallel with US2/US4 after foundation
- **User Story 4 (Phase 6)**: Depends on Foundational only; can run parallel with US2/US3 after foundation
- **Polish (Phase 7)**: Depends on all desired user stories complete

### User Story Dependencies

| Story | Priority | Depends on | Independently testable? |
|-------|----------|------------|-------------------------|
| US1 Discover + featured | P1 | Phase 2 | Yes — landing + featured + basic detail |
| US2 Catalog + audio | P1 | Phase 2 (+ US1 detail route ideally) | Yes — `/episodes` + detail + audio |
| US3 About | P2 | Phase 2 | Yes — `/about` alone |
| US4 FAQ | P3 | Phase 2 | Yes — `/faq` alone |

### Within Each User Story

- Components before pages that compose them
- Data modules before UI that consumes them
- Core UX before responsive polish within the story
- Story complete before treating the next priority as done (unless parallel staffing)

### Parallel Opportunities

- Phase 1: T003, T004, T005 after T001 (T002 may pair with T001)
- Phase 2: T007 ∥ T008; T010 ∥ T011 after types/data exist
- After Phase 2: US3 and US4 can proceed in parallel with US2 if US1 is done or if about/faq only need layout
- Within US2: T018 ∥ T019 ∥ T021; within US4: T028 ∥ T029
- Polish: T033 ∥ T034; T038 anytime after build works

---

## Parallel Example: User Story 2

```bash
# After Phase 2 (and preferably US1 detail route):
Task: "Build components/EpisodeCard.tsx ..."
Task: "Build components/EpisodeList.tsx ..."
Task: "Build components/AudioPlayer.tsx ..."

# Then sequential integration:
Task: "Implement app/episodes/page.tsx ..."
Task: "Enrich app/episodes/[slug]/page.tsx with AudioPlayer ..."
```

## Parallel Example: User Stories 3 & 4

```bash
# After Foundational (Phase 2):
Task: "Implement app/about/page.tsx ..."     # US3
Task: "Create data/faq.ts + app/faq/page.tsx ..."  # US4
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Landing, featured episode, detail link
5. Demo static export if desired

### Incremental Delivery

1. Setup + Foundational → shell + data ready
2. US1 → Discover + featured (MVP)
3. US2 → Full catalog + audio
4. US3 → About
5. US4 → FAQ
6. Polish → quickstart + accessibility + README

### Parallel Team Strategy

1. Team completes Setup + Foundational together
2. Then:
   - Dev A: US1 then US2 (episode surface)
   - Dev B: US3 About
   - Dev C: US4 FAQ
3. Merge and run Phase 7 polish together

---

## Notes

- [P] tasks = different files, no incomplete-task dependencies
- [USn] labels map to spec user stories for traceability
- No automated test tasks (not requested); use quickstart.md
- Commit after each task or logical group
- Stop at any checkpoint to validate the story independently
- Do not add a database, CMS, or live RSS feed
- Static export must remain valid (`output: 'export'`)

# Tasks: Theme Preference Toggle

**Input**: Design documents from `/specs/002-theme-toggle/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested — no automated test tasks. Validate via `specs/002-theme-toggle/quickstart.md` and successful static export.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (US1, US2) for story-phase tasks only
- Include exact file paths in descriptions

## Path Conventions

- Existing Next.js App Router project at repository root (`app/`, `components/`, `lib/`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm workspace readiness; no new packages required per plan

- [x] T001 Verify feature docs present under `specs/002-theme-toggle/` (spec.md, plan.md, research.md, data-model.md, contracts/theme-ui.md, quickstart.md) and that the app builds with current `package.json` scripts
- [x] T002 [P] Confirm no new theme library dependency is added to `package.json` unless justified later (prefer `lib/theme.ts` per plan.md)

**Checkpoint**: Ready to implement theme foundation on existing Next.js static site

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Theme types, storage/resolve/apply helpers, dual CSS tokens, FOUC bootstrap — required before header control

**⚠️ CRITICAL**: User story UI work depends on this phase

- [x] T003 Create theme types and constants in `lib/theme.ts` (`ThemePreference`: `system` | `light` | `dark`; `ResolvedAppearance`: `light` | `dark`; storage key `podsite-theme-preference`)
- [x] T004 Implement preference read/write and validation in `lib/theme.ts` (`getStoredPreference`, `setStoredPreference`; invalid/missing → `system`)
- [x] T005 Implement resolve and apply helpers in `lib/theme.ts` (`resolveAppearance`, `applyThemeToDocument` setting `document.documentElement` `data-theme` and optional `data-theme-preference`; `getSystemPreference` via `matchMedia`)
- [x] T006 Refactor semantic color tokens for light and dark in `app/globals.css` under `[data-theme="light"]` and `[data-theme="dark"]` (background, foreground, panel, muted, borders, accents) replacing hard-coded dark-only `body` rules where needed
- [x] T007 Add blocking theme bootstrap inline script in `app/layout.tsx` that reads storage, resolves appearance, sets `data-theme` on `<html>` before paint to reduce FOUC
- [x] T008 Ensure root `<html>` in `app/layout.tsx` can receive `data-theme` / `lang` and suppress hydration mismatch for theme attributes as needed (e.g. `suppressHydrationWarning` on `<html>`)

**Checkpoint**: Programmatic apply + CSS themes work; page can render light or dark via `data-theme` even before toggle UI

---

## Phase 3: User Story 1 - See and change theme from the top of the site (Priority: P1) 🎯 MVP

**Goal**: Header control with System / Light / Dark; default System visible; switching updates appearance immediately

**Independent Test**: Clean storage → load any page → control in header shows System; select Light/Dark → appearance changes; control reflects preference (System stays System when OS is dark)

### Implementation for User Story 1

- [x] T009 [P] [US1] Build accessible three-option theme control in `components/ThemeToggle.tsx` (labels System, Light, Dark; radiogroup or equivalent; keyboard operable; `aria` name/state per contracts/theme-ui.md)
- [x] T010 [US1] Wire `ThemeToggle` to `lib/theme.ts` so selection updates preference, applies resolved appearance, and shows preference (not only resolved look) as selected
- [x] T011 [US1] Mount `ThemeToggle` in the top header bar in `components/Header.tsx` (desktop visible; usable on mobile header/menu layout ~375px)
- [x] T012 [US1] Update header/footer chrome styles for light theme readability in `components/Header.tsx`, `components/Footer.tsx`, and token usage in `app/globals.css` (nav, borders, backgrounds no longer assume dark-only)
- [x] T013 [US1] Update high-traffic surfaces for dual theme contrast in shared components as needed (`components/FeaturedEpisode.tsx`, `components/EpisodeCard.tsx`, `components/FaqList.tsx`, `components/HostCard.tsx`, `components/AudioPlayer.tsx`) so Light mode body text and cards remain readable
- [x] T014 [US1] Default behavior: first visit with no storage shows **System** selected in `components/ThemeToggle.tsx` and appearance follows system via `lib/theme.ts`

**Checkpoint**: MVP — visitors can see System default and force Light or Dark from the header

---

## Phase 4: User Story 2 - Preference persists and follows system when set to System (Priority: P2)

**Goal**: Persist preference across reloads/pages; when System, track OS scheme changes live

**Independent Test**: Set Light → reload → still Light; set System → change OS/emulate scheme → appearance updates, control stays System

### Implementation for User Story 2

- [x] T015 [US2] On user change, persist preference via `setStoredPreference` in `lib/theme.ts` and ensure reload rehydrates from storage in `components/ThemeToggle.tsx` (or layout bootstrap + client sync)
- [x] T016 [US2] Subscribe to `prefers-color-scheme` media query changes in `lib/theme.ts` or `components/ThemeToggle.tsx` when preference is `system`; re-apply resolved appearance without changing selected preference
- [x] T017 [US2] Clean up media-query listeners on unmount in `components/ThemeToggle.tsx` (or dedicated theme effect hook file if extracted to `lib/theme.ts` / `components/ThemeProvider.tsx`)
- [x] T018 [US2] Verify bootstrap in `app/layout.tsx` + client state agree after reload for System/Light/Dark so control label and `data-theme` stay consistent (fix hydration mismatch if any)

**Checkpoint**: Persistence and live system following complete

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Export, edge cases, quickstart validation, accessibility pass

- [x] T019 Run `npm run build` and confirm static export under `out/` still succeeds with theme scripts and client components
- [x] T020 [P] Handle invalid `localStorage` values by falling back to System in `lib/theme.ts` (manual check per quickstart)
- [x] T021 [P] Keyboard and focus-visible pass on `components/ThemeToggle.tsx` and header integration in `components/Header.tsx`
- [x] T022 Execute full manual checklist in `specs/002-theme-toggle/quickstart.md` and fix gaps in theme files as needed
- [x] T023 [P] Note theme usage briefly in root `README.md` (System/Light/Dark header control)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: After Setup — **blocks** US1/US2 UI
- **User Story 1 (Phase 3)**: After Foundational — MVP
- **User Story 2 (Phase 4)**: After US1 control exists (extends same toggle + `lib/theme.ts`)
- **Polish (Phase 5)**: After desired stories complete

### User Story Dependencies

| Story | Priority | Depends on | Independently testable? |
|-------|----------|------------|-------------------------|
| US1 Header control + switch | P1 | Phase 2 | Yes — toggle + appearance without persistence hardening |
| US2 Persist + system listen | P2 | Phase 2 + US1 control | Yes — reload/OS change scenarios |

### Within Each Story

- Helpers/CSS before toggle UI
- Toggle before header mount
- Chrome/card contrast updates with or right after toggle visibility
- US2 persistence/listeners after basic switch works

### Parallel Opportunities

- Phase 1: T001 ∥ T002
- Phase 2: T006 can proceed once token approach is clear; T003–T005 sequential within `lib/theme.ts`
- US1: After T009–T010, T012 ∥ T013 (different component files)
- Polish: T020 ∥ T021 ∥ T023

---

## Parallel Example: User Story 1

```bash
# After foundational theme helpers + CSS tokens:
Task: "Build components/ThemeToggle.tsx ..."
Task: "Wire ThemeToggle to lib/theme.ts ..."
Task: "Mount ThemeToggle in components/Header.tsx ..."

# Parallel contrast fixes:
Task: "Update Header/Footer light styles ..."
Task: "Update EpisodeCard/FeaturedEpisode/etc. for light theme ..."
```

## Parallel Example: Polish

```bash
Task: "Invalid localStorage fallback in lib/theme.ts"
Task: "Keyboard pass on ThemeToggle/Header"
Task: "README theme note"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup  
2. Phase 2 Foundation (`lib/theme.ts`, CSS tokens, bootstrap)  
3. Phase 3 US1 (ThemeToggle in Header + light/dark readability)  
4. **STOP and VALIDATE** per US1 independent test  
5. Demo

### Incremental Delivery

1. Foundation → themes apply via `data-theme`  
2. US1 → header control + instant switch (MVP)  
3. US2 → persistence + system media listener  
4. Polish → quickstart + build + a11y  

### Parallel Team Strategy

1. Dev A: `lib/theme.ts` + layout bootstrap  
2. Dev B: `globals.css` dual tokens  
3. After merge: Dev A ThemeToggle + Header; Dev B component light-theme contrast  

---

## Notes

- [P] = different files, safe to parallelize  
- [US1]/[US2] map to spec user stories  
- No automated tests unless later requested  
- Do not add backend or account-based theme sync  
- Keep static export (`output: 'export'`) working  
- Prefer no new dependencies per research.md  

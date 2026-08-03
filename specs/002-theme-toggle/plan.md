# Implementation Plan: Theme Preference Toggle

**Branch**: `002-theme-toggle` | **Date**: 2026-08-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-theme-toggle/spec.md`

## Summary

Add a **System / Light / Dark** theme preference control in the site header. Default preference is **System** (control shows System; appearance follows `prefers-color-scheme`). Explicit Light or Dark overrides the system and persists in the browser. Build on the existing Next.js static export app by dual-token CSS, a small client theme module, a blocking bootstrap snippet to reduce FOUC, and a `ThemeToggle` in `Header`.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19, Next.js 15 App Router (existing)

**Primary Dependencies**: Existing Next.js + Tailwind CSS v4; no new theme libraries required

**Storage**: `localStorage` key for preference only (`system` | `light` | `dark`); no database

**Testing**: Manual validation via quickstart.md; `npm run build` static export must succeed

**Target Platform**: Static web (`output: 'export'`); evergreen browsers

**Project Type**: Static website enhancement (shared chrome + CSS tokens)

**Performance Goals**: Theme switch under 2s (effectively instant); avoid full navigation; minimize FOUC on reload

**Constraints**: Static export compatible; client-only; accessible control; preference ≠ resolved appearance; constitution-compliant (no backend)

**Scale/Scope**: One control site-wide; two resolved palettes (light/dark); three preference values

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|--------|
| I. Static Delivery | PASS | Client preference + CSS only; no server theme API |
| II. Client-Only Runtime | PASS | `localStorage` + `matchMedia`; works on static host |
| III. Semantic, Accessible Markup | PASS | Labeled control, keyboard, `aria` for value/state |
| IV. Lightweight Assets | PASS | No `next-themes` required; small script + CSS tokens |
| V. Simplicity | PASS | Prefer native CSS variables + tiny helpers over heavy deps |

**Post-Phase 1 re-check**: Contracts and data model introduce no backend or non-static requirements. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/002-theme-toggle/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── theme-ui.md
├── checklists/
│   └── requirements.md
└── spec.md
```

### Source Code (repository root — deltas)

```text
app/
├── layout.tsx              # data-theme / class on <html>; optional inline bootstrap script
├── globals.css             # light + dark token sets; replace hard-coded dark-only body styles
components/
├── Header.tsx              # mount ThemeToggle in top bar (desktop + mobile)
└── ThemeToggle.tsx         # NEW: System | Light | Dark control
lib/
└── theme.ts                # NEW: types, storage key, read/write, resolve, apply
```

**Structure Decision**: Extend existing single Next app. Theme logic lives in `lib/theme.ts` + `components/ThemeToggle.tsx`; visual tokens in `app/globals.css`. No new packages unless implementation proves a FOUC library is simpler (research defaults to no new deps).

## Complexity Tracking

> No constitution violations requiring justification. Optional note:

| Item | Why | Simpler alternative |
|------|-----|---------------------|
| Inline bootstrap script in `layout` | Apply stored/system theme before paint to reduce flash on static HTML | Accept FOUC — rejected by polish/SC goals |

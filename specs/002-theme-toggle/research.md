# Research: Theme Preference Toggle

**Feature**: `002-theme-toggle` | **Date**: 2026-08-03

## 1. Preference model (three-way)

**Decision**: Support preferences `system` | `light` | `dark` with UI labels **System**, **Light**, **Dark**.

**Rationale**: Spec and industry standard (OS settings, GitHub, many design systems). Distinguishes preference from resolved appearance so System + OS-dark still shows “System”.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| Binary dark toggle only | Cannot show System as a first-class default selection |
| Auto / Manual only | Less clear than explicit Light vs Dark |

## 2. Applying theme in the DOM

**Decision**: Set `data-theme="light"` or `data-theme="dark"` on `<html>` for **resolved** appearance. Store preference separately (`data-theme-preference` attribute and/or React state synced from storage).

**Rationale**: CSS can key off resolved theme; control UI keys off preference. Clear separation for FR-007.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| `class="dark"` only (Tailwind class strategy) | Fine alternative; data attributes are explicit and work with Tailwind v4 CSS variables either way |
| CSS-only without JS for forced light/dark | Cannot persist or override system without JS |

## 3. Persistence

**Decision**: `localStorage` key `podsite-theme-preference` with values `system` | `light` | `dark`. Missing/invalid → treat as `system`.

**Rationale**: Client-only, static-safe, same-browser return visits per FR-008/009.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| Cookie | Unnecessary for pure client theme; more plumbing |
| Account/profile | Out of scope |

## 4. System preference listening

**Decision**: Use `window.matchMedia('(prefers-color-scheme: dark)')` and subscribe to `change` when preference is `system`.

**Rationale**: Meets US2 live system updates.

## 5. FOUC (flash of wrong theme)

**Decision**: Small inline script in root layout (before body paint) that reads `localStorage`, resolves appearance, sets `data-theme` on `document.documentElement`. Default when empty: do not force dark; allow `prefers-color-scheme` via CSS `color-scheme` / media where possible, or resolve immediately in script.

**Rationale**: Static export has no server session; first paint otherwise uses current CSS defaults (site is currently dark-only).

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| `next-themes` package | Works well but adds dependency; YAGNI if ~30 lines suffice |
| Accept FOUC | Fails polish / SC-002 perception |

## 6. Styling approach (current codebase)

**Decision**: Refactor `app/globals.css` from hard-coded dark body/`text-white` utilities toward semantic tokens (`--bg`, `--fg`, `--panel`, `--muted`, borders) under `[data-theme="light"]` and `[data-theme="dark"]`. Update high-traffic components (`Header`, `Footer`, cards) that hard-code `text-white` / `bg-ink` as needed so Light mode is readable.

**Rationale**: Site today is dark-only; Light mode requires token dualization. Prefer semantic tokens over duplicating every page.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| Invert filter on whole page | Poor quality, breaks media |
| Separate CSS files per theme | Heavier; harder to keep in sync |

## 7. Control UX

**Decision**: Segmented control or compact select/radiogroup in the header with three options (icons optional + text or aria-label). Visible selected state for System/Light/Dark. Place in top bar next to nav (desktop) and accessible in mobile header row (not only buried without label).

**Rationale**: FR-001/002/007/011; three options need clear selected chrome.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| Cycle button only (one click cycles) | Harder to see that default is System |
| Dropdown only without visible value | Weaker SC-001 clarity |

## 8. Resolved clarifications

No remaining NEEDS CLARIFICATION items for planning.

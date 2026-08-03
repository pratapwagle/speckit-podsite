# Data Model: Theme Preference Toggle

**Feature**: `002-theme-toggle` | **Storage**: Browser `localStorage` only

## Entities

### ThemePreference

Visitor-selected mode (what the control displays).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| value | enum | yes | `system` \| `light` \| `dark` |

**Default**: `system` when no valid stored value exists.

**Labels (UI)**:

| value | Label |
|-------|--------|
| system | System |
| light | Light |
| dark | Dark |

### ResolvedAppearance

Effective visual scheme applied to the document.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| value | enum | yes | `light` \| `dark` |

**Resolution rules**:

| ThemePreference | ResolvedAppearance |
|-----------------|--------------------|
| `light` | `light` |
| `dark` | `dark` |
| `system` | `dark` if `prefers-color-scheme: dark`, else `light` |

## Persistence

| Item | Value |
|------|--------|
| Storage | `localStorage` |
| Key | `podsite-theme-preference` |
| Stored payload | plain string: `system` \| `light` \| `dark` |

**Validation**:
- If key missing, empty, or not one of the three values → treat as `system` (do not write until user acts, or write `system` on first explicit save—implementation may lazy-write only on user change).
- Never store resolved appearance alone as the preference (would break System display).

## DOM representation (runtime, not persisted as primary source)

| Attribute / state | Meaning |
|-------------------|---------|
| `html[data-theme="light"\|"dark"]` | Resolved appearance for CSS |
| Optional `html[data-theme-preference="system"\|"light"\|"dark"]` | Preference for CSS/JS consumers |
| React state in ThemeToggle | Mirrors preference for selected UI |

## Relationships

```text
ThemePreference ──resolves via OS media query when system──► ResolvedAppearance
ThemePreference ──persisted in──► localStorage
ResolvedAppearance ──drives──► CSS tokens / component colors
```

## State transitions

```text
[no storage] ──load──► preference=system ──resolve──► appearance=OS

preference=system ──user picks light──► preference=light, appearance=light, persist
preference=system ──user picks dark──► preference=dark, appearance=dark, persist
preference=light|dark ──user picks system──► preference=system, appearance=OS, persist
preference=system ──OS scheme changes──► preference unchanged, appearance re-resolved
```

No server-side entity lifecycle.

# UI Contract: Theme Preference Control

**Feature**: `002-theme-toggle`  
**Type**: Client UI contract (no REST API)

## Placement

| Requirement | Contract |
|-------------|----------|
| Location | Site header / top chrome (`Header`) |
| Availability | All primary pages (home, episodes, episode detail, about, FAQ) |
| Mobile | Control remains operable at ~375px width without blocking brand identity entirely |

## Control behavior

| Preference option | Visible label | Effect on resolved appearance |
|-------------------|---------------|--------------------------------|
| `system` | System | Follow `prefers-color-scheme` |
| `light` | Light | Force light theme |
| `dark` | Dark | Force dark theme |

### Selection display

- Exactly one option appears selected at a time.
- Selected option reflects **preference**, not only resolved appearance.
- Example: preference System + OS dark → appearance dark, control selected = **System**.

### Default

- No valid stored preference → selected = **System**.

### Interaction

- Changing option updates appearance without full page navigation.
- Keyboard: focusable; change via standard keys (Tab to focus; Enter/Space or arrow keys if radiogroup pattern).
- Accessible name example: “Theme” or “Color theme”; current value exposed (e.g. `aria-label` / `aria-checked` / `aria-pressed` as appropriate to pattern).

## Document contract

| Hook | Contract |
|------|----------|
| Resolved theme | `document.documentElement` has `data-theme="light"` or `data-theme="dark"` after apply |
| Persistence | Preference string in `localStorage` under key `podsite-theme-preference` after user selection |
| System updates | While preference is System, OS scheme changes update `data-theme` without changing selected preference |

## Visual themes

| Resolved | Primary content |
|----------|-----------------|
| `dark` | Dark background, light foreground (current brand aesthetic as baseline) |
| `light` | Light background, dark foreground; accent colors remain on-brand; primary text/nav readable |

## Non-goals (out of contract)

- Server-driven theme
- Per-route themes
- Additional themes (e.g. sepia, high-contrast custom)
- Cross-device sync

# Quickstart: Theme Preference Toggle

**Feature**: `002-theme-toggle`

Validate System / Light / Dark preference end-to-end after implementation.

## Prerequisites

- Node.js 20+
- Dependencies installed (`npm install`)

## Run

```bash
npm run dev
```

Open `http://localhost:3000`. For production-shaped checks:

```bash
npm run build
npm run preview
```

## Validation checklist

Use a private/incognito window first to simulate no stored preference. Optionally clear `localStorage` key `podsite-theme-preference`.

### Default = System (SC-001, FR-003)

1. Load home with no stored preference.
2. Confirm header shows theme control with **System** selected.
3. Confirm resolved look matches OS/browser light or dark setting.
4. Confirm control still says **System** (not Light/Dark) when OS is dark or light.

### Switch without navigation (SC-002, FR-005/006/010)

1. Select **Light** → page becomes light immediately; control shows **Light**.
2. Select **Dark** → page becomes dark immediately; control shows **Dark**.
3. Select **System** → control shows **System**; look matches OS again.

### Persistence (SC-003, FR-008/009)

1. Set **Light**, reload → still Light + light appearance.
2. Set **Dark**, open `/episodes/` → still Dark.
3. Set **System**, reload → still System selected.

### System live update (SC-004, US2)

1. Set preference to **System**.
2. Toggle OS/browser color scheme (or DevTools → emulate `prefers-color-scheme`).
3. Site appearance updates; control remains **System**.

### Keyboard & a11y (SC-005, FR-011)

1. Tab to theme control.
2. Change preference with keyboard only.
3. Screen reader or accessibility inspector: control has an accessible name and conveys state.

### Mobile (FR-001)

1. Viewport ~375px: theme control usable in header/menu area.
2. Does not make primary nav impossible to use.

### Contrast spot-check (SC-006)

1. Home + one content page in **Light**: body text and nav readable.
2. Same pages in **Dark**: body text and nav readable.

### Static export

1. `npm run build` succeeds.
2. Preview `out/`: theme control works without a Node server.

### Invalid storage

1. In DevTools, set `localStorage.podsite-theme-preference = "nope"`.
2. Reload → treat as **System** (selected System; valid resolve).

## References

- Spec: [spec.md](./spec.md)
- Plan: [plan.md](./plan.md)
- Data model: [data-model.md](./data-model.md)
- UI contract: [contracts/theme-ui.md](./contracts/theme-ui.md)

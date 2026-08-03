# Quickstart: Modern Podcast Website

**Feature**: `001-podcast-website`

Validate the static podcast site end-to-end after implementation.

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm (or pnpm/yarn — match what `package.json` documents)

## Setup

```bash
# From repository root
npm install
```

## Development

```bash
npm run dev
```

Open the local URL printed by Next.js (typically `http://localhost:3000`).

## Static export (production shape)

```bash
npm run build
```

Confirm `next.config` uses static export (`output: 'export'`). Build should produce an `out/` directory with HTML for all routes.

Preview static output (example):

```bash
npx --yes serve out
```

## Validation checklist

Use either `dev` or static preview. Prefer static preview once export works.

### Landing (SC-001, FR-001–002)

1. Open `/`.
2. Confirm podcast name and tagline are visible.
3. Confirm **one** featured episode card/section with title + summary.
4. Click through to that episode’s detail page in under ~30 seconds of unguided use.

### Catalog & 20 episodes (SC-002, SC-003)

1. Open `/episodes`.
2. Count **20** episode entries.
3. Open at least three different episodes via their links; each shows title + full description.
4. Spot-check that no catalog link 404s among the 20.

### Episode audio (SC-007)

1. Open an episode that has mock `audioSrc`.
2. Play and pause without leaving the page.
3. Open an episode without audio (if any): page still works; no broken player UI.

### About & FAQ (SC-004)

1. From landing, use nav to open About in one click; see show story + host bio.
2. From landing, open FAQ in one click; see multiple Q&A pairs.

### Mobile (SC-005)

1. Resize to ~375px width (or device toolbar).
2. Confirm Home, Episodes, About, FAQ remain usable; no horizontal scroll of main content.
3. Confirm featured and catalog cards reflow (stack) rather than overflow.

### Unknown episode

1. Visit `/episodes/does-not-exist`.
2. Expect not-found messaging and a link back to home or catalog.

### Constitution / static gate

1. `npm run build` succeeds with no server required to serve `out/`.
2. No database configuration or connection strings appear in the project for content loading.

## References

- Spec: [spec.md](./spec.md)
- Plan: [plan.md](./plan.md)
- Data model: [data-model.md](./data-model.md)
- Routes contract: [contracts/routes.md](./contracts/routes.md)

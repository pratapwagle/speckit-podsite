# Research: Modern Podcast Website

**Feature**: `001-podcast-website` | **Date**: 2026-08-03

## 1. Static site with Next.js

**Decision**: Use Next.js App Router with `output: 'export'` in `next.config` so `next build` emits a static `out/` directory.

**Rationale**:
- Satisfies constitution Static Delivery while allowing React components, shared layout, and typed data modules.
- User explicitly requested Next.js with static site configuration.
- Episode detail routes can be pre-rendered via `generateStaticParams` from the embedded 20-episode list.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| Plain multi-page HTML/CSS/JS | Harder to maintain 20 episode pages + shared chrome at desired polish |
| Next.js with Node server / SSR | Violates static-only hosting goal; unnecessary without DB or personalization |
| Other SSG (Astro, Eleventy) | Valid static tools; user chose Next.js |

**Constraints to honor**:
- No Server Actions or Route Handlers required for catalog content.
- Dynamic `[slug]` routes must list all slugs at build time.
- `next/image` may need `images.unoptimized: true` under static export unless using a compatible loader.
- No runtime env secrets.

## 2. Embedded mock data (no database)

**Decision**: Store show, hosts, FAQ, and 20 episodes as TypeScript modules under `data/` (or JSON imported as modules). Helpers in `lib/` expose `getAllEpisodes`, `getFeaturedEpisode`, `getEpisodeBySlug`.

**Rationale**:
- Spec and user require mock data only, no live RSS/feed, no DB.
- Build-time imports keep content versioned with the repo and available to SSG.

**Alternatives considered**:
| Option | Why not |
|--------|---------|
| CMS / headless API | Out of scope; needs network and complexity |
| SQLite / local DB | User forbade databases |
| Live podcast RSS | Explicitly excluded |

**Data rules**:
- Exactly one episode has `featured: true` (or featured id on show config); if none, helper falls back to latest by `publishedAt`.
- Slugs unique; used for static paths `/episodes/[slug]`.

## 3. Routing & page map

**Decision**:

| Route | Purpose |
|-------|---------|
| `/` | Landing: brand + featured episode CTA |
| `/episodes` | Full catalog of 20 |
| `/episodes/[slug]` | Episode detail + audio when present |
| `/about` | Show story + hosts |
| `/faq` | FAQ list |
| `not-found` | Unknown slug / missing page |

**Rationale**: Matches FR navigation and keeps catalog discoverable beyond the single featured card.

## 4. Responsive / mobile-ready UI

**Decision**: Mobile-first layout with Tailwind breakpoints; sticky or compact header with collapsible nav on small screens if needed; fluid type and spacing; no horizontal scroll of main content.

**Rationale**: Spec SC-005 and user requirement for responsive mobile readiness.

**Alternatives considered**: Fixed desktop-only layout — rejected by requirements.

## 5. Audio playback

**Decision**: Use native HTML `<audio controls>` (thin React wrapper) pointing at files under `public/audio/` when `audioSrc` is set. If missing, show metadata only and omit broken player.

**Rationale**: Lightweight, accessible, keyboardable; no heavy media library for mock clips.

## 6. Visual direction

**Decision**: Distinctive dark or high-contrast podcast aesthetic (bold type, strong featured hero, card grid for episodes). Exact palette chosen at implement time; must pass “designed, not unstyled” success criterion.

**Rationale**: Spec requires modern, standout presentation without prescribing a brand yet.

## 7. Resolved clarifications

All Technical Context items are resolved; no remaining NEEDS CLARIFICATION for plan phase.

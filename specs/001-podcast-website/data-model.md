# Data Model: Modern Podcast Website

**Feature**: `001-podcast-website` | **Storage**: Embedded modules only (no database)

## Entities

### Show

Represents the podcast brand and positioning used on landing and About.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | string | yes | Display name |
| tagline | string | yes | Short positioning line |
| description | string | yes | Longer about blurb |
| hosts | Host[] | yes | At least one host |

### Host

Creator profile for About (and optional landing credits).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | yes | Stable key |
| name | string | yes | |
| bio | string | yes | Short biography |
| imageSrc | string | no | Path under `public/` |
| imageAlt | string | if imageSrc | Accessible alt text |

### Episode

One of exactly **20** catalog items.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | yes | Stable unique id |
| slug | string | yes | URL segment; unique; kebab-case |
| number | number | yes | Episode sequence (1–20 for mock set) |
| title | string | yes | |
| description | string | yes | Full show notes / summary |
| summary | string | yes | Short teaser for cards/featured |
| publishedAt | string (ISO date) | yes | Sort key for “latest” |
| duration | string | yes | Human-readable, e.g. `"42 min"` |
| coverSrc | string | no | Cover art path |
| coverAlt | string | if coverSrc | |
| audioSrc | string | no | Path under `public/audio/` |
| featured | boolean | yes | Exactly one episode `true` in the set |

### FAQItem

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | yes | |
| question | string | yes | |
| answer | string | yes | Plain text or simple markdown-ready string |

## Relationships

```text
Show 1 ──* Host
Show 1 ──* Episode   (logical; episodes reference the single show implicitly)
Show 1 ──* FAQItem   (logical; site-level FAQ)
```

- Catalog size: **exactly 20** Episode records in mock data.
- Featured: **exactly one** Episode with `featured === true` (validation rule at data layer).

## Validation rules

1. `slug` unique across episodes; non-empty; URL-safe.
2. `number` unique in mock set.
3. Count of episodes with `featured: true` MUST be 1; else runtime helper selects latest by `publishedAt`.
4. If `audioSrc` absent, UI MUST NOT render a broken player.
5. If `coverSrc` present, `coverAlt` MUST be present for meaningful art.

## Derived / query helpers (not stored)

| Helper | Behavior |
|--------|----------|
| `getAllEpisodes()` | All 20, sorted by `publishedAt` desc (or by `number` desc) |
| `getFeaturedEpisode()` | The featured episode, or latest fallback |
| `getEpisodeBySlug(slug)` | Match or `undefined` → not-found |
| `getStaticEpisodeSlugs()` | `{ slug }[]` for `generateStaticParams` |

## State transitions

None. Content is static mock data; no user-generated state or persistence.

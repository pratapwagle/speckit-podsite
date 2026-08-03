# UI / Route Contracts: Modern Podcast Website

**Feature**: `001-podcast-website`  
**Type**: Static page contracts (no public REST API)

These contracts define what each route MUST present so implementation and acceptance tests stay aligned with the spec.

---

## Shared chrome (all primary pages)

| Element | Contract |
|---------|----------|
| Primary nav | Links to Home (`/`), Episodes (`/episodes`), About (`/about`), FAQ (`/faq`) |
| Site identity | Podcast name visible in header (or logo with accessible name) |
| Footer | Optional; if present, MUST NOT remove access to primary nav |
| Responsive | Main content usable at ~375px width without horizontal scroll of core content |

---

## `GET /` — Landing

| Region | Required content |
|--------|------------------|
| Hero / brand | Show `name` + `tagline` (and optional short description) |
| Featured episode | Exactly one featured episode: title, short summary, link/CTA to `/episodes/{slug}` |
| Secondary discovery | Link or section path to full catalog (`/episodes`) |

**Not required on landing**: Full list of all 20 (may teaser a few, but catalog lives on `/episodes`).

---

## `GET /episodes` — Catalog

| Region | Required content |
|--------|------------------|
| Page title | Clear “Episodes” (or equivalent) heading |
| List | All **20** episodes represented |
| Per item | Title + at least one of: number, date, duration; link to `/episodes/{slug}` |

---

## `GET /episodes/{slug}` — Episode detail

| Region | Required content |
|--------|------------------|
| Title | Episode title |
| Metadata | Number and/or publish date; duration if provided |
| Body | Full description / show notes |
| Media | If `audioSrc` set: playable control (play/pause/progress). If unset: no broken player |
| Nav | Path back to catalog or home via site chrome |

**Unknown slug**: Render not-found experience with link home or to `/episodes`.

---

## `GET /about` — About

| Region | Required content |
|--------|------------------|
| Show story | Description of the podcast |
| Hosts | At least one host: name + bio; image optional with alt |

---

## `GET /faq` — FAQ

| Region | Required content |
|--------|------------------|
| Items | Multiple Q&A pairs (minimum 4 recommended for mock) |
| Scanability | Each question clearly labeled (heading or disclosure) |

---

## Static export expectations

| Build artifact | Contract |
|----------------|----------|
| `out/index.html` | Landing |
| `out/episodes/index.html` | Catalog |
| `out/episodes/{slug}/index.html` | One file per episode (trailingSlash policy consistent with Next config) |
| `out/about/index.html` | About |
| `out/faq/index.html` | FAQ |

No runtime API endpoints are part of this contract.

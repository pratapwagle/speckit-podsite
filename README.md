# Podsite — Signal & Noise

A sleek, modern static podcast website built with **Next.js** (`output: 'export'`), **TypeScript**, and **Tailwind CSS**. Episode, show, and FAQ content is **embedded mock data** (no database, no live RSS feed).

## Spec Kit features

- Podcast site: [`specs/001-podcast-website/`](./specs/001-podcast-website/)
- Theme toggle: [`specs/002-theme-toggle/`](./specs/002-theme-toggle/)

## Theme

The header includes a **System / Light / Dark** preference control.

- **System** (default): follows the device/browser color scheme; the control still shows *System*
- **Light** / **Dark**: force that appearance and remember it in `localStorage` (`podsite-theme-preference`)

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static export (production)

```bash
npm run build
```

This produces a static site in `out/` (configured via `output: 'export'` in `next.config.ts`).

Preview the static build:

```bash
npm run preview
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing + featured episode |
| `/episodes` | Catalog of 20 mock episodes |
| `/episodes/[slug]` | Episode detail + optional audio |
| `/about` | Show story and hosts |
| `/faq` | Frequently asked questions |

## Validation

See [`specs/001-podcast-website/quickstart.md`](./specs/001-podcast-website/quickstart.md) for the full manual checklist (featured episode, all 20 links, mobile layout, static export).

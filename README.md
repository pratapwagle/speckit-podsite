# Podsite — Signal & Noise

A sleek, modern static podcast website built with **Next.js** (`output: 'export'`), **TypeScript**, and **Tailwind CSS**. Episode, show, and FAQ content is **embedded mock data** (no database, no live RSS feed).

## Spec Kit feature

Design and task docs live under [`specs/001-podcast-website/`](./specs/001-podcast-website/).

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

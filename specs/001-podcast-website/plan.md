# Implementation Plan: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-08-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-podcast-website/spec.md`

## Summary

Build a sleek, modern podcast marketing site with a landing page (one featured episode), episode catalog and detail pages for 20 mock episodes, About, and FAQ. Stack is **Next.js (App Router) with static export**, **embedded mock content** (no database, no live feed), and a **responsive mobile-ready** UI. Output is a pure static site hostable on any static host.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js App Router

**Primary Dependencies**: Next.js (static export), React, Tailwind CSS (responsive modern UI)

**Storage**: N/A — no database; mock data embedded in TypeScript/JSON modules under `data/`

**Testing**: Production static export build must succeed; manual validation via quickstart (routes, featured episode, 20 episodes, mobile width)

**Target Platform**: Static web hosting (GitHub Pages, Netlify, S3, local file server on `out/`)

**Project Type**: Static website (Next.js SSG / `output: 'export'`)

**Performance Goals**: Landing interactive quickly on mobile networks; catalog of 20 is tiny (client-perceived load of primary content under ~2s on typical broadband)

**Constraints**: Static export only (no Node server for runtime); no server actions/API routes required for content; no secrets; accessible markup; mobile-first responsive layout

**Scale/Scope**: 4 page types (landing, episodes list, episode detail × 20, about, FAQ); ~20 mock episodes; single fictional show brand

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|--------|
| I. Static Delivery | PASS | `output: 'export'` produces static `out/`; no app server |
| II. Client-Only Runtime | PASS | No backend APIs/DB; content baked at build time |
| III. Semantic, Accessible Markup | PASS | Plan requires semantic HTML, keyboard nav, alt text, native audio controls |
| IV. Lightweight Assets | PASS | Small catalog; Tailwind purged CSS; native `<audio>`; few deps |
| V. Simplicity | PASS with justification | Next.js justified for multi-route SSG + shared layout; see Complexity Tracking |

**Post-Phase 1 re-check**: Design artifacts (data-model, contracts, quickstart) introduce no DB, SSR-only APIs, or non-static requirements. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/001-podcast-website/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   └── routes.md
├── checklists/
│   └── requirements.md
├── spec.md
└── tasks.md             # Created by /speckit-tasks (not this plan)
```

### Source Code (repository root)

```text
/
├── app/
│   ├── layout.tsx                 # Global shell, fonts, primary nav
│   ├── page.tsx                   # Landing + featured episode
│   ├── globals.css                # Tailwind entry + theme tokens
│   ├── about/page.tsx
│   ├── faq/page.tsx
│   ├── episodes/
│   │   ├── page.tsx               # Catalog of 20
│   │   └── [slug]/page.tsx        # Episode detail (generateStaticParams)
│   └── not-found.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── FeaturedEpisode.tsx
│   ├── EpisodeCard.tsx
│   ├── EpisodeList.tsx
│   └── AudioPlayer.tsx            # Native audio wrapper
├── data/
│   ├── show.ts                    # Brand, tagline, hosts
│   ├── episodes.ts                # 20 mock episodes + featured flag
│   └── faq.ts                     # FAQ items
├── lib/
│   └── episodes.ts                # getEpisodeBySlug, getFeatured, list helpers
├── public/
│   ├── images/                    # Cover art / host placeholders
│   └── audio/                     # Optional short mock clips
├── next.config.ts                 # output: 'export', images unoptimized if needed
├── package.json
├── tsconfig.json
└── tailwind.config.ts             # if using standalone config file
```

**Structure Decision**: Single Next.js App Router project at repo root. Content modules under `data/`; presentation under `app/` and `components/`. No monorepo, no backend package.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Next.js + build tooling vs plain HTML files | Shared layout, typed routes, static generation of 20 episode pages, maintainable components for a polished UI | Hand-written multi-page HTML duplicates nav/styles and is harder to keep consistent for 20 episode pages |
| Tailwind CSS | Fast path to a distinctive responsive design system | Plain CSS is viable but slower to achieve “sleek / stand out” polish consistently |

<!--
Sync Impact Report
- Version change: (none) → 1.0.0
- Modified principles: N/A (initial ratification from template)
- Added sections: Core Principles (I–V), Technology Constraints, Development Workflow, Governance
- Removed sections: N/A
- Follow-up TODOs: none
-->

# Podsite Constitution

## Core Principles

### I. Static Delivery
The application MUST ship as static assets only (HTML, CSS, JavaScript, images, fonts,
and other files served without server-side execution). Runtime MUST NOT depend on a
custom application server, server-side templates, or backend APIs owned by this project.
Third-party static hosts (e.g. CDN, GitHub Pages, object storage) MUST be sufficient
to serve the site. Any future server-side need is out of scope until this principle is
amended.

### II. Client-Only Runtime
All interactive behavior MUST run in the browser. The app MUST remain usable from
local files or a simple static file server. Features MUST NOT require build-time secrets
injected into a server process. Client-side configuration (if any) MUST be public and
safe to ship in the repository or build output.

### III. Semantic, Accessible Markup
Pages MUST use semantic HTML. Interactive controls MUST be keyboard-reachable.
Content MUST remain readable when CSS or non-critical JavaScript fails. Images that
convey meaning MUST have appropriate alternative text. Accessibility is a baseline
requirement, not an optional polish step.

### IV. Lightweight Assets
Ship only what users need. Prefer native browser capabilities over large frameworks
unless a dependency is justified in the feature plan. Assets MUST be cacheable.
Avoid unnecessary JavaScript, render-blocking resources, and oversized media without
compression or appropriate formats.

### V. Simplicity
Prefer the simplest design that meets the requirement (YAGNI). Do not introduce
build tooling, package managers, or frameworks unless they reduce complexity or are
required by a ratified feature. Complexity MUST be justified in the plan or tasks for
that change.

## Technology Constraints

- Output is static files only; no required application backend.
- HTML, CSS, and JavaScript are the primary stack; additional tools are optional and
  must remain compatible with static hosting.
- External services (analytics, forms, embeds) MUST degrade gracefully if unavailable
  and MUST NOT block core content.
- No private API keys or secrets in client-delivered code.
- Browser support: modern evergreen browsers (latest two major versions of Chrome,
  Firefox, Safari, Edge) unless a feature explicitly documents broader support.

## Development Workflow

- Specs, plans, and tasks (Spec Kit artifacts) govern feature work before
  implementation when using the Spec Kit flow.
- Changes MUST preserve static deployability: a clean checkout (or documented build
  step that emits only static files) MUST produce a hostable site.
- Prefer small, reviewable diffs. Document any new dependency and why it is needed.
- Validate pages in a browser (or equivalent static preview) before considering work
  complete.

## Governance

This constitution supersedes conflicting informal practices for this project. Amendments
MUST update this file, bump **Version** using semantic versioning (MAJOR for removed or
incompatible principle changes, MINOR for new principles or material expansions, PATCH
for clarifications), and set **Last Amended** to the amendment date. All reviews and
implementation work MUST verify compliance with these principles. Unjustified complexity
or backend dependencies are non-compliant until the constitution is amended.

**Version**: 1.0.0 | **Ratified**: 2026-08-03 | **Last Amended**: 2026-08-03

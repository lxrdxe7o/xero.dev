# Ponytail Audit — xero.dev

> **Archived historical document.** This audit reflects an earlier pre-redesign state and is superseded by the [documentation index](../README.md), [Meander architecture guide](../architecture/meander-worlds.md), [README](../../README.md), [AGENTS](../../AGENTS.md), [DESIGN](../../DESIGN.md), and [PRODUCT](../../PRODUCT.md). Current routes, components, and content sources are documented there.

## Status

**Last reviewed:** 2026-12-17
**Scope:** repository structure, active components, routes, dependencies, and documentation

## Resolved since the previous audit

- Removed unused Header, Footer, Hero, Typewriter, ticker, project-card, redacted-text,
  badge, and animation-provider implementations.
- Replaced the unused home-page CSS module with page-local styles.
- Moved smooth scrolling into `SmoothScroll.tsx`.
- Moved reduced-motion detection into `useReducedMotion.ts`.
- Replaced the Framer Motion cursor implementation with `requestAnimationFrame`.
- Replaced runtime gear-path calculation with module-level generated SVG paths.
- Added GSAP-based scroll and ambient gear motion.

## Current structure

- Routes live under `src/app/`.
- Reusable UI lives under `src/components/`.
- Page-level article data lives in `src/lib/blogData.ts`.
- Global visual tokens live in `src/app/globals.css`.
- Blog article routes are statically generated from `blogPosts`.

## Known maintenance points

- Several Lab posts contain `Content coming soon...` placeholders.
- Lab tag controls are currently presentational rather than stateful filters.
- `content/posts/` is separate from the active article content in
  `src/lib/blogData.ts`.
- The project index is maintained as a local array in `src/app/page.tsx`.
- Some page styles use inline CSS; preserve existing patterns rather than
  duplicating `.module.css` styles.

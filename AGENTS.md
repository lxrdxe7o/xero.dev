# xero.dev — Project Guide

## Context

Project-wide context for xero.dev, a static Astro site with React 19 route
views. The visual language combines The Lid's warm enamel, die-cut vinyl, Dymo
tape, and paper surfaces with Meander's pre-rendered 3D worlds.

**Parent context:** (root)
**Child contexts:** [src/AGENTS.md](./src/AGENTS.md)

---

## Tech Stack

| Layer         | Choice                 | Notes                                                              |
| ------------- | ---------------------- | ------------------------------------------------------------------ |
| Framework     | Astro 7 + React 19     | Static Astro routes with React route views                         |
| Language      | TypeScript 5.9         | Strict mode, `@/*` → `./src/*`                                     |
| UI Runtime    | React 19               | Interactive page and shared route views                            |
| Motion        | Native scrolling      | CSS interactions and Meander scroll-linked video playback         |
| Content       | Markdown               | Active data in `src/lib/blogData.ts`; `react-markdown` + `remark-gfm` + `rehype-highlight` + `rehype-raw` |
| Analytics     | Vercel Analytics       | Production-only Astro component in `src/layouts/SiteLayout.astro`  |
| Styling       | CSS Modules + OKLCH    | `src/app/globals.css` custom properties only                       |
| Linting       | ESLint 9               | TypeScript and Astro ESLint configuration                          |
| Fonts         | Self-hosted WOFF2      | `Hubot Sans`, `Martian Mono`, `Hind Siliguri` in `public/fonts/`   |

---

## Key Paths

| Path                     | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `src/layouts/SiteLayout.astro` | HTML shell — synchronous theme init, metadata, production analytics |
| `src/pages/`             | Astro routes and static published Lab guide generation                 |
| `src/components/`        | Shared Lid controls, Meander route views, and world shell               |
| `src/lib/meander-engine.js` | Shared Meander world playback engine                                  |
| `src/lib/guideWorlds.ts` | Published guide slug to world media mapping                             |
| `src/lib/blogData.ts`    | Active Lab content and publication/draft state                          |
| `src/lib/projects.ts`    | Curated repository inventory                                             |
| `src/app/globals.css`    | Design system — `@font-face` WOFF2s, warm ivory/espresso OKLCH tokens, reset |
| `src/lib/theme.ts`       | Lid theme and Asia/Dhaka clock helpers                                  |
| `src/lib/slugify.ts`     | Article heading IDs and table-of-contents extraction                    |
| `public/meander/assets/` | Route-specific world clips, posters, and editorial stills               |
| `public/assets/plates/`  | Lid sticker plates, texture, and hinge imagery                          |
| `public/fonts/`          | Self-hosted Hubot Sans, Martian Mono, and Hind Siliguri WOFF2            |
| `content/posts/`         | Legacy Markdown; not loaded at runtime                                   |
| `docs/`                  | Documentation index, architecture notes, and historical archive          |

---

## Conventions

- **Astro and React** — Astro owns routes and static guide generation; route wrappers and their React views/data must stay aligned.
- **CSS Variables** — ALL colors, shadows, and fonts live in `src/app/globals.css` under `:root` / `[data-theme='dark']`. Zero hardcoded color literals in CSS Modules.
- **Theme** — light default is warm ivory enamel (`--lid-aluminium: oklch(0.885 0.026 84)`); dark toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, switches the lid to matte espresso (`oklch(0.24 0.012 66)`), and lights the single phosphor cat glow (`--glow-active: 1`). `useLidTheme` stays in sync via `storage` and the `xero-theme-change` event.
- **Path alias** — `@/` maps to `./src/`.
- **Self-hosted fonts** — loaded via `@font-face` from `/fonts/*.woff2` (zero external font hosts).
- **Motion safety** — retain native document scrolling. Meander maps scroll progress to pre-rendered clips; reduced-motion preferences use stills. CSS interactions also honor `prefers-reduced-motion`. Do not add smooth-scroll hijacking, GSAP, Lenis, Framer Motion, or custom cursors.
- **Meander media** — world configurations use `src/lib/meander-engine.js` and route media under `public/meander/assets/`; guide slug mappings belong in `src/lib/guideWorlds.ts`. See [the Meander architecture guide](./docs/architecture/meander-worlds.md) before changing this system.
- **Draft content** — draft Lab entries remain non-routable teasers. `src/lib/blogData.ts` is the active source; `content/posts/` is legacy reference only.
- **Deployment** — Astro's static output targets Vercel; published guides are generated from `getPublishedPosts()`, and the custom `404.astro` route provides the missing-sticker page.

---

## Documentation

- [README.md](./README.md) — quick start, structure, scripts
- [docs/README.md](./docs/README.md) — documentation index
- [docs/architecture/meander-worlds.md](./docs/architecture/meander-worlds.md) — Meander architecture and extension notes
- [src/AGENTS.md](./src/AGENTS.md) — source module layout and patterns
- [src/components/AGENTS.md](./src/components/AGENTS.md) — component inventory and rules
- [PRODUCT.md](./PRODUCT.md) — users, purpose, commitments, evidence
- [DESIGN.md](./DESIGN.md) — The Lid design system (compact map; full reference in `.impeccable/design-full.md`)
- [docs/archive/](./docs/archive/) — historical plans and audits; not current implementation guidance

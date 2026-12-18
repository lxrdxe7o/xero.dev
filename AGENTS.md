# xero.dev — "THE LID" (WARM IVORY ENAMEL & DIE-CUT VINYL)

## Context

Project-wide context for the xero.dev personal blog and portfolio built with
Next.js 16 App Router. The visual system ("The Lid") models xero's warm ivory
enamel laptop lid bombed with die-cut vinyl stickers, embossed Dymo tape
navigation, laser-engraved `lxrdxe7o.dev` hardware wordmark, half-peeled draft
tease stickers, and a matte espresso lid mode with phosphor cat glow, over calm
technical inventory ledgers and reading paper underneath.

**Parent context:** (root)
**Child contexts:** [src/AGENTS.md](./src/AGENTS.md)

---

## Tech Stack

| Layer         | Choice                 | Notes                                                              |
| ------------- | ---------------------- | ------------------------------------------------------------------ |
| Framework     | Next.js 16             | App Router (`src/app/`)                                            |
| Language      | TypeScript 5.9         | Strict mode, `@/*` → `./src/*`                                     |
| UI Runtime    | React 19               | Server & client components                                         |
| Motion        | Pure CSS & View states | Vinyl peel, hinge rim glint, `animation-timeline: view()` reveal; reduced-motion fallbacks |
| Content       | Markdown               | Active data in `src/lib/blogData.ts`; `react-markdown` + `remark-gfm` + `rehype-highlight` + `rehype-raw` |
| Analytics     | Vercel Analytics       | Production-only `<Analytics />` mount in `layout.tsx`              |
| Styling       | CSS Modules + OKLCH    | `src/app/globals.css` custom properties only                       |
| Linting       | ESLint 9               | `eslint-config-next`                                               |
| Fonts         | Self-hosted WOFF2      | `Hubot Sans`, `Martian Mono`, `Hind Siliguri` in `public/fonts/`   |

---

## Key Paths

| Path                     | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `src/app/layout.tsx`     | Root layout — synchronous theme init, metadata, production analytics    |
| `src/app/page.tsx`       | Home — warm ivory lid hero, Dymo nav, below-fold inventory ledgers      |
| `src/app/globals.css`    | Design system — `@font-face` WOFF2s, warm ivory/espresso OKLCH tokens, reset |
| `src/app/about/`         | About — laptop underside spec chassis & placeholder Skills/Timeline slots |
| `src/app/contact/`       | Contact — bumper card, copyable email tape, GitHub                      |
| `src/app/lab/`           | Lab index (`?tag=` filters) & `[slug]` statically generated guides      |
| `src/lib/blogData.ts`    | Active Lab posts with `assetId`, `isDraft`, `relatedRepo`               |
| `src/lib/projects.ts`    | Typed project & cat repo inventory (`PRJ-001`..`PRJ-009`)               |
| `src/lib/theme.ts`       | `useLidTheme`, `formatDhakaClock`, `useDhakaClock`                      |
| `src/lib/slugify.ts`     | `slugifyHeading`, `extractHeadings` (article heading IDs & TOC)         |
| `src/components/`        | `LidHeader`, `DymoButton`, `MarkdownRenderer`, `Icons`                  |
| `public/assets/plates/`  | Die-cut PNG sticker plates, lid texture & hinge rim                     |
| `public/fonts/`          | Self-hosted `Hubot Sans`, `Martian Mono`, `Hind Siliguri` WOFF2         |
| `public/images/cats/`    | Pixel cat assets                                                        |
| `content/posts/`         | Legacy source markdown; out of sync with `blogData.ts` and not loaded at runtime |
| `docs/archive/`          | Historical redesign plan and audit (superseded)                         |

---

## Conventions

- **Client components** — only interactive components (`page.tsx`, `LidHeader.tsx`, `DymoButton.tsx`, `LabIndexClient.tsx`, `ArticleToc.tsx`, `ContactClient.tsx`, `MarkdownRenderer.tsx`) use `'use client'`.
- **CSS Variables** — ALL colors, shadows, and fonts live in `src/app/globals.css` under `:root` / `[data-theme='dark']`. Zero hardcoded color literals in CSS Modules.
- **Theme** — light default is warm ivory enamel (`--lid-aluminium: oklch(0.885 0.026 84)`); dark toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, switches the lid to matte espresso (`oklch(0.24 0.012 66)`), and lights the single phosphor cat glow (`--glow-active: 1`). `useLidTheme` stays in sync via `storage` and the `xero-theme-change` event.
- **Path alias** — `@/` maps to `./src/`.
- **Self-hosted fonts** — loaded via `@font-face` from `/fonts/*.woff2` (zero external font hosts).
- **Motion safety** — native document scrolling everywhere; CSS-only motion; `prefers-reduced-motion` static fallbacks honored. No GSAP, Lenis, Framer Motion, custom cursor, or scroll hijacking.
- **Draft content** — `isDraft: true` Lab entries render as interactive half-peeled buttons (`aria-expanded`, `data-peeled`) and never generate routes. Active content is in `src/lib/blogData.ts`; `content/posts/` is legacy/out-of-sync reference only.
- **Constraints** — `next.config.mjs` keeps only `devIndicators: false`. Vercel Node.js runtime.

---

## Documentation

- [README.md](./README.md) — quick start, structure, scripts
- [src/AGENTS.md](./src/AGENTS.md) — source module layout and patterns
- [src/components/AGENTS.md](./src/components/AGENTS.md) — component inventory and rules
- [PRODUCT.md](./PRODUCT.md) — users, purpose, commitments, evidence
- [DESIGN.md](./DESIGN.md) — The Lid design system
- [docs/archive/](./docs/archive/) — historical plan and audit

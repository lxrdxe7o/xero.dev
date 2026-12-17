# xero.dev — "THE LID" (BRUSHED ALUMINIUM & DIE-CUT VINYL)

## Context

Project-wide context for the xero.dev personal blog and portfolio built with
Next.js 16 App Router. The visual system ("The Lid") models xero's brushed
aluminium laptop lid bombed with die-cut vinyl stickers, embossed Dymo tape
navigation, laser-engraved `lxrdxe7o.dev` hardware wordmark, half-peeled draft
tease stickers, dark anodized lid mode with phosphor cat glow, and calm technical
inventory ledgers & guides underneath.

**Parent context:** (root)
**Child contexts:** [src/AGENTS.md](./src/AGENTS.md)

---

## Tech Stack

| Layer         | Choice                 | Notes                                              |
| ------------- | ---------------------- | -------------------------------------------------- |
| Framework     | Next.js 16             | App Router (`src/app/`)                            |
| Language      | TypeScript 5.9         | Strict mode, `@/*` → `./src/*`                     |
| UI Runtime    | React 19               | Server & client components                         |
| Motion        | Pure CSS & View states | Vinyl peel transitions, rim glint, `view()` reveal |
| Content       | Markdown (blog)        | `react-markdown` + `remark-gfm` + `rehype-highlight` |
| Analytics     | Vercel Analytics       | Production-only mount in `layout.tsx`              |
| Styling       | CSS Modules + OKLCH    | `src/app/globals.css` custom properties only       |
| Linting       | ESLint 9               | `eslint-config-next`                               |

---

## Key Paths

| Path                     | Purpose                                                  |
| ------------------------ | -------------------------------------------------------- |
| `src/app/layout.tsx`     | Root layout — synchronous theme init, analytics          |
| `src/app/page.tsx`       | Home — Laptop lid hero, Dymo nav, below-fold ledgers     |
| `src/app/globals.css`    | Design system — `@font-face` WOFF2s, OKLCH light/dark tokens |
| `src/app/about/`         | About — laptop underside spec chassis & placeholder slots |
| `src/app/contact/`       | Contact — bumper card, copyable email tape, GitHub       |
| `src/app/lab/`           | Lab index (`?tag=` filters) & `[slug]` static guides     |
| `src/lib/blogData.ts`    | Blog posts with `assetId`, `isDraft`, `relatedRepo`      |
| `src/lib/projects.ts`    | Typed project & cat repo inventory (`PRJ-001`..`PRJ-009`) |
| `src/components/`        | `LidHeader`, `MarkdownRenderer`, `Icons` (`Lid` chrome, code plate & SVGs) |
| `public/fonts/`          | Self-hosted `Hubot Sans`, `Martian Mono`, `Hind Siliguri` WOFF2 |
| `public/assets/plates/`  | Die-cut PNG sticker plates, brushed texture & hinge rim  |

---

## Conventions

- **Client components** — only interactive components (`page.tsx`, `LidHeader.tsx`, `LabIndexClient.tsx`, `ArticleToc.tsx`, `ContactClient.tsx`, `MarkdownRenderer.tsx`) use `'use client'`.
- **CSS Variables** — ALL colors, shadows, and fonts live in `src/app/globals.css` under `:root` / `[data-theme='dark']`. Zero hardcoded color literals in CSS Modules.
- **Dark theme** — toggled via `data-theme="dark"` on `<html>`, persisted in `localStorage('theme')`, switching the lid to matte obsidian and lighting `sticker-glow`.
- **Path alias** — `@/` maps to `./src/`.
- **Self-hosted fonts** — loaded via `@font-face` from `/fonts/*.woff2` (zero external font hosts).
- **Motion safety** — native document scrolling everywhere and `prefers-reduced-motion` static fallbacks cleanly honored.
- **Constraints** — `next.config.mjs` keeps only `devIndicators: false`. Vercel Node.js runtime.

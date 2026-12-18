# xero.dev

Personal blog, project index, and technical archive for xero (`lxrdxe7o`), built with Astro and React 19. The site uses **The Lid** visual system: a warm ivory enamel laptop lid sticker-bombed with die-cut vinyl, embossed Dymo tape navigation, and calm paper inventory ledgers and guides below.

## Stack

- Astro 7 with the official React integration (React 19 islands)
- TypeScript 5.9 (strict)
- CSS Modules and global OKLCH custom properties (`src/app/globals.css`)
- Pure CSS motion (vinyl peel, hinge rim shimmer/glint, scroll-driven `view()` reveal) with `prefers-reduced-motion` fallbacks; no GSAP, Lenis, Framer Motion, or custom-cursor packages
- `react-markdown`, `remark-gfm`, `rehype-highlight`, and `rehype-raw` for Lab articles
- Vercel Analytics (production-only Astro component in `src/layouts/SiteLayout.astro`)
- ESLint 9 with TypeScript and Astro linting
- Self-hosted WOFF2 fonts: Hubot Sans, Martian Mono, Hind Siliguri

## Routes

- `/` — laptop-lid hero with sticker plates and Dymo navigation, plus the below-fold project/Lab inventory
- `/about` — laptop underside spec chassis, profile links, and marked placeholder Skills & Timeline slots
- `/lab` — Lab index with URL-synced `?tag=` filters and expandable draft rows
- `/lab/[slug]` — statically generated published guides with table of contents, copyable code plates, and onward links
- `/contact` — direct contact bumper card, copyable email tape, and GitHub link

## Local Development

Requires Node.js `>=22.23.4` and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev    # Start the Astro development server
npm run check  # Check Astro pages and TypeScript
npm run build  # Create the static production site
npm run start  # Preview the production build locally
npm run lint   # Run ESLint
```

## Project Structure

- `src/pages/` — Astro routes, including static published Lab guides and the custom 404 page
- `src/layouts/SiteLayout.astro` — shared HTML shell, metadata, synchronous theme setup, and analytics
- `src/app/` — preserved React page components and their existing CSS Modules
- `src/app/globals.css` — self-hosted `@font-face` declarations, warm ivory/espresso OKLCH tokens, reset, and shared utilities
- `src/components/` — shared UI: `LidHeader`, `DymoButton`, `MarkdownRenderer`, and `Icons`
- `src/lib/blogData.ts` — active Lab post metadata and article markdown (`getPublishedPosts()`, `getDraftPosts()`)
- `src/lib/projects.ts` — typed project and cat repository inventory (`PRJ-001`–`PRJ-009`)
- `src/lib/theme.ts` — `useLidTheme`, `formatDhakaClock()`, and `useDhakaClock()`
- `src/lib/slugify.ts` — heading slug and table-of-contents extraction
- `public/assets/plates/` — die-cut sticker plates, lid texture, and hinge rim
- `public/fonts/` — self-hosted Hubot Sans, Martian Mono, and Hind Siliguri WOFF2 files
- `public/images/cats/` — pixel cat assets
- `content/posts/` — legacy source markdown retained for reference; not loaded at runtime
- `docs/archive/` — archived historical plan and audit (`REDESIGN_PLAN.md`, `PONYTAIL_AUDIT.md`)

Active Lab content lives in `src/lib/blogData.ts`: two published guides and five draft entries marked `Content coming soon...`. `/lab/[slug]` statically generates only non-draft posts via `getPublishedPosts()`. `content/posts/arch-linux-hyprland-dotfiles.md` is not imported by the application and is currently out of sync with the live article; edit `src/lib/blogData.ts` until file-based content loading is implemented.

## Design Conventions

- Use the `@/*` alias for `src/*` imports.
- Keep all colors, shadows, and font tokens in `src/app/globals.css`; CSS Modules consume `var(--token)` with zero hardcoded color literals.
- The light theme is the warm ivory enamel lid (`--lid-aluminium: oklch(0.885 0.026 84)`) over warm paper. The dark theme toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, and switches the lid to matte espresso (`oklch(0.24 0.012 66)`) with the phosphor cat easter egg lit.
- Astro renders page components with the React integration and hydrates their interactive React islands without changing their markup or CSS.
- Preserve The Lid visual language: die-cut vinyl stickers, embossed Dymo tape controls, engraved `lxrdxe7o.dev` wordmark, calm reading/inventory surfaces. Do not reintroduce the retired archival file-folder/brutalist look, smooth-scroll hijacking, or custom cursors.
- Draft Lab posts render as interactive half-peeled `<button>` teasers (`aria-expanded`, `data-peeled`) and never generate dead `/lab/[slug]` routes.
- Respect `prefers-reduced-motion`; native document scrolling everywhere; keep interactive tap targets at least `44px` on touch layouts.

## Documentation

- [AGENTS.md](./AGENTS.md) — project-wide agent context and conventions
- [src/AGENTS.md](./src/AGENTS.md) — source module layout and patterns
- [PRODUCT.md](./PRODUCT.md) — users, purpose, commitments, and evidence
- [DESIGN.md](./DESIGN.md) — The Lid design system, tokens, typography, and components
- [docs/archive/](./docs/archive/) — historical planning and audit documents

## Deployment

The project builds as a static Astro site for Vercel. Published Lab routes are generated at build time; drafts remain unavailable as routes. Vercel Analytics is mounted only in production.

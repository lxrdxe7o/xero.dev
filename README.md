# xero.dev

Personal blog, project index, and technical archive for xero (`lxrdxe7o`), built with Astro and React 19. **The Lid** visual system pairs a warm ivory enamel laptop shell, die-cut vinyl, embossed Dymo tape, and calm paper ledgers with Meander's scroll-linked, pre-rendered 3D worlds.

## Stack

- Astro 7 with the official React integration (React 19 islands)
- TypeScript 5.9 (strict)
- CSS Modules and global OKLCH custom properties (`src/app/globals.css`)
- Native document scrolling with CSS interactions and the Meander video-world engine; reduced-motion users get still-image presentations. No smooth-scroll hijack, GSAP, Lenis, Framer Motion, or custom cursor
- `react-markdown`, `remark-gfm`, `rehype-highlight`, and `rehype-raw` for Lab articles
- Vercel Analytics (production-only Astro component in `src/layouts/SiteLayout.astro`)
- ESLint 9 with TypeScript and Astro linting
- Self-hosted WOFF2 fonts: Hubot Sans, Martian Mono, Hind Siliguri

## Routes

- `/` — Meander home world, navigation, and project/Lab inventory
- `/about` — About world, profile details, and clearly marked Skills/Timeline placeholders
- `/lab` — Lab world, URL-synced `?tag=` filters, and draft teasers
- `/lab/[slug]` — published guides with a Meander prelude, table of contents, copyable code plates, and onward links
- `/contact` — Contact world, copyable email, and GitHub link
- `/404` — missing-sticker world with routes home or to the Lab

## Local Development

Requires Node.js `>=22.23.4` and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:4321`.

## Scripts

```bash
npm run dev    # Start the Astro development server
npm run check  # Check Astro pages and TypeScript
npm run build  # Create the static production site
npm run start  # Preview the production build locally
npm run lint   # Run ESLint
```

## Project Structure

- `src/pages/` — Astro route wrappers and static published Lab guide generation
- `src/layouts/SiteLayout.astro` — shared HTML shell, metadata, synchronous theme setup, and analytics
- `src/app/` — React page/article views and their CSS Modules
- `src/app/globals.css` — self-hosted `@font-face` declarations, warm ivory/espresso OKLCH tokens, reset, and shared utilities
- `src/components/` — shared Lid UI and Meander route views/shell
- `src/lib/blogData.ts` — active Lab post metadata and article markdown (`getPublishedPosts()`, `getDraftPosts()`)
- `src/lib/guideWorlds.ts` — maps published guide slugs to Meander guide media
- `src/lib/projects.ts` — typed curated public repository inventory and related presentation metadata
- `src/lib/theme.ts` — `useLidTheme`, `formatDhakaClock()`, and `useDhakaClock()`
- `src/lib/slugify.ts` — heading slug and table-of-contents extraction
- `src/lib/meander-engine.js` — shared scroll-linked world playback engine
- `public/meander/assets/` — route-specific video worlds, posters, and editorial images
- `public/assets/plates/` — Lid sticker plates, lid texture, and hinge rim
- `public/fonts/` — self-hosted Hubot Sans, Martian Mono, and Hind Siliguri WOFF2 files
- `public/images/cats/` — pixel cat assets
- `content/posts/` — legacy source markdown retained for reference; not loaded at runtime
- `docs/README.md` — documentation index
- `docs/architecture/meander-worlds.md` — current Meander route and media architecture
- `docs/archive/` — historical plans and audits; see its index for context

Active Lab content and draft state live in `src/lib/blogData.ts`; `/lab/[slug]` statically generates published posts only. `src/lib/guideWorlds.ts` associates guide slugs with their Meander media. `content/posts/` is legacy reference content and is not loaded by the application.

## Design Conventions

- Use the `@/*` alias for `src/*` imports.
- Keep all colors, shadows, and font tokens in `src/app/globals.css`; CSS Modules consume `var(--token)` with zero hardcoded color literals.
- The light theme is the warm ivory enamel lid (`--lid-aluminium: oklch(0.885 0.026 84)`) over warm paper. The dark theme toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, and switches the lid to matte espresso (`oklch(0.24 0.012 66)`) with the phosphor cat easter egg lit.
- Astro owns routing and renders the React route views through the official React integration.
- Preserve The Lid visual language: die-cut vinyl stickers, embossed Dymo tape controls, engraved `lxrdxe7o.dev` wordmark, calm reading/inventory surfaces. Do not reintroduce the retired archival file-folder/brutalist look, smooth-scroll hijacking, or custom cursors.
- Draft Lab posts render as interactive half-peeled `<button>` teasers (`aria-expanded`, `data-peeled`) and never generate dead `/lab/[slug]` routes.
- Keep native document scrolling; Meander links scroll progress to pre-rendered scenes. Respect `prefers-reduced-motion` with still-image presentations and keep interactive tap targets at least `44px` on touch layouts.

## Documentation

- [AGENTS.md](./AGENTS.md) — project-wide agent context and conventions
- [src/AGENTS.md](./src/AGENTS.md) — source module layout and patterns
- [PRODUCT.md](./PRODUCT.md) — users, purpose, commitments, and evidence
- [DESIGN.md](./DESIGN.md) — The Lid design system map (tokens, typography, rules, components); full spec in `.impeccable/design-full.md`
- [docs/README.md](./docs/README.md) — documentation index and ownership
- [docs/architecture/meander-worlds.md](./docs/architecture/meander-worlds.md) — Meander route, engine, and media guide
- [docs/archive/](./docs/archive/) — historical plans and audits; not current implementation guidance

## Deployment

The project builds as a static Astro site for Vercel. Published Lab routes are generated at build time; drafts remain unavailable as routes. Vercel Analytics is mounted only in production.

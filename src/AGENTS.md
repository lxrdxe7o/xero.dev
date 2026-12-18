# src/ — Application Source

## Context

Source directory for the xero.dev Astro application. Astro owns file-based routing while the existing React components, CSS Modules, and "The Lid" UI remain intact.

**Parent context:** [AGENTS.md](../AGENTS.md)
**Child context:** [components/AGENTS.md](./components/AGENTS.md)

## Module Layout

```text
src/
├── pages/                       # Astro routes: /, /about, /contact, /lab, /lab/[slug], /404
├── layouts/
│   └── SiteLayout.astro         # HTML shell, metadata, theme init, production analytics
├── app/
│   ├── globals.css              # Self-hosted @font-face, warm ivory/espresso OKLCH tokens, reset
│   ├── page.tsx                 # Home React view and interactive lid inventory
│   ├── HomeHero.module.css      # Proportional lid layout, motion & mobile portrait grid
│   ├── not-found.tsx            # Adhesive residue 404 React view
│   ├── not-found.module.css     # 404 page styles
│   ├── about/page.tsx           # Laptop underside spec chassis + placeholder slots
│   ├── contact/                 # Contact view, copyable email tape, and route CSS
│   └── lab/                     # Lab index, article view, TOC, and route CSS
├── components/
│   ├── AGENTS.md                # Component conventions
│   ├── LidHeader.tsx            # Shared inner-route lid band + clock + Dymo nav
│   ├── LidHeader.module.css
│   ├── DymoButton.tsx           # Embossed Dymo tape nav/action/theme toggle
│   ├── DymoButton.module.css
│   ├── MarkdownRenderer.tsx     # Prose + vinyl code plate with copy button
│   ├── MarkdownRenderer.module.css
│   └── Icons.tsx                # 1-stroke inline SVG arrows and check icons
└── lib/
    ├── blogData.ts              # Published guides & half-peeled draft specs (active content)
    ├── projects.ts              # Curated public repository inventory (PRJ-001..PRJ-006)
    ├── slugify.ts               # Heading slug & TOC extractor
    └── theme.ts                 # Theme store hook + Asia/Dhaka clock hooks
```

## Patterns

1. Keep `CompFrame` fluid across `1280px–1600px` using CSS container queries (`cqw`) and convert cleanly to a 2-column portrait lid collage at `<= 767px`.
2. Draft Lab posts (`isDraft: true`) are rendered as interactive half-peeled buttons and never generate dead `/lab/[slug]` routes.
3. Keep the Lab `?tag=` filter synchronized with the URL using native browser history APIs.
4. Keep all colors, shadows, fonts, and motion tokens in `src/app/globals.css`; components consume `var(--token)` only and respect `prefers-reduced-motion`.
5. Theme and clock state are client-side helpers in `src/lib/theme.ts`; `SiteLayout.astro` applies the stored dark theme synchronously before paint, and `useLidTheme` syncs via `storage` plus a custom `xero-theme-change` event.
6. Active blog content is embedded in `src/lib/blogData.ts`. `content/posts/` is legacy/out-of-sync reference and is not read at runtime; `/lab/[slug]` builds only from `getPublishedPosts()`.

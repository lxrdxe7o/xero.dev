# src/ — Application Source

## Context

Source directory for the xero.dev App Router application. The UI uses "The Lid": a warm ivory enamel laptop lid with die-cut vinyl stickers and embossed Dymo tape controls, switching to a matte espresso lid in dark mode, with calm paper inventory and reading surfaces underneath.

**Parent context:** [AGENTS.md](../AGENTS.md)
**Child context:** [components/AGENTS.md](./components/AGENTS.md)

## Module Layout

```text
src/
├── app/
│   ├── globals.css              # Self-hosted @font-face, warm ivory/espresso OKLCH tokens, reset
│   ├── layout.tsx               # Root layout, metadata, synchronous theme script, prod analytics
│   ├── template.tsx             # Pass-through template
│   ├── loading.tsx              # Minimal vinyl smoothing indicator
│   ├── loading.module.css       # Loading indicator styles
│   ├── not-found.tsx            # Adhesive residue 404 page
│   ├── not-found.module.css     # 404 page styles
│   ├── page.tsx                 # Laptop lid first viewport + below-fold inventory
│   ├── HomeHero.module.css      # Proportional lid layout, motion & mobile portrait grid
│   ├── favicon.ico
│   ├── about/
│   │   ├── page.tsx             # Laptop underside spec chassis + placeholder slots
│   │   └── page.module.css
│   ├── contact/
│   │   ├── page.tsx             # Contact route wrapper
│   │   ├── ContactClient.tsx    # Copyable email tape & GitHub links
│   │   └── page.module.css
│   └── lab/
│       ├── page.tsx             # Lab index route wrapper (Suspense around client index)
│       ├── LabIndexClient.tsx   # Stateful URL `?tag=` filter + draft peel rows
│       ├── page.module.css
│       └── [slug]/
│           ├── page.tsx         # Static article page, TOC, onward & related repo cards
│           ├── ArticleToc.tsx   # Mobile disclosure + desktop sticky TOC
│           └── page.module.css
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
    ├── projects.ts              # Repository inventory (PRJ-001..PRJ-009)
    ├── slugify.ts               # Heading slug & TOC extractor
    └── theme.ts                 # Theme store hook + Asia/Dhaka clock hooks
```

## Patterns

1. Keep `CompFrame` fluid across `1280px–1600px` using CSS container queries (`cqw`) and convert cleanly to a 2-column portrait lid collage at `<= 767px`.
2. Draft Lab posts (`isDraft: true`) are rendered as interactive half-peeled buttons and never generate dead `/lab/[slug]` routes.
3. Wrap `useSearchParams()` in `<Suspense>` inside Server Component pages (`src/app/lab/page.tsx`).
4. Keep all colors, shadows, fonts, and motion tokens in `src/app/globals.css`; components consume `var(--token)` only and respect `prefers-reduced-motion`.
5. Theme and clock state are client-side helpers in `src/lib/theme.ts`; `layout.tsx` applies the stored dark theme synchronously before paint, and `useLidTheme` syncs via `storage` plus a custom `xero-theme-change` event.
6. Active blog content is embedded in `src/lib/blogData.ts`. `content/posts/` is legacy/out-of-sync reference and is not read at runtime; `/lab/[slug]` builds only from `getPublishedPosts()`.

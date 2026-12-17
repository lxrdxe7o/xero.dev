# src/ — Application Source

## Context

Source directory for the xero.dev App Router application.

**Parent context:** [AGENTS.md](../AGENTS.md)
**Child context:** [components/AGENTS.md](./components/AGENTS.md)

## Module Layout

```text
src/
├── app/
│   ├── globals.css              # Self-hosted @font-face & OKLCH design tokens
│   ├── layout.tsx               # Root layout, theme script, analytics
│   ├── template.tsx             # Pass-through template
│   ├── loading.tsx              # Minimal vinyl smoothing indicator
│   ├── not-found.tsx            # Adhesive residue 404 page
│   ├── page.tsx                 # Laptop lid first viewport + below-fold inventory
│   ├── HomeHero.module.css      # Proportional lid layout, motion & mobile portrait grid
│   ├── about/page.tsx           # Laptop underside spec chassis + placeholder slots
│   ├── contact/page.tsx         # Direct email copy & GitHub sticker
│   └── lab/
│       ├── page.tsx             # Lab index route wrapper
│       ├── LabIndexClient.tsx   # Stateful URL `?tag=` filter + draft peel rows
│       └── [slug]/              # Static article pages + sticky TOC
├── components/
│   ├── AGENTS.md                # Component conventions
│   ├── LidHeader.tsx            # Shared inner-route lid top bar + clock + Dymo nav
│   ├── MarkdownRenderer.tsx     # Prose + vinyl code plate with copy button
│   └── Icons.tsx                # 1-stroke inline SVG arrows and check icons
└── lib/
    ├── blogData.ts              # Published guides & half-peeled draft specs
    ├── projects.ts              # Repository inventory (PRJ-001..PRJ-009)
    └── slugify.ts               # Heading slug & TOC extractor
```

## Patterns

1. Keep `CompFrame` fluid across `1280px–1600px` using CSS container queries (`cqw`) and convert cleanly to a 2-column portrait lid collage at `<= 767px`.
2. Draft Lab posts (`isDraft: true`) are rendered as interactive half-peeled buttons and never generate dead `/lab/[slug]` routes.
3. Wrap `useSearchParams()` in `<Suspense>` inside Server Component pages (`src/app/lab/page.tsx`).

# src/ — Application Source

## Context

Source-specific context for the Next.js App Router application. This directory
contains routes, components, hooks, utilities, and global styles.

**Parent context:** [AGENTS.md](../AGENTS.md)
**Child context:** [components/AGENTS.md](./components/AGENTS.md)

## Module Layout

```text
src/
├── app/
│   ├── globals.css              # Design tokens and shared styles
│   ├── layout.tsx               # Root layout, fonts, chrome, analytics
│   ├── template.tsx             # Page transition wrapper
│   ├── loading.tsx              # Loading state
│   ├── not-found.tsx            # 404 state
│   ├── page.tsx                 # Project index (/)
│   ├── about/page.tsx           # About page (/about)
│   ├── contact/page.tsx         # Contact page (/contact)
│   └── lab/
│       ├── page.tsx             # Blog index (/lab)
│       └── [slug]/page.tsx      # Generated article route (/lab/[slug])
├── components/
│   ├── AGENTS.md                # Component-specific conventions
│   ├── effects/                 # Cursor, gear-adjacent, reveal, and progress effects
│   └── sections/                # Composed page sections
├── hooks/
│   ├── useMagnetic.ts
│   ├── useTilt.ts
│   └── useReducedMotion.ts
└── lib/
    └── blogData.ts              # Typed article index and markdown content
```

## Routing

The TabNavigation component exposes four top-level routes:
`/`, `/about`, `/lab`, and `/contact`.

`/lab/[slug]` calls `blogPosts.find()` for the slug and uses
`generateStaticParams()` to generate the known article paths at build time.

## Data

- Blog posts are stored as `BlogPost` objects in `src/lib/blogData.ts`.
- Each post contains `slug`, `title`, `excerpt`, `date`, `tags`, `content`,
  and `readingTime`.
- The current full articles are the first two posts; remaining entries use
  placeholder markdown.
- Projects are a local array in `src/app/page.tsx`.
- The raw markdown files under `content/posts/` are source content but are not
  currently loaded by the App Router data layer.

## Patterns

1. Use the `@/*` alias for source imports.
2. Add `'use client'` only to components that use hooks, state, or browser APIs.
3. Export page metadata from route `page.tsx` files where route metadata applies.
4. Use CSS Modules for reusable component styles and the existing global CSS
   variables for palette, spacing, typography, and layout.
5. Preserve reduced-motion behavior in motion and smooth-scroll components.

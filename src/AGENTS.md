# `src/` — Application Source

Astro owns file-based routing and static generation. React route views provide
interactive page content, including the Lid UI and Meander worlds.

**Parent:** [AGENTS.md](../AGENTS.md)
**Child:** [components/AGENTS.md](./components/AGENTS.md)

## Module Map

```text
src/
├── pages/                       # Astro route wrappers and static guide generation
├── layouts/SiteLayout.astro     # HTML shell, metadata, theme init, analytics
├── app/                         # Guide article view, page styles, and global CSS
├── components/
│   ├── MeanderPortfolio.tsx     # Home world
│   ├── MeanderWorldShell.tsx    # Shared Meander chrome and playback integration
│   ├── MeanderAbout.tsx         # About world
│   ├── MeanderLab.tsx           # Lab index world
│   ├── MeanderGuidePrelude.tsx  # Guide intro world
│   ├── MeanderContact.tsx       # Contact world
│   └── MeanderNotFound.tsx      # Custom 404 world
└── lib/
    ├── meander-engine.js        # Shared scroll-linked world engine
    ├── guideWorlds.ts           # Guide slug to world media map
    ├── blogData.ts              # Active guide content and draft state
    ├── projects.ts              # Curated public repository inventory
    ├── slugify.ts               # Heading slug and TOC extraction
    └── theme.ts                 # Theme and Asia/Dhaka clock helpers
```

## Patterns

1. Astro route files compose React views; keep route metadata, preload links,
   and rendered component aligned.
2. Reuse `MeanderWorldShell` and `src/lib/meander-engine.js` for configured
   worlds. Store route posters and clips under `public/meander/assets/`.
3. Keep published guide-to-world mappings in `src/lib/guideWorlds.ts`; guide
   content and draft state remain in `src/lib/blogData.ts`.
4. Draft Lab posts remain non-routable teasers. Only `getPublishedPosts()`
   generates `/lab/[slug]` pages.
5. Keep the Lab `?tag=` filter synchronized with the URL.
6. Preserve native scrolling and provide still-image behavior for
   `prefers-reduced-motion`; do not introduce scroll hijacking.
7. Keep color, shadow, font, and motion tokens in `src/app/globals.css`, and
   consume them from CSS Modules.
8. `content/posts/` is legacy reference content and is not read at runtime.

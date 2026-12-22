# `src/components/` — React Components

This directory contains shared Lid controls and route-level Meander views.
Astro renders these React components through `@astrojs/react`.

**Parent:** [src/AGENTS.md](../AGENTS.md)

## Component Inventory

| Component | Purpose |
| --- | --- |
| `MeanderPortfolio` | Home world and home inventory |
| `MeanderWorldShell` | Shared world chrome and engine lifecycle |
| `MeanderAbout` | About route world |
| `MeanderLab` | Lab index world, filters, and draft teasers |
| `MeanderGuidePrelude` | Guide world intro before the article |
| `MeanderContact` | Contact route world and copy action |
| `MeanderNotFound` | Custom 404 world |
| `LidHeader`, `DymoButton` | Lid navigation, theme, and action controls |
| `MarkdownRenderer` | Guide prose, code plates, and copy control |
| `Icons` | Shared inline SVG icons |

## Patterns

1. Keep component styles co-located in `.module.css` files and consume shared
   design tokens from `src/app/globals.css`.
2. Keep Meander route media/configuration in the route component or its
   dedicated data module; use `MeanderWorldShell` for shared playback UI.
3. Clean up engine instances and browser event listeners when components
   unmount.
4. Keep keyboard interactions, visible focus, touch targets, and
   `prefers-reduced-motion` behavior equivalent to pointer interactions.
5. Hydrate browser-only state without changing the server-rendered initial
   content unexpectedly.

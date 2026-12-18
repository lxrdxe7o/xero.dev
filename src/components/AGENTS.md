# src/components/ — Component Library

## Context

Shared React components for inner routes and rich article rendering in "The Lid" visual system. Astro uses its React integration to server-render these components and hydrate interactive pages.

**Parent context:** [AGENTS.md](../AGENTS.md)

## Component Inventory

| Component | File | Purpose |
| --- | --- | --- |
| `LidHeader` | `LidHeader.tsx` | Inner-route warm ivory/espresso lid band, `lxrdxe7o.dev` logo, live Dhaka BST clock, Dymo tape nav & theme toggle |
| `DymoButton` | `DymoButton.tsx` | Hand-cut PVC Dymo tape button with embossed glyph relief, feed-roller crimps, peel-tab lift, and mechanical toggle reel |
| `MarkdownRenderer` | `MarkdownRenderer.tsx` | Markdown prose (`Hubot Sans` display/headings with IDs) and vinyl-black code plates with Dymo `COPY` button |
| `Icons` | `Icons.tsx` | Consistent 1-stroke SVG arrow and checkmark icons (`ArrowRightIcon`, `ArrowLeftIcon`, `ArrowUpRightIcon`, `CheckIcon`) |

## Patterns

1. Co-located `.module.css` using only `src/app/globals.css` custom properties.
2. Client components mark `'use client'` and synchronize theme changes across `document.documentElement[data-theme]`, `localStorage('theme')`, and `'xero-theme-change'` events.
3. Hydrate time/browser-only values cleanly after mount so SSR matches client initial render without hydration errors.

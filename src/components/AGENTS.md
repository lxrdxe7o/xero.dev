# src/components/ — Component Library

## Context

Shared UI components for the archival technical-brutalist interface.

**Parent context:** [AGENTS.md](../AGENTS.md)

## Component Inventory

### Chrome and Layout

| Component | File | Purpose |
| --- | --- | --- |
| `Sidebar` | `Sidebar.tsx` | Desktop/mobile technical-stat panel |
| `TabNavigation` | `TabNavigation.tsx` | Route tabs and persisted theme toggle |
| `BackgroundGears` | `BackgroundGears.tsx` | GSAP-driven decorative gear system |
| `SmoothScroll` | `SmoothScroll.tsx` | Lenis wrapper for `.scroll-area` |

### Content and Controls

| Component | File | Purpose |
| --- | --- | --- |
| `BlogCard` | `BlogCard.tsx` | Lab post card |
| `FolderCard` | `FolderCard.tsx` | Project index card |
| `Folder` | `Folder.tsx` | Folder-style content container |
| `Stamp` | `Stamp.tsx` | Archival stamp label |
| `MarkdownRenderer` | `MarkdownRenderer.tsx` | Markdown-to-React rendering |

### Effects

| Component | File | Purpose |
| --- | --- | --- |
| `CustomCursor` | `effects/CustomCursor.tsx` | Desktop cursor follower |
| `ScrollProgressBar` | `effects/ScrollProgressBar.tsx` | Reading progress indicator |
| `InkBlot` | `effects/InkBlot.tsx` | Decorative ink effect |
| `TextScramble` | `effects/TextScramble.tsx` | Mount-triggered scramble reveal |
| `StaggeredGrid` | `effects/StaggeredGrid.tsx` | Staggered child reveal |
| `SectionDivider` | `effects/SectionDivider.tsx` | Stamp or line section separator |

### Sections

| Component | File | Purpose |
| --- | --- | --- |
| `DocumentReel` | `sections/DocumentReel.tsx` | Home-page evidence/document reel |

## Hooks

| Hook | File | Purpose |
| --- | --- | --- |
| `useMagnetic` | `../hooks/useMagnetic.ts` | Magnetic pointer-following transform |
| `useTilt` | `../hooks/useTilt.ts` | 3D pointer tilt transform |
| `useReducedMotion` | `../hooks/useReducedMotion.ts` | Match `prefers-reduced-motion` |

## Patterns

1. Use a co-located CSS Module for reusable component visuals.
2. Reference `globals.css` custom properties for palette, spacing, and typography.
3. Keep browser and animation logic in components with `'use client'`.
4. Use direct imports with `@/components/...`; do not maintain barrel exports.
5. Use semantic props and typed interfaces for shared components.
6. Protect motion-heavy components with `useReducedMotion` where applicable.

## Constraints

- The custom cursor is desktop-only and must not interfere with touch devices.
- Lenis should wrap the `.scroll-area` element, not the document viewport.
- Background gears listen to `.scroll-area` scroll and resize events.
- Theme state is persisted in `localStorage('theme')` and applied through
  `data-theme` on `<html>`.
- Keep visual colors and dimensions tied to CSS custom properties.

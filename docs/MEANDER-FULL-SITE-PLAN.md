# xero.dev — Full-Site Meander 3D Worlds Implementation Plan

**Status:** Assets Generated, Encoded & Stage-1 QA Passed (`5/5` routes PASS) — Ready for Code Implementation
**Worktree:** `/home/lxrdxe7o/Dev/Personal/xero.dev-meander` (branch `feat/meander-3d-world`)
**Scope:** Complete engineering specification to wire all newly generated `1920x1080` scroll-scrubbed 3D worlds and `2K` editorial miniatures across `/about`, `/lab`, `/lab/[slug]` (`4` published guides), `/contact`, `/404`, and shared project/draft cards — while keeping the existing `/` homepage world untouched.

---

## 1. Executive Summary & Flow Credit Accounting

### Visual System & Camera Architecture
- **Art Direction:** Soft matte clay isometric dioramas floating on plain warm ivory `#F5F1E8` (`--meander-canvas-ivory: oklch(0.957 0.012 87)`), unified with the existing `/` homepage world (`lid`, `hyprland`, `krakenvim`, `rustbench`, `finale`).
- **Camera Architecture:**
  - **Multi-scene routes (`/about`, `/lab`, `/contact`):** **Architecture B** ("Fly through the world") — `8.00 s` scene dives alternating with `5.00 s` frame-locked aerial connectors pulled straight from extracted rendered dive seam frames (`meander-work/full-site/seams/`).
  - **Single-dive reading/utility routes (`/lab/[slug]` × `4`, `/404`):** Standalone **`10.00 s`** signature dive heroes (sitting right at Omni 1.2 Flash's 10 s free-1080p ceiling), handing off cleanly over the machined hinge rim into calm `--ground-paper` (`68ch` `Hubot Sans` reading paper) on `/lab/[slug]`.
- **Desktop + Mobile Strategy:** Desktop `16:9` (`1920x1080` H.264 `yuv420p` silent `.mp4` + `1800x1012` `.webp` posters). On narrow/touch viewports (`max-width: 860px` / coarse pointer), `src/lib/meander-engine.js` automatically applies responsive phone handling and gracefully degrades to crisp `1800x1012` WebP posters under `prefers-reduced-motion: reduce`.

### Live Flow Credit Accounting (`xero.dev Full-Site Meander`)
- **Flow Project:** `https://flow.google.com/project/8f8b654a-885d-49c2-9bf1-16fb33406bb0`
- **Starting Balance:** `855 credits`
- **Verified Live Quotes (`Omni 1.2 Flash`, `720p` + free `1080p` upscale at `<= 10 s`):**
  - `8 s` dive = `24 cr` (`00e223c8`)
  - `10 s` standalone hero dive = `30 cr` (`ce976e68`)
  - `5 s` aerial connector = `15 cr` (`a055fd8c`)
  - Nano Banana 3 `2K upscaled` stills (`16:9` & `1:1`) = `0 cr`
- **Final Spend Breakdown:**
  - `26` free 2K stills (`17` scene stills + `3` draft teasers + `6` project badges): **`0 cr`**
  - `17` base dives (`12 × 8 s @ 24` + `5 × 10 s @ 30`): **`438 cr`**
  - `2` stabilized dive QA re-rolls (`lab-drafts` v2 `24 cr` + `about-chassis` v2 `24 cr`): **`48 cr`**
  - `9` base aerial connectors (`9 × 5 s @ 15`): **`135 cr`**
  - `7` aerial connector QA re-rolls (`lab-conn1..3` / `about-conn1..2` upgrades to clean pull-up-then-pan flights): **`105 cr`**
  - **Total New Credits Spent:** **`726 cr`** (within approved `726 cr` revised cap; **`129 cr` remaining** in Flow; complete job log in [build-log.md](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/meander-work/build-log.md)).

### Watermark & AI-Content Disclosure Notes
- Every Flow video carries a subtle four-point sparkle watermark in the bottom-right corner (`~71 px` at `1080p`) plus Google's invisible SynthID mark.
- Because the bottom-right fixed navigation dock (`MeanderPortfolio.module.css` `.siteDock`) and telemetry bar (`.telemetryBar`) sit at bottom-right on desktop, most of the corner is visually anchored cleanly; do not apply heavy CSS scale crops that clip diorama margins.
- Add a quiet, honest colophon / disclosure note (e.g., inside the World Inventory Drawer subtitle or footer: `"3D clay worlds rendered via Google Flow"`), consistent with `PRODUCT.md`'s commitment to authenticity.

---

## 2. Complete Generated Asset Manifest

All **26 encoded `.mp4` clips** (`179.98 MB` total) and **35 `.webp` files** (`3.20 MB` total) live under route subdirectories of `public/meander/assets/`. Existing `/` homepage assets directly under `public/meander/assets/*.webp` and `public/meander/assets/vid/*.mp4` were **not** modified.

Every `.mp4` clip was encoded uniformly with `prepare-assets.mjs encode-desktop` (`libopenh264`, H.264 `yuv420p`, `1920x1080`, `24 fps`, `nb_streams: 1` / zero audio streams, short GOP, `+faststart`, light sharpen) and verified by `meander-qa` (`5/5` routes PASS).

### 2.1 `/about` — Arch B World (4 Dives + 3 Connectors = 7 Clips, 7 WebPs)

| Type | URL | Dimensions | Duration | Size | QA Status |
|---|---|---|---:|---:|---|
| Dive 1 | `/meander/assets/about/vid/about-dhaka.mp4` | `1920x1080` | `8.00 s` | `7.62 MB` | PASS |
| Conn 1 | `/meander/assets/about/vid/conn1.mp4` | `1920x1080` | `5.00 s` | `4.61 MB` | PASS (v2) |
| Dive 2 | `/meander/assets/about/vid/about-chassis.mp4` | `1920x1080` | `8.00 s` | `7.54 MB` | PASS (v2) |
| Conn 2 | `/meander/assets/about/vid/conn2.mp4` | `1920x1080` | `5.00 s` | `4.66 MB` | PASS (v3) |
| Dive 3 | `/meander/assets/about/vid/about-skills.mp4` | `1920x1080` | `8.00 s` | `7.61 MB` | PASS |
| Conn 3 | `/meander/assets/about/vid/conn3.mp4` | `1920x1080` | `5.00 s` | `4.53 MB` | PASS (v2) |
| Dive 4 | `/meander/assets/about/vid/about-timeline.mp4` | `1920x1080` | `8.00 s` | `7.32 MB` | PASS |
| Posters | `/meander/assets/about/{about-dhaka,about-chassis,about-skills,about-timeline,conn1,conn2,conn3}.webp` | `1800x1012` | — | `61.6–178.7 KB` | PASS (`6/6` seams) |

### 2.2 `/lab` — Arch B World (5 Dives + 4 Connectors = 9 Clips, 9 WebPs)

| Type | URL | Dimensions | Duration | Size | QA Status |
|---|---|---|---:|---:|---|
| Dive 1 | `/meander/assets/lab/vid/lab-atrium.mp4` | `1920x1080` | `8.00 s` | `7.55 MB` | PASS |
| Conn 1 | `/meander/assets/lab/vid/conn1.mp4` | `1920x1080` | `5.00 s` | `4.67 MB` | PASS (v2) |
| Dive 2 | `/meander/assets/lab/vid/lab-dotfiles.mp4` | `1920x1080` | `8.00 s` | `7.60 MB` | PASS |
| Conn 2 | `/meander/assets/lab/vid/conn2.mp4` | `1920x1080` | `5.00 s` | `4.83 MB` | PASS (v2) |
| Dive 3 | `/meander/assets/lab/vid/lab-krakenvim.mp4` | `1920x1080` | `8.00 s` | `7.59 MB` | PASS |
| Conn 3 | `/meander/assets/lab/vid/conn3.mp4` | `1920x1080` | `5.00 s` | `4.78 MB` | PASS (v2) |
| Dive 4 | `/meander/assets/lab/vid/lab-rust-tuis.mp4` | `1920x1080` | `8.00 s` | `7.57 MB` | PASS |
| Conn 4 | `/meander/assets/lab/vid/conn4.mp4` | `1920x1080` | `5.00 s` | `4.56 MB` | PASS |
| Dive 5 | `/meander/assets/lab/vid/lab-drafts.mp4` | `1920x1080` | `8.00 s` | `7.59 MB` | PASS (v2) |
| Posters | `/meander/assets/lab/{lab-atrium,lab-dotfiles,lab-krakenvim,lab-rust-tuis,lab-drafts,conn1,conn2,conn3,conn4}.webp` | `1800x1012` | — | `64.3–190.7 KB` | PASS (`8/8` seams) |

### 2.3 `/lab/[slug]` — 4 Standalone Guide Hero Dives (4 Clips, 4 WebPs)

| Guide Slug (`src/lib/blogData.ts`) | Video URL | Poster URL (`1800x1012`) | Duration | Video Size | Poster Size | QA Status |
|---|---|---|---:|---:|---:|---|
| `arch-linux-hyprland-dotfiles` (`LAB-002`) | `/meander/assets/guides/vid/guide-arch-hyprland.mp4` | `/meander/assets/guides/guide-arch-hyprland.webp` | `10.00 s` | `9.50 MB` | `72.7 KB` | PASS |
| `my-neovim-setup` (`LAB-001`) | `/meander/assets/guides/vid/guide-krakenvim.mp4` | `/meander/assets/guides/guide-krakenvim.webp` | `10.00 s` | `9.79 MB` | `93.9 KB` | PASS |
| `nullwave-cli-spotify-tui` (`LAB-003`) | `/meander/assets/guides/vid/guide-nullwave.mp4` | `/meander/assets/guides/guide-nullwave.webp` | `10.00 s` | `9.49 MB` | `68.8 KB` | PASS |
| `hachi-asus-linux-tui` (`LAB-004`) | `/meander/assets/guides/vid/guide-hachi.mp4` | `/meander/assets/guides/guide-hachi.webp` | `10.00 s` | `9.45 MB` | `66.4 KB` | PASS |

### 2.4 `/contact` — Arch B World (3 Dives + 2 Connectors = 5 Clips, 5 WebPs)

| Type | URL | Dimensions | Duration | Size | QA Status |
|---|---|---|---:|---:|---|
| Dive 1 | `/meander/assets/contact/vid/contact-tower.mp4` | `1920x1080` | `8.00 s` | `7.59 MB` | PASS |
| Conn 1 | `/meander/assets/contact/vid/conn1.mp4` | `1920x1080` | `5.00 s` | `4.38 MB` | PASS |
| Dive 2 | `/meander/assets/contact/vid/contact-press.mp4` | `1920x1080` | `8.00 s` | `7.56 MB` | PASS |
| Conn 2 | `/meander/assets/contact/vid/conn2.mp4` | `1920x1080` | `5.00 s` | `4.72 MB` | PASS |
| Dive 3 | `/meander/assets/contact/vid/contact-dispatch.mp4` | `1920x1080` | `8.00 s` | `7.49 MB` | PASS |
| Posters | `/meander/assets/contact/{contact-tower,contact-press,contact-dispatch,conn1,conn2}.webp` | `1800x1012` | — | `35.3–155.1 KB` | PASS (`4/4` seams) |

### 2.5 `/404` — Standalone Signature Dive (1 Clip, 1 WebP)

| Type | URL | Dimensions | Duration | Size | QA Status |
|---|---|---|---:|---:|---|
| Dive 1 | `/meander/assets/notfound/vid/notfound-peeled.mp4` | `1920x1080` | `10.00 s` | `9.37 MB` | PASS |
| Poster | `/meander/assets/notfound/notfound-peeled.webp` | `1800x1012` | — | `31.2 KB` | PASS |

### 2.6 Editorial 2K Miniatures — Draft Teasers & Project Badges (9 WebPs, 0 Video Credits)

| Asset | URL | Dimensions | Size | Intended Mapping |
|---|---|---|---:|---|
| Draft `LAB-005` | `/meander/assets/editorial/draft-xero-shell.webp` | `1800x1012` | `81.5 KB` | `xero-shell-quickshell-wayland` (`isDraft: true`) |
| Draft `LAB-006` | `/meander/assets/editorial/draft-deaddrop.webp` | `1800x1012` | `58.8 KB` | `deaddrop-client-side-encryption` (`isDraft: true`) |
| Draft `LAB-007` | `/meander/assets/editorial/draft-astro-migration.webp` | `1800x1012` | `77.9 KB` | `xero-dev-next-to-astro` (`isDraft: true`) |
| Badge `PRJ-001` | `/meander/assets/editorial/prj-hachi.webp` | `1800x1800` | `103.1 KB` | `hachi` (`src/lib/projects.ts`) |
| Badge `PRJ-002` | `/meander/assets/editorial/prj-nullwave.webp` | `1800x1800` | `69.2 KB` | `nullwave-cli` (`src/lib/projects.ts`) |
| Badge `PRJ-003` | `/meander/assets/editorial/prj-krakenvim.webp` | `1800x1800` | `79.3 KB` | `KrakenVim` (`src/lib/projects.ts`) |
| Badge `PRJ-004` | `/meander/assets/editorial/prj-dotfiles.webp` | `1800x1800` | `89.0 KB` | `dotfiles` (`src/lib/projects.ts`) |
| Badge `PRJ-005` | `/meander/assets/editorial/prj-xero-shell.webp` | `1800x1800` | `75.5 KB` | `xero-shell` (`src/lib/projects.ts`) |
| Badge `PRJ-006` | `/meander/assets/editorial/prj-deaddrop.webp` | `1800x1800` | `64.2 KB` | `DeadDrop` (`src/lib/projects.ts`) |

---

## 3. Shared Architecture & Engine Reuse (`src/lib/meander-engine.js`)

### 3.1 Keep `/` Unbroken While Extracting Reusable Chrome
Currently [MeanderPortfolio.tsx](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/components/MeanderPortfolio.tsx) embeds the telemetry bar (`.telemetryBar`), bottom-right dock (`.siteDock`), keyboard shortcuts (`1–N`, `ArrowDown/Up`, `j/k`, `Escape`), and World Inventory Drawer (`#world-inventory-drawer`) directly alongside the `/` homepage `SECTIONS`.

To eliminate duplication across `/`, `/about`, `/lab`, `/contact`, and `/404`:
1. **Extract `src/components/MeanderWorldShell.tsx`** (reusing [MeanderPortfolio.module.css](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/components/MeanderPortfolio.module.css)):
   - Props:
     - `sections: MeanderSection[]`
     - `connectors?: Array<string | null>`
     - `connectorStills?: Array<string | null>`
     - `activeRoute: '/' | '/about' | '/lab' | '/contact' | '/404'`
     - `cta: MeanderLink` (e.g., `{ label: 'Read The Lab', href: '/lab' }`)
     - `hint?: string` (default `'scroll to fly in'`)
     - `diveScroll?: number`, `connScroll?: number`, `crossfade?: number`
     - `renderOverlay?: (state: MeanderState, instance: MeanderInstance | null) => ReactNode` (for route-specific interactive controls like `/lab` tag filters, `/contact` copy-email tape, or `/about` specs drawer/cards)
   - Handles `mountMeander(el, ...)` in `useEffect` and **always calls `world.destroy()`** in cleanup so Blob URLs, `AbortController` fetches, `requestAnimationFrame`, and listeners are cleanly torn down on unmount.
   - Keyboard shortcuts dynamically adapt `1..sections.length` to the active route's scene count.
   - Bottom-right dock marks the `activeRoute` link (`aria-current="page"`) while keeping `Index`, `Home` (`/`), `Lab`, `About`, `Contact`, and `GitHub` reachable from every world page (`>= 44px` tap targets on mobile).
   - World Inventory Drawer displays:
     1. Current route's scene jump chips (`01..0N`)
     2. Cross-site world switcher (`Home /`, `About`, `The Lab`, `Contact`)
     3. Curated `projects` (`PRJ-001..006`) rendered with their new `48×48` 2K diorama badges (`public/meander/assets/editorial/prj-*.webp`)
     4. `blogPosts` (`LAB-001..007`), keeping `isDraft: true` entries non-routable.

2. **Create `src/components/MeanderGuidePrelude.tsx`** (for `/lab/[slug]` reading-first articles):
   - Renders a pinned, bounded-height scroll-scrubbed Meander stage (`sections: [singleGuideSection]`, `connectors: []`, `nav: false`, `diveScroll: 1.35`, `linger: 0.2`) directly above a machined hinge rim (`.hingeRim` from [LidHeader.module.css](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/components/LidHeader.module.css)) that cleanly hands off into the standard `--ground-paper` article sheet (`BlogPostPage`).
   - Includes a prominent **"SKIP TO GUIDE ↓"** safety-orange Dymo button (`min-height: 44px` mobile) that smooth-scrolls (or jumps immediately under reduced motion) directly to `#article-sheet`, honoring `PRODUCT.md` Principle #1 ("a Lab post must be the best-reading page on the site").
   - Note: check `meander-engine.js` `injectCSS()` before implementation — `mountMeander` currently attaches fixed/sticky `.meander-stage` inside `container`. For `MeanderGuidePrelude`, pass a dedicated bounded wrapper (`height` computed by `layout()`, `position: relative; overflow-x: clip`) and ensure `.meander-stage` is scoped or `position: sticky; top: 0; height: 100svh` so scrolling past the `1.35×` prelude naturally uncovers `#article-sheet` below it with zero overlap!

### 3.2 Theme, Tokens & LCP Preloading
- **Zero Hardcoded Colors:** All new styles live in CSS Modules using existing OKLCH custom properties from [globals.css](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/app/globals.css) (`--meander-canvas-ivory`, `--vinyl-orange`, `--vinyl-cobalt`, `--vinyl-crimson`, `--dymo-black`, `--ground-paper`, `--sticker-ink`).
- **Canvas & Paper Split:**
  - Full-world routes (`/`, `/about`, `/lab`, `/contact`, `/404`) lock `<html:has(.meander-root)>` to `--meander-canvas-ivory` (`#F5F1E8`) so the floating clay islands dissolve invisibly into the viewport background.
  - `/lab/[slug]` keeps `--ground-paper` (`oklch(0.968 0.015 86)` light / `oklch(0.18 0.011 66)` dark) for the `#article-sheet` below the machined hinge rim, preserving dark/light theme legibility in `MarkdownRenderer` and `ArticleToc`! (Scope the `#F5F1E8` lock in `globals.css` with `:not(:has(.guide-reading-page))` or scope `.meander-prelude-wrap` background to `--meander-canvas-ivory` directly.)
- **LCP Image Preload:** Every Astro route file (`about.astro`, `lab/index.astro`, `lab/[slug].astro`, `contact.astro`, `404.astro`) injects:
  ```astro
  <link slot="head" rel="preload" as="image" href={firstPosterWebp} fetchpriority="high" />
  ```

---

## 4. Per-Route Implementation Specifications

### 4.1 `/about` — `src/pages/about.astro` + `src/components/MeanderAbout.tsx`
- **Preload:** `/meander/assets/about/about-dhaka.webp`
- **CTA:** `{ label: 'Read The Lab', href: '/lab' }` · **Hint:** `'scroll to inspect'`
- **`SECTIONS` (`4` scenes, Arch B with `connectors: ['/meander/assets/about/vid/conn1.mp4', '.../conn2.mp4', '.../conn3.mp4']`, `connectorStills: ['.../conn1.webp', '.../conn2.webp', '.../conn3.webp']`):**
  1. `id: 'about-dhaka'`, `label: 'Dhaka'`, `still: '/meander/assets/about/about-dhaka.webp'`, `clip: '/meander/assets/about/vid/about-dhaka.mp4'`, `scroll: 1.45`, `linger: 0.25`, `accent: 'var(--meander-accent-lid)'`, `badge: '01 // DHAKA'`, `eyebrow: 'DHAKA, BD // LINUX WORKSHOP'`, `title: "Hey, I'm Ishrak."`, `body: "I'm Ishraful Haque (xero), an Arch Linux and Hyprland enthusiast in Dhaka building Rust TUIs, QML shells, and reproducible setups."`, `tags: ['Ishraful Haque', 'xero', 'Dhaka']`, `cards: [{ label: 'GitHub · lxrdxe7o', meta: 'Public repositories', href: 'https://github.com/lxrdxe7o', badge: 'GH', external: true }, { label: 'LinkedIn', meta: 'ishrafulhaque', href: 'https://www.linkedin.com/in/ishrafulhaque', badge: 'IN', external: true }]`
  2. `id: 'about-chassis'`, `label: 'Chassis'`, `still: '/meander/assets/about/about-chassis.webp'`, `clip: '/meander/assets/about/vid/about-chassis.mp4'`, `scroll: 1.45`, `linger: 0.2`, `accent: 'var(--meander-accent-krakenvim)'`, `badge: 'MODEL // XE7O'`, `eyebrow: 'SYS // REGULATORY COMPLIANCE PLATE'`, `title: 'Arch, Hyprland & KrakenVim.'`, `body: 'Daily driver spec: Arch Linux on Wayland with Hyprland, pure-Lua KrakenVim editor, and Zsh + Tmux + custom scripts.'`, `tags: ['Arch Linux', 'Hyprland', 'Zsh + Tmux']`, `cards: [{ label: 'dotfiles', meta: 'GNU Stow environment', href: 'https://github.com/lxrdxe7o/dotfiles', badge: 'PRJ-004', external: true }, { label: 'KrakenVim Press', meta: 'Field manual', href: 'https://lxrdxe7o.github.io/KrakenVim-Press/', badge: 'DOCS', external: true }]`
  3. `id: 'about-skills'`, `label: 'Skills'`, `still: '/meander/assets/about/about-skills.webp'`, `clip: '/meander/assets/about/vid/about-skills.mp4'`, `scroll: 1.35`, `accent: 'var(--meander-accent-hyprland)'`, `badge: 'STACK // SLOTS'`, `eyebrow: 'SKILLS & TOOLING [ PLACEHOLDER // UPDATE LATER ]'`, `title: 'Systems, Rust & open slots.'`, `body: 'Slot 02 Linux & systems (Arch, Hyprland, Neovim) is active; Slot 01 languages and Slot 03 web tooling remain staged for later updates.'`, `tags: ['Rust + Ratatui', 'QML', 'Slot 01 & 03: Update Later']`
  4. `id: 'about-timeline'`, `label: 'Timeline'`, `still: '/meander/assets/about/about-timeline.webp'`, `clip: '/meander/assets/about/vid/about-timeline.mp4'`, `scroll: 1.55`, `linger: 0.3`, `accent: 'var(--meander-accent-rustbench)'`, `badge: '2026 // LOG'`, `eyebrow: 'TIMELINE LOG [ PLACEHOLDER // UPDATE LATER ]'`, `title: '2026 releases & next stops.'`, `body: '2026: published xero.dev dotfiles, KrakenVim guides, Nullwave, Hachi, and KrakenVim Press — additional timeline slots reserved.'`, `tags: ['2026 Releases', 'Slots: Update Later']`, `cta: { primary: { label: 'Read The Lab', href: '/lab' }, secondary: { label: 'Say Hi', href: '/contact' } }`
- **Interactive Spec Sheet Drawer / Overlay:** Include a toggleable **"Hardware Plate & Photo"** button inside `renderOverlay` (or inside an About Spec section in the drawer) that displays `/images/IMG_7106.JPG` (`130×130`), the 6 `REGULATED_SPECS` key/value pairs from [about/page.tsx](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/app/about/page.tsx), `mailto:ishrak7106@gmail.com`, and the verbatim `[ PLACEHOLDER // UPDATE LATER ]` Skills & Timeline lists so zero existing information from `/about` is lost!

### 4.2 `/lab` — `src/pages/lab/index.astro` + `src/components/MeanderLab.tsx`
- **Preload:** `/meander/assets/lab/lab-atrium.webp`
- **CTA:** `{ label: 'Filter Guides', href: '#lab-catalog' }` (or opens the interactive `?tag=` Lab Catalog drawer/panel) · **Hint:** `'scroll to explore guides'`
- **`SECTIONS` (`5` scenes, Arch B with `connectors: conn1..4.mp4`, `connectorStills: conn1..4.webp`):**
  1. `id: 'lab-atrium'`, `label: 'Atrium'`, `still: '/meander/assets/lab/lab-atrium.webp'`, `clip: '/meander/assets/lab/vid/lab-atrium.mp4'`, `scroll: 1.4`, `linger: 0.22`, `badge: 'LAB // INDEX'`, `eyebrow: 'FIELD NOTES & RICING GUIDES'`, `title: 'Four live guides, three drafts.'`, `body: 'Step-by-step reproducible setups for Arch + Hyprland, KrakenVim, Nullwave, and Hachi, plus half-peeled drafts in progress.'`, `tags: ['4 Published', '3 Staged Drafts']`
  2. `id: 'lab-dotfiles'`, `label: 'Arch + Hyprland'`, `still: '/meander/assets/lab/lab-dotfiles.webp'`, `clip: '/meander/assets/lab/vid/lab-dotfiles.mp4'`, `scroll: 1.35`, `accent: 'var(--meander-accent-hyprland)'`, `badge: 'LAB-002 // NEW'`, `eyebrow: '2026-01-18 // ARCH LINUX & HYPRLAND'`, `title: "Xero's Dotfiles on Arch Linux."`, `body: 'Full directory tree, pacman & AUR packages, GNU Stow symlinks, Waybar, Rofi, SwayNC, Kitty, and Zsh setup.'`, `tags: ['arch-linux', 'hyprland', 'dotfiles']`, `cards: [{ label: 'Read LAB-002 Guide', meta: 'Published guide', href: '/lab/arch-linux-hyprland-dotfiles', badge: 'READ' }, { label: 'dotfiles repo', meta: 'github.com/lxrdxe7o/dotfiles', href: 'https://github.com/lxrdxe7o/dotfiles', badge: 'PRJ-004', external: true }]`
  3. `id: 'lab-krakenvim'`, `label: 'KrakenVim'`, `still: '/meander/assets/lab/lab-krakenvim.webp'`, `clip: '/meander/assets/lab/vid/lab-krakenvim.mp4'`, `scroll: 1.35`, `accent: 'var(--meander-accent-krakenvim)'`, `badge: 'LAB-001'`, `eyebrow: '2026-01-15 // NEOVIM & LUA'`, `title: 'KrakenVim: Zero to IDE.'`, `body: '81 lazy-loaded plugins, 232 keymaps, 14 language servers, DAP debugging, 15 themes, and a 93.54ms cold boot.'`, `tags: ['neovim', 'lua', 'tools']`, `cards: [{ label: 'Read LAB-001 Guide', meta: 'Published guide', href: '/lab/my-neovim-setup', badge: 'READ' }, { label: 'KrakenVim Press', meta: 'Documentation site', href: 'https://lxrdxe7o.github.io/KrakenVim-Press/', badge: 'DOCS', external: true }]`
  4. `id: 'lab-rust-tuis'`, `label: 'Rust TUIs'`, `still: '/meander/assets/lab/lab-rust-tuis.webp'`, `clip: '/meander/assets/lab/vid/lab-rust-tuis.mp4'`, `scroll: 1.4`, `accent: 'var(--meander-accent-rustbench)'`, `badge: 'LAB-003 · LAB-004'`, `eyebrow: '2026-12-19 // RUST & RATATUI'`, `title: 'Nullwave & Hachi field notes.'`, `body: 'Single-binary Spotify TUI over Soloist alongside a 60 FPS D-Bus ASUS Linux control center with audio FFT telemetry.'`, `tags: ['rust', 'ratatui', 'spotify', 'asus']`, `cards: [{ label: 'Nullwave Guide (LAB-003)', meta: 'Soloist TUI & CLI', href: '/lab/nullwave-cli-spotify-tui', badge: 'READ' }, { label: 'Hachi Guide (LAB-004)', meta: 'ASUS Linux control', href: '/lab/hachi-asus-linux-tui', badge: 'READ' }]`
  5. `id: 'lab-drafts'`, `label: 'Drafts'`, `still: '/meander/assets/lab/lab-drafts.webp'`, `clip: '/meander/assets/lab/vid/lab-drafts.mp4'`, `scroll: 1.5`, `linger: 0.25`, `accent: 'var(--meander-accent-lid)'`, `badge: 'COMING SOON'`, `eyebrow: 'LAB-005 · LAB-006 · LAB-007'`, `title: 'Half-peeled drafts curing on bench.'`, `body: 'xero-shell QML shell, DeadDrop ChaCha20-Poly1305 encryption, and Next-to-Astro migration notes — partial peel only, no dead routes.'`, `tags: ['DRAFT // STAGED', 'No dead routes']`
- **Interactive `?tag=` Catalog & Draft Peel:**
  - Preserve all tag filtering logic from [LabIndexClient.tsx](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/app/lab/LabIndexClient.tsx) (`?tag=` query sync via `window.history.replaceState` + `popstate`, `aria-pressed`) inside an accessible **"Catalog & Filters"** overlay drawer / floating strip triggered from the Atrium or dock.
  - Render the 3 `isDraft: true` entries (`LAB-005..007`) as interactive half-peeled `<button aria-expanded={peeled} data-peeled={peeled}>` cards displaying their dedicated editorial stills (`/meander/assets/editorial/draft-xero-shell.webp`, `draft-deaddrop.webp`, `draft-astro-migration.webp`) when peeled — **never** creating `<a href>` dead routes.

### 4.3 `/lab/[slug]` — `src/pages/lab/[slug].astro` + `src/app/lab/[slug]/page.tsx` + `MeanderGuidePrelude.tsx`
- **Map `post.slug` → Guide Asset (`src/lib/guideWorlds.ts` helper):**
  - `'arch-linux-hyprland-dotfiles'` → `guide-arch-hyprland.{mp4,webp}`, accent `var(--meander-accent-hyprland)`
  - `'my-neovim-setup'` → `guide-krakenvim.{mp4,webp}`, accent `var(--meander-accent-krakenvim)`
  - `'nullwave-cli-spotify-tui'` → `guide-nullwave.{mp4,webp}`, accent `var(--meander-accent-rustbench)`
  - `'hachi-asus-linux-tui'` → `guide-hachi.{mp4,webp}`, accent `var(--meander-accent-lid)`
- **Preload:** `guideWorlds[post.slug].still` in `src/pages/lab/[slug].astro`.
- **Reading-First Flow:**
  1. Top of page: `LidHeader` (or compact floating top bar) + `MeanderGuidePrelude` (`10.00 s` scroll-scrubbed dive of the guide's diorama on `#F5F1E8` ivory, displaying `post.assetId`, `post.title`, `post.date`, `post.readingTime`, `#tags`, and a **"JUMP TO GUIDE ↓"** Dymo button).
  2. Machined hinge rim divider (`.hingeRim` reusing `/assets/plates/lid-hinge-rim.png` and `--rim-filter`).
  3. Existing `#article-sheet` below (`max-width: 1120px`, `minmax(0, 68ch) 240px` `MarkdownRenderer` + sticky `ArticleToc` + `onwardGrid` + `BACK TO LAB` Dymo link) on calm `--ground-paper`, completely preserving dark/light theme readability for code blocks and tables!

### 4.4 `/contact` — `src/pages/contact.astro` + `src/components/MeanderContact.tsx`
- **Preload:** `/meander/assets/contact/contact-tower.webp`
- **CTA:** `{ label: 'MAILTO', href: 'mailto:ishrak7106@gmail.com' }` · **Hint:** `'scroll to dispatch'`
- **`SECTIONS` (`3` scenes, Arch B with `connectors: conn1..2.mp4`, `connectorStills: conn1..2.webp`):**
  1. `id: 'contact-tower'`, `label: 'Signal'`, `still: '/meander/assets/contact/contact-tower.webp'`, `clip: '/meander/assets/contact/vid/contact-tower.mp4'`, `scroll: 1.35`, `accent: 'var(--meander-accent-lid)'`, `badge: 'UTC+6 // DHAKA'`, `eyebrow: 'COM-001 // DIRECT SIGNAL'`, `title: 'Transmitting from Dhaka.'`, `body: 'Want to talk Linux ricing, dotfiles, Neovim setups, security tooling, or a project idea? Scroll in to send a ping.'`, `tags: ['UTC+6 (Asia/Dhaka)', '@lxrdxe7o']`
  2. `id: 'contact-press'`, `label: 'Tape & Seal'`, `still: '/meander/assets/contact/contact-press.webp'`, `clip: '/meander/assets/contact/vid/contact-press.mp4'`, `scroll: 1.35`, `accent: 'var(--meander-accent-hyprland)'`, `badge: 'CLIPBOARD'`, `eyebrow: 'EMBOSSED ADDRESS TAPE'`, `title: 'Copy the address tape.'`, `body: 'Grab ishrak7106@gmail.com straight to your clipboard or inspect my open-source repos on GitHub.'`, `tags: ['ishrak7106@gmail.com', 'GitHub']`
  3. `id: 'contact-dispatch'`, `label: 'Say Hi'`, `still: '/meander/assets/contact/contact-dispatch.webp'`, `clip: '/meander/assets/contact/vid/contact-dispatch.mp4'`, `scroll: 1.55`, `linger: 0.3`, `accent: 'var(--meander-accent-finale)'`, `badge: 'DISPATCH'`, `eyebrow: 'COM-001 // HANDLE @LXRDXE7O'`, `title: 'say hi.'`, `body: 'Always up for chatting Linux systems, Rust CLIs, or new engineering ideas.'`, `cta: { primary: { label: 'MAILTO ishrak7106@gmail.com', href: 'mailto:ishrak7106@gmail.com' }, secondary: { label: 'github.com/lxrdxe7o', href: 'https://github.com/lxrdxe7o' } }`
- **Interactive Copy-Email Tape (`renderOverlay`):** Mount the live clipboard button from [ContactClient.tsx](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/app/contact/ContactClient.tsx) (`ishrak7106@gmail.com` → `COPIED ✓` in `--badge-copied` mint for `2000ms`) + `MAILTO` + `github.com/lxrdxe7o` right inside the overlay dock/card on scenes 2–3 (`min-height: 44px` on touch).

### 4.5 `/404` — `src/pages/404.astro` + `src/components/MeanderNotFound.tsx`
- **Preload:** `/meander/assets/notfound/notfound-peeled.webp`
- **`SECTIONS` (`1` scene, standalone `10.00 s` dive, `connectors: []`):**
  1. `id: 'notfound-peeled'`, `label: '404'`, `still: '/meander/assets/notfound/notfound-peeled.webp'`, `clip: '/meander/assets/notfound/vid/notfound-peeled.mp4'`, `scroll: 1.45`, `linger: 0.3`, `accent: 'var(--meander-accent-lid)'`, `badge: 'RESIDUE // 404'`, `eyebrow: 'ERR // 404 — MISSING STICKER'`, `title: '404 — someone peeled this one off.'`, `body: "Nothing is stuck to this corner of the lid anymore, or it's still a draft waiting to cure."`, `tags: ['RESIDUE // 404'], `cta: { primary: { label: 'RETURN TO LID', href: '/' }, secondary: { label: 'BROWSE THE LAB', href: '/lab' } }`
- Preserve the dashed `.ghostOutline` residue framing (`1.5px–2px dashed var(--placeholder-border)`) on the floating card (`DESIGN.md` Dashed Residue Rule).

### 4.6 Editorial Project Badges (`public/meander/assets/editorial/prj-*.webp`)
- Add an optional `dioramaBadge?: string` field to `ProjectItem` in [projects.ts](file:///home/lxrdxe7o/Dev/Personal/xero.dev-meander/src/lib/projects.ts) mapping `PRJ-001`..`PRJ-006` to `/meander/assets/editorial/prj-{hachi,nullwave,krakenvim,dotfiles,xero-shell,deaddrop}.webp` (keeping existing `stickerPlate` intact for any legacy/sticker references).
- Render `dioramaBadge` as crisp `44×44` rounded `<img>` thumbnails inside the World Inventory Drawer repository list across all routes.

---

## 5. Performance, Accessibility & Stage 2 Live Browser QA Protocol

### Bandwidth & Blob Loading Strategy
- `1080p` clips are `4.38–9.79 MB` each (e.g., `/contact` total `31.7 MB`; `/about` total `43.9 MB`; `/lab` total `56.7 MB`; each `/lab/[slug]` guide `~9.5 MB`).
- `meander-engine.js` already limits concurrent Blob fetches (`MAX_CONCURRENT_FETCHES = 2`), fetches the active section's video first, and cancels off-screen prefetches via `AbortController`.
- Keep `<link rel="preload" as="image" fetchpriority="high">` on each page's scene-0 `.webp` (`31–97 KB`), and NEVER `<link rel="preload">` `.mp4` files so first paint (`LCP`) is instantaneous.
- Verify on Vercel static hosting (`astro build` → `dist/`) that `.mp4` files are not unnecessarily bundled/transformed and serve cleanly from `/meander/assets/...`.

### Stage 2 Live Browser QA Checklist (Run After Coding Implementation)
1. **Build & Lint Gates:**
   - `npm run build` (must succeed cleanly with `0` errors; inspect `dist/` routes `/`, `/about`, `/lab`, `/lab/arch-linux-hyprland-dotfiles`, `/lab/my-neovim-setup`, `/lab/nullwave-cli-spotify-tui`, `/lab/hachi-asus-linux-tui`, `/contact`, `/404`).
   - `npx eslint src` and `npx tsc --noEmit` (`0` errors, `0` hardcoded color literals in CSS Modules).
2. **Serve `dist/` (`python3 -m http.server 8080` or `npx astro preview`) & Inspect Every Route in Headless Chrome / Playwright / Chrome DevTools:**
   - **Zero Errors:** `0` console errors, `0` page errors, `0` failed network/404 requests across all 9 built URLs.
   - **LCP & Posters:** First scene `.webp` poster paints immediately on load (`naturalWidth === 1800`).
   - **Scroll Scrubbing:** Confirm `video.seekable.end(0) > 0` (Blob object URL loaded) and `video.currentTime` advances monotonically when scrolling through every dive and connector on `/about`, `/lab`, `/lab/[slug]`, `/contact`, and `/404`.
   - **Pre/Post Seam Visual Screenshots:** Capture screenshots immediately before and after every connector seam on `/about` (`3` connectors = `6` boundaries), `/lab` (`4` connectors = `8` boundaries), and `/contact` (`2` connectors = `4` boundaries).
   - **Reduced Motion:** With `prefers-reduced-motion: reduce` emulated, confirm `.is-reduced` shows crisp WebP stills with zero video playback, and confirm the **"Enable 3D flight"** override toggle works cleanly.
   - **Interactive Parity:**
     - `/about`: specs/avatar toggle shows `IMG_7106.JPG`, `REGULATED_SPECS`, and `[ PLACEHOLDER // UPDATE LATER ]` slots.
     - `/lab`: `?tag=rust` filters posts, updates URL via `replaceState`, and clicking a draft (`LAB-005..007`) toggles `aria-expanded` / `data-peeled` and reveals its editorial draft `.webp` without navigating.
     - `/lab/[slug]`: "JUMP TO GUIDE ↓" reaches `#article-sheet`; `ArticleToc` links highlight; dark mode toggle works smoothly on the reading sheet; `Copy` buttons on code plates flip to `COPIED`.
     - `/contact`: `ishrak7106@gmail.com` tape copies to clipboard and flips to `COPIED`.
     - Mobile (`390×844`): zero horizontal overflow, dock tap targets `>= 44px`, readable copy.

---

## 6. Ordered File-by-File Implementation Checklist

1. **Asset & Metadata Configs:**
   - [ ] `src/lib/projects.ts` — add `dioramaBadge` paths pointing to `/meander/assets/editorial/prj-*.webp`.
   - [ ] `src/lib/guideWorlds.ts` *(new)* — map the 4 published guide slugs (`arch-linux-hyprland-dotfiles`, `my-neovim-setup`, `nullwave-cli-spotify-tui`, `hachi-asus-linux-tui`) + 3 draft editorial stills (`draft-*.webp`).
2. **Engine & Shared Chrome:**
   - [ ] `src/lib/meander-engine.js` & `src/lib/meander-engine.d.ts` — verify/support bounded prelude layout mode (`.meander-prelude` sticky stage inside a non-100vh flow) so `MeanderGuidePrelude` hands off smoothly into `#article-sheet` on `/lab/[slug]`.
   - [ ] `src/app/globals.css` — keep `#F5F1E8` lock for full-world `.meander-root` pages while allowing `/lab/[slug]` `#article-sheet` below the hinge rim to respect light/dark `--ground-paper`.
   - [ ] `src/components/MeanderWorldShell.tsx` & `src/components/MeanderWorldShell.module.css` *(new)* — extract shared dock, telemetry bar, keyboard shortcuts, and `WorldInventoryDrawer` (with `prj-*.webp` thumbnails) out of `MeanderPortfolio.tsx`.
   - [ ] `src/components/MeanderGuidePrelude.tsx` & `src/components/MeanderGuidePrelude.module.css` *(new)* — reading-first `10 s` dive hero + machined hinge rim + "JUMP TO GUIDE ↓" button for `/lab/[slug]`.
3. **Route Views & Astro Pages:**
   - [ ] `src/components/MeanderPortfolio.tsx` — refactor to use `MeanderWorldShell` (preserving `/` `SECTIONS` & `CONNECTORS` verbatim).
   - [ ] `src/components/MeanderAbout.tsx` & `src/pages/about.astro` — wire `/meander/assets/about/*` (`4` scenes + `3` connectors + `IMG_7106.JPG` + `REGULATED_SPECS` + placeholders) + `<link rel="preload">`.
   - [ ] `src/components/MeanderLab.tsx` & `src/pages/lab/index.astro` — wire `/meander/assets/lab/*` (`5` scenes + `4` connectors + `?tag=` filter drawer + half-peeled `draft-*.webp` buttons) + `<link rel="preload">`.
   - [ ] `src/app/lab/[slug]/page.tsx` & `src/pages/lab/[slug].astro` — wire `MeanderGuidePrelude` above `#article-sheet` + per-guide `<link rel="preload">`.
   - [ ] `src/components/MeanderContact.tsx` & `src/pages/contact.astro` — wire `/meander/assets/contact/*` (`3` scenes + `2` connectors + copyable email tape) + `<link rel="preload">`.
   - [ ] `src/components/MeanderNotFound.tsx` & `src/pages/404.astro` — wire `/meander/assets/notfound/*` (`1` scene + dashed residue card + `RETURN TO LID`) + `<link rel="preload">`.
4. **Verification:**
   - [ ] Run `npm run build`, `eslint`, `tsc --noEmit`, and Stage 2 live Playwright/headless Chrome QA across all routes before merging.

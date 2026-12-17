---
name: "xero.dev — The Lid"
description: "Bead-blasted aluminium laptop lid bombed with die-cut vinyl stickers, embossed Dymo tape navigation, and crisp engineering ledgers."
colors:
  safety-orange: "oklch(0.662 0.186 42)"
  safety-orange-hover: "oklch(0.612 0.195 39)"
  cobalt-focus: "oklch(0.555 0.195 258)"
  dymo-signal-red: "oklch(0.525 0.175 27)"
  new-badge-red: "oklch(0.515 0.19 27)"
  phosphor-green: "oklch(0.855 0.218 136)"
  copied-mint: "oklch(0.68 0.17 150)"
  lid-aluminium: "oklch(0.841 0.006 226)"
  lid-engraved: "oklch(0.625 0.005 224)"
  anodized-obsidian: "oklch(0.225 0.008 242)"
  deck-aluminium: "oklch(0.862 0.006 226)"
  chassis-silver: "oklch(0.865 0.006 226)"
  ledger-paper: "oklch(0.95 0.004 168)"
  ledger-paper-dark: "oklch(0.165 0.006 242)"
  surface-elevated: "oklch(0.978 0.002 180)"
  surface-elevated-dark: "oklch(0.205 0.007 242)"
  vinyl-card-white: "oklch(0.968 0.003 168)"
  vinyl-card-alt: "oklch(0.942 0.004 185)"
  asset-tag-silver: "oklch(0.885 0.005 215)"
  dymo-black: "oklch(0.245 0.003 220)"
  dymo-embossed-ink: "oklch(0.90 0.004 168)"
  code-plate-black: "oklch(0.162 0.006 238)"
  code-plate-ink: "oklch(0.935 0.006 185)"
  ink-charcoal: "oklch(0.208 0.002 197)"
  ink-secondary: "oklch(0.39 0.004 210)"
  ink-muted: "oklch(0.455 0.005 220)"
  ink-light-primary: "oklch(0.925 0.005 190)"
  sticker-ink: "oklch(0.16 0.002 220)"
  sticker-ink-muted: "oklch(0.415 0.005 220)"
  sticker-edge: "oklch(0.76 0.004 220)"
  on-accent-white: "oklch(0.985 0.002 180)"
  rule-hairline: "oklch(0.208 0.002 197 / 0.16)"
  placeholder-dashed: "oklch(0.45 0.006 225 / 0.52)"
typography:
  display:
    fontFamily: "'Hubot Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.2rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Hubot Sans', system-ui, sans-serif"
    fontSize: "clamp(1.65rem, 3.2vw, 2.55rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Hubot Sans', system-ui, sans-serif"
    fontSize: "clamp(1.12rem, 1.8vw, 1.55rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Hubot Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.02rem, 1.1vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0em"
  body-compact:
    fontFamily: "'Hubot Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.48
    letterSpacing: "0em"
  mono-code:
    fontFamily: "'Martian Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label-dymo:
    fontFamily: "'Hubot Sans', system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.07em"
  label-asset:
    fontFamily: "'Martian Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.05em"
rounded:
  tape: "2px"
  tag: "3px"
  plate-sm: "6px"
  plate-md: "8px"
  card: "10px"
  sticker: "12px"
  bumper: "16px"
  pill: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "72px"
components:
  dymo-tape:
    backgroundColor: "{colors.dymo-black}"
    textColor: "{colors.dymo-embossed-ink}"
    typography: "{typography.label-dymo}"
    rounded: "{rounded.tape}"
    padding: "6px 12px"
    height: "36px"
  dymo-tape-red:
    backgroundColor: "{colors.dymo-signal-red}"
    textColor: "{colors.dymo-embossed-ink}"
    typography: "{typography.label-dymo}"
    rounded: "{rounded.tape}"
    padding: "6px 12px"
    height: "36px"
  button-primary:
    backgroundColor: "{colors.safety-orange}"
    textColor: "{colors.on-accent-white}"
    typography: "{typography.label-asset}"
    rounded: "{rounded.plate-sm}"
    padding: "10px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.safety-orange-hover}"
  filter-chip:
    backgroundColor: "{colors.dymo-black}"
    textColor: "{colors.dymo-embossed-ink}"
    typography: "{typography.label-asset}"
    rounded: "{rounded.tape}"
    padding: "6px 12px"
    height: "36px"
  filter-chip-active:
    backgroundColor: "{colors.safety-orange}"
    textColor: "{colors.on-accent-white}"
  asset-tag:
    backgroundColor: "{colors.asset-tag-silver}"
    textColor: "{colors.sticker-ink}"
    typography: "{typography.label-asset}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  sticker-card:
    backgroundColor: "{colors.vinyl-card-white}"
    textColor: "{colors.sticker-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "20px 22px"
  draft-sticker-card:
    backgroundColor: "{colors.vinyl-card-alt}"
    textColor: "{colors.sticker-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "20px 22px"
  code-plate:
    backgroundColor: "{colors.code-plate-black}"
    textColor: "{colors.code-plate-ink}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.plate-md}"
    padding: "16px 18px"
  ledger-row:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.plate-sm}"
    padding: "12px 16px"
---

# Design System: xero.dev — "The Lid"

## Overview
**Creative North Star: "The Lid"**

The interface models the bead-blasted aluminium lid of xero's own laptop (`lxrdxe7o.dev` laser-engraved on the shell, lowercase `xero` across personal copy), bombed around the perimeter with die-cut vinyl stickers, navigated with crooked embossed Dymo label tapes, and separated from calm technical inventory ledgers underneath by an animating machined aluminium hinge rim. Switching to dark mode turns the lid into a soft-touch matte black ThinkPad shell and lights a single glow-in-the-dark phosphor cat sticker while keeping printed vinyl cards crisp against the darker metal.

This system explicitly rejects generic dark-terminal portfolios, brutalist file-folder metaphors, heavy scroll-hijacking libraries (GSAP/Lenis), decorative text-scramble effects, synthetic stats or star counters, and unverified social link badges. Every surface favors real hardware materials, tactile adhesive depth, pure CSS peel transitions, and fast legibility for long-form Linux setup guides.

**Key Characteristics:**
- Bead-blasted silver aluminium lid (`oklch(0.841 0.006 226)`) in light mode and anodized matte obsidian (`oklch(0.225 0.008 242)`) in dark mode, textured with a repeating fine grain layer.
- Crooked embossed black and signal-red Dymo label tapes for top navigation, tag filters, copy triggers, and action buttons.
- Daylight-white die-cut vinyl bumper cards and asset tags (`LAB-001`, `PRJ-001`) paired with rasterized pixel-cat and stack vinyl sticker plates.
- Interactive half-peeled draft stickers (`COMING SOON`) that lift on hover, focus, or click for a partial tease without opening dead routes.
- Quiet, high-contrast archival ledgers and `68ch` reading sheets below the machined hinge rim using self-hosted `Hubot Sans` and `Martian Mono`.

## Colors
Measured in perceptual OKLCH inside `src/app/globals.css`, the palette pairs brushed neutral metals and calm archival paper with flat safety-orange, cobalt, embossed red tape, and a lone dark-mode phosphor accent.

### Primary
- **Safety Orange** (`oklch(0.662 0.186 42)`): Primary call-to-action buttons (`READ`, `MAILTO`, active Lab tag filter chips), hover borders on ledger rows and post cards, active TOC border indicator, and text selection highlight.
- **Safety Orange Hover** (`oklch(0.612 0.195 39)`): Hover state fill on primary orange buttons (`::hover`) for tactile press contrast.

### Secondary
- **Cobalt Focus** (`oklch(0.555 0.195 258)`): Global `:focus-visible` `2px` keyboard ring and prose link hover color.
- **Dymo Signal Red** (`oklch(0.525 0.175 27)`): Embossed red Dymo tape reserved exclusively for the `DARK` / `LIGHT` anodized lid theme toggle (`--dymo-red-top` `oklch(0.575 0.17 27)` to `--dymo-red-shade` `oklch(0.425 0.175 27)`).
- **New Badge Red** (`oklch(0.515 0.19 27)`): Inline `[NEW]` ledger marker beside the latest published Lab entry.

### Tertiary
- **Phosphor Green** (`oklch(0.855 0.218 136)`): Single dark-mode easter egg lighting `sticker-glow`, the footer `PHOSPHOR: LIT` badge, and the dark anodized hinge glint rail (`--glint-accent` / `--glint-rail`).
- **Copied Mint** (`oklch(0.68 0.17 150)`): Transient confirmation state on Dymo copy controls (`COPIED`) after copying code blocks or `ishrak7106@gmail.com`.

### Neutral
- **Lid Aluminium** (`oklch(0.841 0.006 226)`): Base light-mode laptop lid metal paired with diagonal metallic sheen (`--lid-sheen-tl` `oklch(0.902 0.005 226)` to `--lid-sheen-br` `oklch(0.755 0.008 226)`).
- **Lid Engraved** (`oklch(0.625 0.005 224)`): Tone-on-tone recessed wordmark ink for `lxrdxe7o.dev` (`oklch(0.365 0.006 242)` in dark mode).
- **Anodized Obsidian** (`oklch(0.225 0.008 242)`): Matte dark-mode ThinkPad lid surface paired with inverted texture grain and dimmed hinge rim filter.
- **Deck Aluminium** (`oklch(0.862 0.006 226)`): Light-mode hero inventory deck backing directly below the hinge rim (`oklch(0.175 0.007 242)` in dark mode).
- **Chassis Silver** (`oklch(0.865 0.006 226)`): Laptop underside hardware panel on `/about` (`oklch(0.20 0.008 242)` in dark mode).
- **Ledger Paper** (`oklch(0.95 0.004 168)`): Main reading sheet and below-fold ledger ground in light mode.
- **Ledger Paper Dark** (`oklch(0.165 0.006 242)`): Dark-mode reading ground beneath inner pages and below-fold ledgers.
- **Surface Elevated** (`oklch(0.978 0.002 180)`): Ledger row cards, TOC sidebars, Markdown tables, blockquotes, and dashed placeholder slots in light mode.
- **Surface Elevated Dark** (`oklch(0.205 0.007 242)`): Dark-mode elevated cards, TOC panels, and placeholder slots.
- **Vinyl Card White** (`oklch(0.968 0.003 168)`): Daylight-white vinyl substrate for bumper sticker hero cards, Lab index cards, regulatory labels, and Contact cards (`oklch(0.955 0.003 168)` in dark mode).
- **Vinyl Card Alt** (`oklch(0.942 0.004 185)`): Muted vinyl substrate for draft cards and GitHub stickers (`oklch(0.93 0.004 185)` in dark mode).
- **Asset Tag Silver** (`oklch(0.885 0.005 215)`): Printed matte silver backing for `LAB-001`, `PRJ-001`, `TOC // SECTIONS`, and Dhaka BST clock tags.
- **Dymo Black** (`oklch(0.245 0.003 220)`): Glossy black embossed tape strip (`--dymo-black-top` `oklch(0.285 0.003 220)` to `--dymo-shade` `oklch(0.195 0.003 220)`).
- **Dymo Embossed Ink** (`oklch(0.90 0.004 168)`): Crisp off-white raised lettering on black and red Dymo tapes.
- **Code Plate Black** (`oklch(0.162 0.006 238)`): Deep vinyl code block container (`oklch(0.125 0.006 242)` in dark mode) with `--surface-code-header` (`oklch(0.21 0.006 238)`) and `--code-border` (`oklch(0.295 0.008 238)`).
- **Code Plate Ink** (`oklch(0.935 0.006 185)`): High-contrast monospace foreground inside code plates, paired with syntax tokens (`--hl-kw`, `--hl-str`, `--hl-fn`, `--hl-cmt`, `--hl-num`).
- **Ink Charcoal** (`oklch(0.208 0.002 197)`): Primary prose, ledger titles, and strong rules in light mode.
- **Ink Secondary** (`oklch(0.39 0.004 210)`): Subtitles, dates, footer links, and blockquotes in light mode (`oklch(0.78 0.006 215)` in dark mode).
- **Ink Muted** (`oklch(0.455 0.005 220)`): Asset IDs, figure captions, and secondary TOC sub-links in light mode (`oklch(0.68 0.006 225)` in dark mode).
- **Ink Light Primary** (`oklch(0.925 0.005 190)`): Primary reading text and headings on dark-mode obsidian ledgers and prose sheets.
- **Sticker Ink** (`oklch(0.16 0.002 220)`): Deep black ink locked to white vinyl stickers and silver asset tags across both themes.
- **Sticker Ink Muted** (`oklch(0.415 0.005 220)`): Secondary metadata ink printed onto white vinyl stickers and tags across both themes.
- **Sticker Edge** (`oklch(0.76 0.004 220)`): Crisp `1px` perimeter cut line around white vinyl sticker cards and underside chassis borders.
- **On Accent White** (`oklch(0.985 0.002 180)`): High-contrast foreground text on safety-orange buttons and active filter chips.
- **Rule Hairline** (`oklch(0.208 0.002 197 / 0.16)`): Subtle dividers between headings, ledger rows, and table cells (`oklch(0.925 0.005 190 / 0.16)` in dark mode).
- **Placeholder Dashed** (`oklch(0.45 0.006 225 / 0.52)`): Dashed `1.5px`–`2px` border color for staged draft rows, editable `/about` slots, and 404 adhesive residue (`oklch(0.62 0.006 225 / 0.45)` in dark mode).

*(Note: `--vinyl-yellow` `oklch(0.875 0.165 94)`, `--vinyl-teal` `oklch(0.675 0.115 205)`, and `--vinyl-crimson` `oklch(0.535 0.195 26)` are also declared on `:root` in `globals.css` as the system's remaining vinyl ink primitives and appear in the rasterized die-cut sticker plates rather than CSS module declarations.)*

### Named Rules
**The Daylight Vinyl Rule.** Printed white bumper stickers, Lab cards, regulatory plates, and silver asset tags retain their bright vinyl substrates (`oklch(0.968 0.003 168)` / `oklch(0.885 0.005 215)`) and dark `--sticker-ink` (`oklch(0.16 0.002 220)`) in dark mode, so physical stickers pop against the anodized obsidian shell instead of inverting into gray mush.
**The Single Phosphor Easter Egg Rule.** Glowing emission is strictly confined to dark mode on the `sticker-glow` plate, the footer `PHOSPHOR: LIT` badge, and the subtle hinge rail glint (`oklch(0.855 0.218 136)`); cards, nav tapes, and prose never receive decorative neon halos.
**The Zero Literal Color Rule.** Every color, opacity step, highlight token, and border shade is declared once as an OKLCH custom property in `src/app/globals.css`; CSS Modules consume `var(--token)` exclusively with zero inline hex or RGB literals.

## Typography
**Display / Headline / Body / Mono Fonts:** Self-hosted WOFF2 typography only (`/fonts/HubotSans-Variable.woff2`, `/fonts/MartianMono-Variable.woff2`, and `/fonts/HindSiliguri-Bold.woff2` declared for Bangla glyph fallback, with zero external font hosts). `Hubot Sans` handles expressive width-tuned headings, Dymo tape titles, bumper stickers, and comfortable `68ch` reading prose, while `Martian Mono` handles condensed IT asset codes, tabular dates, the live Asia/Dhaka clock, and syntax-highlighted code blocks.

### Hierarchy
- **Display** (`800`, `clamp(2rem, 5vw, 3.2rem)`, `line-height: 1.04`, `letter-spacing: -0.025em`): Contact bumper card `h1` (`say hi.`) and scaled to `5.1cqw` (`font-weight: 700`, `font-stretch: 86%`) for the desktop `lxrdxe7o.dev` laser engraving.
- **Headline** (`800`, `clamp(1.65rem, 3.2vw, 2.55rem)`, `line-height: 1.08`, `letter-spacing: -0.02em`): Lab article header plate (`h1`), Lab index `h1`, and About chassis `h1` (`text-wrap: balance`).
- **Title** (`700`, `clamp(1.12rem, 1.8vw, 1.55rem)`, `line-height: 1.2`, `letter-spacing: -0.015em`): Lab post card headlines, Markdown `h2` section headers, and ledger section titles.
- **Body** (`400`, `clamp(1.02rem, 1.1vw, 1.125rem)`, `line-height: 1.72`, `letter-spacing: 0em`): Long-form Lab guide prose set at `68ch` measure with `text-wrap: pretty`.
- **Body Compact** (`400`, `0.94rem`, `line-height: 1.48`, `letter-spacing: 0em`): Post excerpts, project taglines, and ledger descriptions.
- **Mono Code** (`400`, `0.86rem`, `line-height: 1.62`, `letter-spacing: 0em`): Code block `<pre><code>` text inside dark vinyl code plates and monospace table headers (`tabular-nums`).
- **Label Dymo** (`600`, `0.85rem`, `line-height: 1`, `letter-spacing: 0.07em`): Uppercase embossed `Hubot Sans` lettering on primary Dymo tape navigation links and the theme toggle (`font-stretch: 96%–102%`).
- **Label Asset** (`600`, `0.74rem`, `line-height: 1`, `letter-spacing: 0.05em`): Uppercase `Martian Mono` labels for `LAB-001` / `PRJ-001` codes, `DHAKA HH:MM BST` live clock, TOC section links, and filter chips with `tabular-nums`.

### Named Rules
**The Two-Voice Hardware Split Rule.** Personal narrative, article headings, Dymo nav labels, and reading prose belong to `Hubot Sans`, while all hardware identifiers, asset IDs, dates, timezones, and terminal commands belong to `Martian Mono` with `font-variant-numeric: tabular-nums`.
**The Width-Axis Compression Rule.** Dense spec headers, asset badges, and condensed deck headings tighten `Martian Mono` or `Hubot Sans` via `font-stretch` (`78%–86%`) rather than dropping font sizes below legible limits.

## Layout
The homepage separates into two distinct vertical bands across a full-width machined hinge rim (`rLidHingeRim`), while inner routes pair a shared `LidHeader` chrome (`max-width: 1200px`, `18px 24px 16px` padding) with focused reading or chassis containers over `--ground-paper`:

- **First-Viewport Lid (`compFrame`):** Fluid `aspect-ratio: 1344 / 756` (`container-type: inline-size`) proportional collage tuned for `1280px–1600px` desktop widths, placing the brushed lid (`inset: 0 0 22% 0`), crooked Dymo top-right navigation, rotated white `heroCard` (`-2.8deg`), perimeter cluster of 16 die-cut sticker plates plus 2 interactive half-peeled draft stickers, and two-column `WRITING` / `PROJECTS` deck summary below the `7.67%`-tall hinge rim.
- **Mobile Portrait Lid (`<= 767px`):** Converts `.compFrame` to a dense 2-column CSS Grid (`repeat(2, minmax(0, 1fr))`, `10px` gap, `16px 14px 20px` padding), un-rotating hero cards, stacking Dymo tapes with `44px` minimum touch height, pairing die-cut stickers two-up, and revealing `.lidEngravedLogo` centered above the full-bleed hinge rim.
- **Below-Fold Inventory (`fullInventory`):** Centered `max-width: 1320px` ledger container (`48px 4.46% 64px` padding, `52px` block gap) holding stacked 4-column `projectLedgerRow` (`162px 38px minmax(0, 1fr) auto`) and `labLedgerRow` (`82px 96px minmax(0, 1fr) auto`) lists plus a wrapping footer.
- **Inner Route Containers:** `/lab` (`max-width: 1100px`, `36px 24px 72px`), `/lab/[slug]` (`max-width: 1120px` with `minmax(0, 68ch) 240px` desktop layout and sticky TOC collapsing below `980px` into a `<details>` drawer), `/about` (`max-width: 1040px` hardware chassis and 2-column `auto-fit` placeholder grid), and `/contact` (`max-width: 820px` centered bumper card).
- **Spacing Rhythm:** Built on `4px`, `8px`, `14px`, `24px`, `32px`, `48px`, and `72px` steps across gaps and section padding.

## Elevation & Depth
Depth is grounded in physical surface lamination rather than atmospheric blur or floating glass: brushed metal sits flush at the base, laser engraving recesses into the grain, die-cut vinyl stickers cast tight adhesive shadows, layered bumper cards and code plates stand taller, and embossed Dymo tape adds a specular top ridge.

### Shadow Vocabulary
- **`shadow-sticker`:** `0 3px 6px oklch(0.12 0.005 220 / 0.2), 0 1px 2px oklch(0.12 0.005 220 / 0.28)` — Die-cut vinyl plates, printed asset tags, avatar frames, and primary orange CTA buttons.
- **`shadow-card`:** `0 5px 10px oklch(0.12 0.005 220 / 0.22), 0 1px 3px oklch(0.12 0.005 220 / 0.28)` — Oversized bumper cards, Lab post cards, dark vinyl code plates, `/about` underside chassis, and peeled draft rows.
- **`shadow-dymo`:** `0 1px 2px oklch(0.12 0.005 220 / 0.22), inset 0 1px 0 oklch(1 0 0 / 0.14)` — Embossed plastic Dymo tape navigation links, copy buttons, and tag filter chips (`border-top: 1px solid oklch(1 0 0 / 0.24)`, `border-bottom: 1px solid oklch(0.08 0.005 220 / 0.45)`).
- **`lid-engraved-bevel`:** `0 1.5px 0 oklch(0.95 0.003 210 / 0.92), 0 -1.5px 0 oklch(0.35 0.006 224 / 0.58)` — Dual-edge `text-shadow` carving `lxrdxe7o.dev` directly into the aluminium lid (`0 1px 0` / `0 -1px 0` in `LidHeader`).
- **`phosphor-glow-dark`:** `0 0 12px oklch(0.855 0.218 136)` — Dark-mode-only `drop-shadow` glow on `sticker-glow` (`0 0 10px oklch(0.855 0.218 136)` `box-shadow` on `footerPhosphorTag`).

### Named Rules
**The Adhesive Hierarchy Rule.** Shadow spread scales strictly with physical lamination height: engraved metal reads flush via 1.5px bevels, embossed Dymo strips hug the surface with a 1px inset top ridge, flat vinyl tags cast tight 3px–6px adhesive shadows, and thick bumper plates or code panels lift to 5px–10px.

## Shapes
Corners and borders encode manufacturing cuts: sharp die-punched plastic strips (`2px`) and stamped asset labels (`3px`) contrast with gently rounded vinyl bumper cards (`10px–16px`), circular slotted chassis fasteners (`50%`), and double-framed hero cards (`1px` outer cut border + `2px` inner ink rule).

### Named Rules
**The Dashed Residue Rule.** Dashed borders (`1.5px–2px dashed var(--placeholder-border)`) are reserved exclusively for incomplete, non-routable, or missing artifacts: half-peeled draft rows on `/` and `/lab`, `[ PLACEHOLDER // UPDATE LATER ]` slots on `/about`, and the peeled-sticker 404 ghost outline on `/not-found`.

## Components

- **Dymo Embossed Tape Controls** (`.dymoTape`, `.dymo`, `.dymoRed`, `.copyDymo`, `.copyEmailTape`, `.backDymo`, `.homeDymo`, `.dymoBtn`): Glossy plastic label strips (`2px` radius, top specular bevel `1px solid oklch(1 0 0 / 0.24)`, bottom shade border `1px solid oklch(0.08 0.005 220 / 0.45)`, `172deg` dark charcoal gradient or signal-red gradient for theme toggle) at `36px–44px` minimum height (`padding: 6px 12px` to `10px 18px`). Desktop lid slots apply slight physical tilt (`-3.05deg` to `+2.73deg`), lifting `translateY(-2px)` with `brightness(1.08)` on `:hover`, showing `2px` `--vinyl-orange` outline (`outline-offset: 2px`) on active inner routes, `2px` `--vinyl-cobalt` `:focus-visible` ring, and switching to `--badge-copied` mint (`oklch(0.68 0.17 150)`) when copying code or email.
- **Primary Safety-Orange Action Button** (`.heroCta`, `.readAction`, `.mailtoCta`, `.dymoOrange`): Utilitarian high-visibility vinyl CTA (`6px` radius, `--vinyl-orange` fill, `--on-accent-white` uppercase type, `--shadow-sticker`, `44px` touch target on mobile and Contact). Transitions to `--vinyl-orange-hover` (`oklch(0.612 0.195 39)`) and `translateY(-2px)` on `:hover` with `--vinyl-cobalt` `:focus-visible` outline.
- **Dymo Tag Filter Chips** (`.filterChip`, `.filterChipActive`): Stateful `?tag=` URL-synced Dymo filter buttons on `/lab` (`2px` radius, `min-height: 36px` desktop / `44px` mobile, `6px 12px` padding, `Martian Mono` `0.75rem`). Inactive chips wear embossed dark tape; active chips (`aria-pressed="true"`) flip to solid `--vinyl-orange` with `--on-accent-white` text.
- **Printed Asset & Status Tags** (`.assetTag`, `.krakenvimBadge`, `.langTag`, `.clockTag`, `.sectionTag`, `.ledgerCountTag`, `.ledgerStatusTag`, `.footerPhosphorTag`): Stamped matte silver labels (`3px` radius, `4px 8px` or `3px 7px` padding, `--surface-tag` fill, `--sticker-ink` text, `tabular-nums`) identifying `LAB-001`, `PRJ-001`, code languages, live `DHAKA HH:MM BST`, and `PHOSPHOR: STANDBY` / `PHOSPHOR: LIT` states.
- **Bumper Sticker & Post Cards** (`.heroCard`, `.krakenvimCard`, `.titlePlate`, `.bumperCard`, `.postCard`, `.onwardCard`): Layered white vinyl sticker plates (`10px–16px` radius, `1px solid var(--sticker-edge-border)`, `--shadow-card`) featuring a secondary inner ink frame (`2px solid var(--card-border)` with `6px–10px` nested radius) on `.heroCard`, `.titlePlate`, and `.bumperCard`. Interactive post/onward cards lift `translateY(-2px)` and highlight border to `--vinyl-orange` on `:hover`.
- **Half-Peeled Draft Stickers & Rows** (`.rStickerDraftRustPlate`, `.rStickerDraftDockerPlate`, `.labDraftRow`, `.draftCard`): Interactive `<button>` elements (`aria-expanded`, `data-peeled`) combining a curled sticker plate or `1.5px dashed` ledger card (`--surface-card-alt`) with `COMING SOON` tag. Hovering or toggling `data-peeled="true"` peels the sticker along `transform-origin: left center` (`cubic-bezier(0.22, 1, 0.36, 1)`) and reveals the `DRAFT // STAGED` tease note; under `prefers-reduced-motion: reduce`, peel rotation disables in favor of a static `2px dashed var(--vinyl-orange)` outline.
- **Vinyl Code Plate** (`.codePlate` + `.codeHeader`): Dark vinyl enclosure (`8px` radius, `1px solid var(--code-border)`, `--surface-code`, `--shadow-card`) pairing a top-left uppercase `.langTag` and top-right `.copyDymo` button inside `.codeHeader` (`8px 14px`), above `16px 18px` horizontally scrollable `Martian Mono` code using `--hl-kw`, `--hl-str`, `--hl-fn`, `--hl-cmt`, and `--hl-num` syntax accents.
- **Machined Aluminium Hinge Rim** (`.rLidHingeRim` & `.hingeRim`): Full-width machined hinge plate separating the sticker-bombed lid from the archival ledger (`7.67%` height on hero, `20px` height in `LidHeader`), enhanced on the hero with dual CSS pseudo-element animations: a continuous `6.4s` anodized rail shimmer (`::before`) and a `4.6s` diagonal specular glint sweep (`::after`), suppressed completely under `prefers-reduced-motion: reduce`.
- **Laptop Underside Chassis & Spec Plate** (`.chassis`, `.screw`, `.regLabel`, `.placeholderSlot`): `/about` hardware bay (`16px` radius, `--chassis-surface`, `clamp(24px, 4vw, 40px)` padding) anchored by four `14px` circular slotted corner screws (`50%` radius), framing a rotated `-2.5deg` pixelated waving-cat sticker, a crisp regulatory compliance grid (`.regLabel`), and dashed editable `[ PLACEHOLDER // UPDATE LATER ]` slots.

## Do's and Don'ts

### Do:
- **Do** keep all color, gradient stop, shadow, and font custom properties inside `src/app/globals.css` using canonical `oklch(...)` values and reference them via `var(--token)` in CSS Modules.
- **Do** keep white vinyl bumper cards (`oklch(0.968 0.003 168)`), silver asset tags (`oklch(0.885 0.005 215)`), and `--sticker-ink` (`oklch(0.16 0.002 220)`) bright in both light and dark themes so physical stickers stand out against `--lid-aluminium` and anodized dark obsidian (`oklch(0.225 0.008 242)`).
- **Do** write the engraved hardware wordmark as `lxrdxe7o.dev` (`oklch(0.625 0.005 224)` with top/bottom bevel shadow) while keeping personal prose lowercase `xero`.
- **Do** render unfinished Lab posts as interactive half-peeled `COMING SOON` buttons (`aria-expanded`, `data-peeled`) that reveal an inline draft tease without linking to empty `/lab/[slug]` routes.
- **Do** maintain `68ch` reading measure with `1.72` line-height in `Hubot Sans` for article prose, `tabular-nums` in `Martian Mono` for asset IDs/dates/clock, `>= 44px` tap targets on mobile controls, and static fallbacks under `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** introduce external font CDNs, generic terminal-green scanlines, glassmorphism blur cards, GSAP/Lenis scroll hijacking, or fabricated repository stats/star counts.
- **Don't** turn the system back into an archival file-folder layout, add custom cursor overlays, or expose bare placeholder Twitter/X or LinkedIn links.
- **Don't** apply phosphor neon glows (`oklch(0.855 0.218 136)`) to light mode or to prose cards, nav tapes, or headings outside `sticker-glow`, the footer phosphor tag, and the dark hinge rail accent.
- **Don't** hardcode hex/RGB colors inside component CSS Modules or use dashed borders on active, published content cards.
- **Don't** propagate unclamped sub-11px `cqw` micro-text onto future surfaces or tablet layouts; pair container-scaled lid typography with readable minimum clamps (`>= 0.72rem`).

# xero.dev redesign plan: "The Lid"

> **Archived historical plan.** This document records the original redesign brief. The site has since been rebuilt with The Lid and Meander; current implementation and design facts live in the [documentation index](../README.md), [Meander architecture guide](../architecture/meander-worlds.md), [README](../../README.md), [DESIGN](../../DESIGN.md), [PRODUCT](../../PRODUCT.md), and [AGENTS](../../AGENTS.md). Some aspirational items here (View Transitions API, CSS anchor positioning, file-based content parsing) were not implemented; trust the current docs and source code.

> Original status: direction chosen on the decision page on 2026-12-17.
> Product facts live in [PRODUCT.md](../../PRODUCT.md). The original comp was
> a session artifact and is not included in this repository.

---

## 1. Why replace the current look

The current site is "archival technical brutalist": a beige folder system, an
APPROVED stamp on every card, a technical-stats sidebar, scrambling text, a
custom cursor, and spinning gears. As evidence, it shows three things that
should survive and three that should not.

| Keep (it's you) | Drop (it's costume) |
| --- | --- |
| The pixel cats and the cat-named repos | Folders, stamps, "CLASSIFIED": generic archival props unrelated to you |
| Arch + Hyprland ricer identity, Dhaka, live clock | Effects that get between you and the reading (scramble, glitch, gears, custom cursor, magnetic tabs) |
| Lowercase **xero**, casual first-person voice | Placeholder-ish facts presented as real (timeline, skills, bare Twitter/LinkedIn links) |

You also listed four things the redesign must not be: **corporate or CV-like**,
**gimmicky**, **another dark-terminal dev blog**, or **too cute to read as a
serious engineer**. It also must not be slow on phones. Every decision below is
checked against those five.

---

## 2. The direction: the laptop lid

**The idea:** a ricer's laptop lid is the most personal object a developer
carries. It's a public, self-curated record of what they use, build, and
belong to. On xero.dev the home page *is* that lid: every project and post is a
vinyl sticker, and the newest one is the freshest and the most prominent.

**What no other dev blog can copy:** the stickers are *your* things (KrakenVim,
DeadDrop, the four cats, Arch, Hyprland, Dhaka time). Swap the name and the lid
stops making sense.

### Your note, applied

| You said | Change from the comp |
| --- | --- |
| **"more stickers"** | Go from about 10 to **18–24 stickers**, layered and overlapping at the edges like a real sticker-bombed lid. Add identity stickers: Arch, Hyprland, Neovim, a Bangla **ঢাকা** sticker, a "btw" sticker, a holographic cat, a clear-vinyl sticker, and a glow-in-the-dark one for dark mode. Density is the look. Order is kept by the rules in §2.1. |
| **"the header looks too cartoonish and boring"** | **Remove the header bar entirely.** Navigation becomes **real embossed Dymo label tape** (raised white plastic letters on glossy black or red tape, slightly crooked, with a visible embossing texture) stuck straight onto the lid at the top left. The cartoon "xero" sticker is replaced by the lid's own **manufacturer logo, "lxrdxe7o.dev", engraved tone-on-tone into the aluminium** at the centre, half-covered by stickers the way a real bombed lid hides its brand logo. |

### 2.1 The world (palette and materials)

- **Ground:** bead-blasted aluminium lid (light theme), or a soft-touch matte
  black lid (dark theme, like a ThinkPad). The lid is the page and fills the
  viewport edge to edge, with a hint of rounded lid corner and hinge.
- **Inks:** six flat vinyl inks and nothing else: safety orange, cobalt,
  signal yellow, vinyl black, kiss-cut white, Hyprland teal. No gradients, no
  glows, no grey UI chrome. *(Raise kept from the "Data field" challenger:
  total palette commitment.)*
- **Sticker finishes encode state, not decoration.** *(Raise kept from the
  "Squid skin" challenger: state is drawn on the surface itself.)*
  - glossy and crisp = new
  - matte, scuffed, faded corners = old
  - half-peeled with a curled corner = draft or "coming soon" (this is how
    the placeholder Lab posts show honestly; on hover, focus, or click the
    corner lifts slightly further for a partial peek without ever peeling off
    completely or navigating to a dead page — under `prefers-reduced-motion`,
    show a crisp non-animated tease state instead)
  - holographic = pinned or special
- **Asset tags:** next to every sticker sits a small silver printed asset
  tag (the kind an IT department puts on company laptops) with an ID, kind,
  stack, and date: `PRJ-004 · krakenvim · lua · 2025-11-22`. This is what keeps
  it reading as engineering, not scrapbooking. *(Raise kept from the "Glaze
  shelf" challenger: every item keeps its spec card beside it.)*
- **One shared order: time.** Each sticker keeps its own type voice (the
  KrakenVim sticker looks nothing like the DeadDrop one), but placement follows
  recency: newest is highest, largest, and crispest; oldest is lowest, smaller,
  and worn. *(Raise kept from the "Night market" challenger: every item speaks
  in its own voice, one order holds them.)*

**Colour strategy:** full palette on the lid (Experience surfaces); restrained
on reading surfaces (Lab articles), where the lid shows only as a top band
and the column is calm.

**Light or dark:** the scene is a developer at a desk, laptop lid in daylight,
next to their tiled Hyprland monitor. **Light (aluminium) is the default**, the
initial theme follows `prefers-color-scheme`, and the dark lid is the
alternate. Stickers don't change between themes, because vinyl is vinyl. Only
the metal changes.

### 2.2 Type

None of these faces is on the overused-defaults list (Space Mono, Old Standard
TT, and Courier Prime are all being retired).

| Role | Face | Why |
| --- | --- | --- |
| Display, headings, sticker type | **Hubot Sans** (variable weight and width, OFL) | GitHub's own mechanical grotesque, which developers recognise; the width axis lets each sticker have its own voice from one family |
| Body and long-form reading | **Mona Sans** (variable, OFL) | Hubot's reading sibling; sturdy at 17–19px for long guides |
| Asset tags, Dymo tape, code | **Martian Mono** (variable width) | Condensed width suits the tags; normal width suits code blocks |
| Bangla sticker only | **Hind Siliguri** | Real Bangla on the ঢাকা sticker |

Fluid type scale with `clamp()`, `text-wrap: balance` on headings,
`text-wrap: pretty` on body text, and a 66–72ch reading measure.

### 2.3 Signature interaction: peel

- **Hover or focus** on a sticker: its corner lifts with a curl that shows the
  white backing, a soft shadow appears beneath, and its asset tag brightens.
  No tilt, magnet, or cursor tricks.
- **Click:** the sticker peels off and, using the **View Transitions API**,
  becomes the header of the page it opens (the post's sticker becomes the
  article's title plate). Back reverses the motion and the sticker presses
  back down.
- **Reduced motion:** a straight crossfade with no curl. Touch: tap opens
  immediately, with no hover-only content.
- **Order:** this is the only orchestrated motion on the site. Everything else
  stays still. That answers "too gimmicky."

---

## 3. Surface-by-surface plan

### 3.1 Global chrome (`src/app/layout.tsx`)

- **Remove:** `Sidebar` (technical stats), `TabNavigation` (folder tabs),
  `BackgroundGears`, `CustomCursor`, `ScrollProgressBar`, `SmoothScroll`
  (Lenis), `TextScramble`, `InkBlot`, `StaggeredGrid`, `SectionDivider`,
  `DocumentReel`, `Folder`, `FolderCard`, `Stamp`, the glitch keyframes, and the
  magnetic and tilt hooks.
- **Dependencies:** remove `gsap` and `lenis`. Keep `framer-motion` only if
  drag-to-peel on touch needs it; otherwise remove it and use CSS plus View
  Transitions.
- **New:** `DymoNav` (embossed tape links plus the theme switch as a tape
  toggle), placed on the lid on every page. The live Dhaka clock moves onto a
  sticker (home) and a small asset tag (all other pages).
- Native scrolling everywhere (no smooth-scroll hijack).

### 3.2 Home `/`: the lid (Experience)

**First viewport:** one lid seen from straight above, filling the viewport. The
engraved "lxrdxe7o.dev" logo sits at the centre, partly hidden. Dymo-tape nav is
at the top left. The **newest thing** (post *or* project, chosen automatically
by date) is the largest, glossiest sticker in the top-left quadrant, with a
working "read →" or "repo →". There are 18–24 stickers around it, and each
content sticker has an asset tag.

**Sticker inventory (to author):**

| Group | Stickers |
| --- | --- |
| Posts | One per Lab post, title set as live text on a vinyl shape; drafts appear half-peeled |
| Projects | dotfiles, xero-shell, DeadDrop, hachi, KrakenVim (each in its own sticker voice) |
| Cats | shiro-nekoo-115, tora-neko-311, kuro-nekoo-215, mikeneko, as pixel-cat vinyl from the existing art; each links to its repo |
| Identity | Arch, Hyprland, Neovim, ঢাকা (Bangla), live clock "DHAKA 08:14 BST", "btw", holographic cat, a clear-vinyl sticker, and a glow-in-the-dark sticker kept as the dark-mode easter egg (subdued pale vinyl on the light aluminium lid; soft phosphor glow on the matte black dark lid) |

**Below the lid edge: "inventory."** A full, semantic, scannable list of every
item on the lid (asset ID · kind · name · stack · date · link), sorted by date.
This is the recruiter's 30-second view and the screen-reader/keyboard path,
and it keeps the lid from being the only way to find things. On scroll, the
lid slides up under the inventory using a CSS scroll-driven animation
(`animation-timeline: view()`).

**Keyboard and screen readers:** stickers are links in DOM order by recency
(not by visual position), with visible focus rings drawn as a cobalt
kiss-cut outline.

### 3.3 Lab index `/lab` (Read)

- A top lid band holds the Dymo nav and the Lab's own tape label.
- Posts are a time-ranked list. Each row has the post's sticker as a
  thumbnail, the title in Hubot Sans, a one-line description, an asset tag
  (`LAB-002 · arch-linux · hyprland · 2026-01-18`), and reading time.
- **Tag filters become real:** stateful and stored in the URL
  (`?tag=hyprland`) as small Dymo-tape chips. (They're presentational today.)
- "Coming soon" posts appear as half-peeled rows that lift slightly further on
  hover, focus, or click for a partial reveal without ever completing or
  navigating to an empty route (under `prefers-reduced-motion`, show a crisp
  static tease state).

### 3.4 Article `/lab/[slug]` (Read: the most important page)

- The post's sticker is the title plate (the view-transition target from the
  lid or the index). Below it are the asset tag, date, and reading time.
- The reading column is on a calm ground (lid metal lightened in light mode,
  darkened in dark mode), 68ch, Mona Sans at 18px or so.
- **Code blocks:** vinyl-black plates. The filename or language sits in an
  asset tag at the top left, and a **Dymo-tape "copy" button** sits at the top
  right (with a copied state). Directory trees and tables get their own styled
  treatments; the dotfiles guide is the test case.
- **Table of contents:** asset tags in the right margin on wide screens
  (sticky, current section highlighted); a collapsible tape on phones.
- **End of post:** a "next" sticker for the next post, plus the related repo's
  sticker. This answers the principle that every page has a way onward.
- **Must not:** no lid collage behind the text, and no motion while reading.

### 3.5 About `/about` (Experience, light)

The **underside of the same laptop**, with a regulatory label (the
model/serial/compliance sticker every laptop has), written straight:
`MODEL: xero · ASSEMBLED IN: Dhaka, BD · OS: Arch Linux · WM: Hyprland ·
EDITOR: Neovim`. Pixel-cat avatar as a sticker. The bio is in your voice.
**The timeline and skills are placeholders.** The plan builds clearly marked
placeholder slots so xero can update them later (Twitter/X and LinkedIn links
stay hidden until provided later).

### 3.6 Contact `/contact`

One big sticker: "say hi". The email is on a Dymo tape that copies on click
(with a confirmation) and also works as a `mailto:`. GitHub appears as a
sticker. Twitter/X and LinkedIn are **hidden until the real URLs exist**
(today they point at bare domains).

### 3.7 404 and loading

- **404:** the adhesive ghost of a peeled-off sticker (a faint residue
  outline) with "someone peeled this one off," plus the confused pixel cat
  and a link home.
- **Loading:** a single sticker being smoothed down. No spinners.

---

## 4. Modern platform features used (and why)

Each one does a real job; none is there just to be trendy.

| Feature | Job |
| --- | --- |
| **View Transitions** (React 19 `<ViewTransition>` / Next 16 `experimental.viewTransition`) | The peel-to-page morph. One flag in `next.config.mjs`, which stays minimal. |
| **CSS scroll-driven animations** | The lid sliding under the inventory, with no JS scroll listeners |
| **CSS anchor positioning** | Tethers each asset tag to its sticker; falls back to static placement |
| **OKLCH tokens + `color-mix()` + `light-dark()`** | One token set for both lids; wear and fade states mix ink toward the metal |
| **Container queries** | Stickers size themselves to the lid region, not the viewport |
| **`@starting-style`** | One lid "press-down" entrance on first load; nothing on later navigations |
| **Variable fonts (wdth/wght)** | Per-sticker type voices from two families, which keeps the font payload small |
| **`text-wrap: balance / pretty`** | Clean headings and paragraph endings in articles |
| **Tactile materiality (post-flat)** | Real aluminium, vinyl, and embossed-tape textures as small rasters instead of flat vector clip-art. This is also the direct fix for "cartoonish." |

---

## 5. Build sequence

The build follows the skill's comp-led path, because the chosen comp is the
reference the finished build is checked against.

1. **Comp round.** Keep the chosen comp as option one, and generate two
   variations that apply your note (denser sticker bombing; embossed Dymo
   nav and engraved logo instead of the header bar). You approve one.
   Output: approved comp in `.impeccable/mocks/`.
2. **Spec and assets.** Turn the approved comp into a region spec. Produce
   the raster plates: aluminium and soft-touch textures, Dymo tape texture,
   the engraved-logo plate, and sticker artwork (transparent PNG to
   AVIF/WebP). Reuse the three existing pixel cats as the base for the cat
   stickers. Every raster keeps its generation prompt embedded.
3. **Foundations.** Rewrite the `globals.css` tokens (OKLCH palette, two lid
   themes, type scale, spacing, sticker/tape/tag tokens) and load the new
   fonts via `next/font`. Remove the retired components, hooks, and
   dependencies listed in §3.1. Update `AGENTS.md` and `src/AGENTS.md` to
   describe the new world.
4. **Data.** Add a `src/lib/projects.ts` with dates and stack (needed to
   compute the "newest thing"). Make `content/posts/*.md` the single source
   of truth for posts, parsed at build time, so `blogData.ts` stops drifting.
   Add a draft flag for "coming soon."
5. **Components.** `Lid`, `Sticker` (finishes: gloss/matte/worn/peeled/holo/clear/glow),
   `AssetTag`, `DymoTape` (link, button, and toggle variants), `Inventory`.
6. **Pages.** Home lid and inventory, then Lab index with real filters, then
   the article (the most important page), then About, Contact, 404, and
   loading.
7. **Motion.** The peel interaction, View Transitions, the scroll-driven lid
   exit, and the reduced-motion path. Nothing else moves.
8. **Responsive, accessibility, performance.**
   - Phones: the lid goes portrait and stickers re-pack into a dense
     two-column collage with tags inline. No hover dependence.
   - Keyboard order by recency, focus rings, alt text on every art sticker,
     and contrast checked on both lids (WCAG AA, AAA for article body).
   - Budget: LCP under 2.0s on mid-range mobile, under 150KB of sticker
     imagery above the fold, zero layout shift from stickers (explicit
     sizes), and no main-thread JS for motion.
9. **Finish review.** Capture desktop and mobile shots, run the automated
   design checks, do the independent finish review against the approved comp,
   then generate `DESIGN.md` and `.impeccable/design.json` from the built
   site.

**Done means:** every route is rebuilt in the lid world (no leftover folders
or stamps); a reviewer can't mistake it for a dark-terminal blog or a CV
template; an article reads as well as the best dev blogs; and the phone build
is fast and has no hover-only content.

---

## 6. Confirmed decisions

1. **Placeholder content:** Keep the About timeline and skills as clearly marked
   placeholder slots and keep the bare Twitter/X and LinkedIn links hidden;
   xero will update them later.
2. **"Coming soon" posts:** Show them as half-peeled stickers/rows; hover,
   focus, and click peel the corner slightly further for a partial tease without
   ever completing the reveal or opening an empty route (under
   `prefers-reduced-motion`, show a static tease state).
3. **Engraved lid logo:** `lxrdxe7o.dev`.
4. **Glow-in-the-dark sticker:** Keep it as the single dark-mode easter egg
   (pale vinyl in light mode, phosphor glow on the dark matte lid).

---

## 7. Risks and how the plan handles them

| Risk | Mitigation |
| --- | --- |
| Tips into **cute or scrapbook** | Asset tags on every sticker, a strict six-ink set, time-ranked placement, real-material rendering instead of cartoon vectors, and a straight, calm article page |
| **Gimmicky** | Exactly one motion (peel); no cursor, scramble, gears, or parallax; reduced motion respected |
| **Slow on phones** | Stickers as small AVIF/WebP with explicit sizes; CSS-only motion; GSAP and Lenis removed; the lid re-packs on phones instead of scaling down |
| **Sticker trend dates quickly** | The stickers are your real projects and identity, not trend decoration. The system (tags, time order, finishes as state) outlasts the look |
| **Lid becomes the only navigation** | The semantic inventory list below the lid, plus Dymo nav on every page |

---

## Appendix: decision record

- Visual direction chosen from three options: **Laptop lid** (dealt by the
  roll, chosen), Rickshaw art (alternate), and the usual dev blog. Comps are
  in `.impeccable/mocks/decision/`. Note that the comps contain post titles
  the image model invented; only the dotfiles and KrakenVim posts are real.
- Challengers weighed and declined, with what the lid kept from each: Glaze
  shelf (a spec card beside every item), Night market (individual voices,
  one shared order), Data field (total ink commitment), Squid skin (state
  drawn on the surface). Still in the re-roll pool: rail split-flap board and
  design-annual plate section.
- Your note on the chosen comp: "more stickers, the header looks too
  cartoonish and boring" (applied in §2).
- Seed reference: `seed:8d8982f82adbec58`.

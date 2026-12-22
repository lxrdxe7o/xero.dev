# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** fellow developers, especially Linux/Arch/Hyprland ricers and Neovim users, who arrive from a search, a dotfiles thread, or GitHub, and read a Lab post to get a setup working or steal an idea.
- **Secondary:** recruiters and hiring managers who arrive from a CV or GitHub profile and want a quick, credible read on who xero is and what he builds.

## Product Purpose

xero.dev is the personal blog and project index of xero (GitHub `lxrdxe7o`), an avid Linux enthusiast in Dhaka. It is a personal space first: a place to write, publish setups, and show work. Success, in rough order: readers finish a post and come back for the next one (the Lab is the core); people go to GitHub and star, clone, or install something; people reach out (email, DM, job conversation).

## Positioning

A specific person's workshop, not a template portfolio: an Arch + Hyprland ricer in Dhaka who names projects after cats (shiro, tora, kuro, mikeneko) and writes full, reproducible setup guides. The site should read as made by this person, impossible to swap onto another dev's name.

## Operating Context

- Readers often come straight to an article URL and read long-form guides with tables, directory trees, and many code blocks, frequently copying commands.
- Recruiters skim on desktop or phone in under a minute: name, what he builds, links out.
- Hosted on Vercel; content authored by xero himself in Markdown.

## Capabilities and Constraints

- Astro owns the routes and static output; React 19 supplies interactive route views. TypeScript, CSS Modules, and global design tokens are described in [AGENTS.md](./AGENTS.md). No server or edge adapter is required.
- Routes: `/` (Meander home world and project/Lab inventory), `/about`, `/lab` (URL-synced `?tag=` filters), `/lab/[slug]` (published articles), `/contact`, and the custom 404 route.
- Active article data and draft state live in `src/lib/blogData.ts`; only published posts generate `/lab/[slug]` routes. `content/posts/` is legacy reference content, not loaded at runtime.
- The curated public repository inventory lives in `src/lib/projects.ts`; `src/lib/guideWorlds.ts` maps published guide slugs to their Meander stills and clips.
- The visual system combines "The Lid" materials—warm ivory enamel, die-cut vinyl, embossed Dymo tape, and an espresso dark theme—with Meander's pre-rendered 3D worlds on the site routes. Reading and inventory surfaces remain calm and legible.
- Dark theme toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, and is initialized synchronously before paint. The site keeps native scrolling; the Meander engine links scroll progress to pre-rendered scene video and uses still-image presentations for reduced-motion preferences. There is no smooth-scroll hijack, GSAP/Lenis/Framer Motion dependency, or custom cursor.
- Draft Lab posts render as interactive half-peeled buttons (`aria-expanded`, `data-peeled`) and never generate dead routes.

## Brand Commitments

- The **xero** handle, written lowercase, with a casual first-person voice.
- The engraved lid logo uses **lxrdxe7o.dev**, while personal copy keeps the lowercase **xero** handle.
- **Pixel-cat stickers** (`public/images/cats/`) and cat-inspired repo names (shiro-nekoo-115, tora-neko, kuro-nekoo-215, mikeneko).
- **Arch Linux / Hyprland ricer identity**.
- **Dhaka roots** and the **live local clock** (Asia/Dhaka).
- **The Lid** is the committed material system: warm ivory/espresso laptop surfaces, die-cut vinyl, embossed Dymo tape, an engraved hardware wordmark, and calm technical paper. Meander's pre-rendered worlds are a cinematic layer over that system, not a replacement for its accessible controls and reading surfaces. The earlier archival / file-folder / brutalist look is retired.

## Evidence on Hand

- Current article titles, publication state, and draft status are maintained in `src/lib/blogData.ts`; do not infer availability from archived plans or legacy Markdown.
- Selected public projects and their links are maintained in `src/lib/projects.ts`; other public repositories remain discoverable from the GitHub profile.
- Three pixel cat images: hero, wave, confused.
- Email: ishrak7106@gmail.com. GitHub: lxrdxe7o.
- **Confirmed placeholders (xero will replace):** the About timeline and skills list remain clearly marked `[ PLACEHOLDER // UPDATE LATER ]` slots. The public GitHub profile links to LinkedIn; do not invent stats, employers, or testimonials.

## Product Principles

1. The writing is the product: a Lab post must be the best-reading page on the site.
2. Personal over professional polish: show the person (cats, Dhaka, the rice), not a CV template.
3. Prove with real work: link to real repos and real setups; never fake numbers.
4. Every page has a way onward: next post, the repo, or a way to say hi.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion`; effects are decoration, never required to read or navigate.
- Meander scenes keep native scrolling and use poster stills when reduced motion is requested; navigation and scene actions remain semantic HTML.
- Hover, peel, and embossed-tape effects are enhancements only: keyboard focus must stay visible, drafts expose `aria-expanded` state, and touch layouts keep interactive targets at least `44px` with no hover-only content.
- Long-form code-heavy reading must hold contrast and legibility in both themes.

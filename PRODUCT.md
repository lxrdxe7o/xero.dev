# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** fellow developers, especially Linux/Arch/Hyprland ricers and Neovim users, who arrive from a search, a dotfiles thread, or GitHub, and read a Lab post to get a setup working or steal an idea.
- **Secondary:** recruiters and hiring managers who arrive from a CV or GitHub profile and want a quick, credible read on who xero is and what he builds.

## Product Purpose

xero.dev is the personal blog and project index of xero (GitHub `lxrdxe7o`), a self-taught developer in Dhaka. It is a personal space first: a place to write, publish setups, and show work. Success, in rough order: readers finish a post and come back for the next one (the Lab is the core); people go to GitHub and star, clone, or install something; people reach out (email, DM, job conversation).

## Positioning

A specific person's workshop, not a template portfolio: an Arch + Hyprland ricer in Dhaka who names projects after cats (shiro, tora, kuro, mikeneko) and writes full, reproducible setup guides. The site should read as made by this person, impossible to swap onto another dev's name.

## Operating Context

- Readers often come straight to an article URL and read long-form guides with tables, directory trees, and many code blocks, frequently copying commands.
- Recruiters skim on desktop or phone in under a minute: name, what he builds, links out.
- Hosted on Vercel; content authored by xero himself in Markdown.

## Capabilities and Constraints

- Astro with the React 19 integration, TypeScript, CSS Modules plus `globals.css` tokens (see AGENTS.md). Static output on Vercel; no server or edge adapter is required.
- Routes: `/` (laptop-lid hero and project/Lab inventory), `/about`, `/lab` (Lab index with URL-synced `?tag=` filters), `/lab/[slug]` (statically generated published articles), `/contact`.
- Active article data lives in `src/lib/blogData.ts` (two published guides plus five `Content coming soon...` drafts). `content/posts/` holds legacy source Markdown and is currently out of sync; it is not read at runtime.
- Project and cat repo inventory lives in `src/lib/projects.ts` (`PRJ-001`..`PRJ-009`) and is rendered by `src/app/page.tsx` as an Astro-hydrated React page.
- The visual system is "The Lid": warm ivory enamel laptop-lid home (`oklch(0.885 0.026 84)`) with die-cut vinyl sticker plates and embossed Dymo tape controls; matte espresso dark lid (`oklch(0.24 0.012 66)`) with a single phosphor cat glow. Reading and inventory surfaces stay on calm paper ledgers.
- Dark theme toggles `data-theme="dark"` on `<html>`, persists in `localStorage('theme')`, and is initialized synchronously before paint. Motion is CSS-only (native scrolling, no GSAP/Lenis/Framer Motion, no custom cursor) and respects `prefers-reduced-motion`.
- Draft Lab posts render as interactive half-peeled buttons (`aria-expanded`, `data-peeled`) and never generate dead routes.

## Brand Commitments

- The **xero** handle, written lowercase, with a casual first-person voice.
- The engraved lid logo uses **lxrdxe7o.dev**, while personal copy keeps the lowercase **xero** handle.
- **Pixel cats** (`public/images/cats/`) and the **cat naming** of projects (shiro-nekoo-115, tora-neko-311, kuro-nekoo-215, mikeneko).
- **Arch Linux / Hyprland ricer identity**.
- **Dhaka roots** and the **live local clock** (Asia/Dhaka).
- **The Lid** is the committed visual system: warm ivory/espresso laptop lid, die-cut vinyl stickers, embossed Dymo tape, engraved hardware wordmark, and calm technical paper surfaces. The earlier archival / file-folder / brutalist look is retired.

## Evidence on Hand

- Real article: "The Complete Guide to Setting Up Xero's Dotfiles on Arch Linux" (2026-01-18), plus "KrakenVim: My NeoVim Setup, Zero to IDE" (2026-01-15) in `src/lib/blogData.ts`. Several other Lab entries are `Content coming soon...` placeholders.
- Nine project repos under `github.com/lxrdxe7o` listed in `src/lib/projects.ts` and rendered in the home inventory (dotfiles, xero-shell, DeadDrop, hachi, KrakenVim, and the four cat-named repos).
- Three pixel cat images: hero, wave, confused.
- Email: ishrak7106@gmail.com. GitHub: lxrdxe7o.
- **Confirmed placeholders (xero will replace):** the About timeline and skills list remain clearly marked `[ PLACEHOLDER // UPDATE LATER ]` slots. No Twitter/X or LinkedIn links are rendered; keep those placeholders hidden until real URLs exist. Do not build on placeholders as facts; do not invent stats, stars, employers, or testimonials.

## Product Principles

1. The writing is the product: a Lab post must be the best-reading page on the site.
2. Personal over professional polish: show the person (cats, Dhaka, the rice), not a CV template.
3. Prove with real work: link to real repos and real setups; never fake numbers.
4. Every page has a way onward: next post, the repo, or a way to say hi.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion`; effects are decoration, never required to read or navigate.
- Hover, peel, and embossed-tape effects are enhancements only: keyboard focus must stay visible, drafts expose `aria-expanded` state, and touch layouts keep interactive targets at least `44px` with no hover-only content.
- Long-form code-heavy reading must hold contrast and legibility in both themes.

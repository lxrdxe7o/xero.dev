# Meander Worlds

Meander is the route-level cinematic layer used alongside The Lid's shared
materials and reading surfaces. Its worlds are pre-rendered video clips with
poster stills; the browser scrolls normally while the engine maps scroll
progress to the configured scene sequence.

## Route Map

| Route | React view | Media directory |
| --- | --- | --- |
| `/` | `MeanderPortfolio` | `public/meander/assets/` and `public/meander/assets/vid/` |
| `/about` | `MeanderAbout` | `public/meander/assets/about/` |
| `/lab` | `MeanderLab` | `public/meander/assets/lab/` |
| `/lab/[slug]` | `MeanderGuidePrelude` + article view | `public/meander/assets/guides/` |
| `/contact` | `MeanderContact` | `public/meander/assets/contact/` |
| `/404` | `MeanderNotFound` | `public/meander/assets/notfound/` |

The Astro files in `src/pages/` own routing, metadata, and static guide
generation. The React views are in `src/components/`; article content and
tables of contents remain in the existing Lab view.

## Engine and Data

- `src/lib/meander-engine.js` exports `mountMeander(container, config)`.
- `src/lib/meander-engine.d.ts` defines the typed configuration, scene/connector
  assets, playback state, and instance controls (`destroy`, `jumpTo`, `layout`,
  and motion override).
- `MeanderWorldShell` is the shared integration point for world playback and
  route-level controls. Use the existing shell rather than mounting a second
  engine independently.
- `src/lib/guideWorlds.ts` maps published guide slugs to their guide-specific
  poster and clip assets.
- `src/lib/blogData.ts` remains the source of article content and whether a
  guide is published or a draft. `src/lib/projects.ts` remains the source of
  the curated project inventory.

Scene posters are stored beside their route's media clips. Route-specific
editorial thumbnails are grouped under `public/meander/assets/editorial/`.
Keep asset paths rooted at `/meander/assets/` so they resolve from every
static route.

## Adding or Updating a Guide World

1. Update the guide in `src/lib/blogData.ts`; do not edit the legacy
   `content/posts/` copy expecting it to change the live site.
2. Add or update its slug-to-media mapping in `src/lib/guideWorlds.ts`.
3. Place the poster and clip in `public/meander/assets/guides/` and reference
   their public URLs from the mapping.
4. Keep the guide published state intentional. Drafts must not generate
   `/lab/[slug]` routes.
5. Run `npm run check`, `npm run lint`, and `npm run build`.

## Accessibility and Motion

- Preserve native page scrolling; the engine does not replace the browser's
  scroll behavior with a smooth-scroll system.
- Honor `prefers-reduced-motion` with still-image presentation rather than
  requiring video movement to understand or navigate the page.
- Keep all scene actions reachable by keyboard, with visible focus and
  touch-sized controls. Scene text and actions must remain available as
  semantic HTML rather than existing only inside video imagery.
- Keep guide-reading content on the calm paper surface below the cinematic
  prelude.

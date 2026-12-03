# Portfolio v2: architecture

A personal portfolio in React + TypeScript + Vite + SQLite, deployed as a static site on Vercel. The December 2026 redesign is a single long home page in a Notion-style look, built from the approved prototype in `public/proto/`.

## Pages (React Router)
| Path | Page | Folder |
|---|---|---|
| `/` | Hero with lanyard card, workspace window, statement and orbit, Projects hub, Experience, Competitions, Learning carousel, Toolbox, Certificates | `src/pages/home` |
| `/learning/:slug` | One seminar, article or note | `src/pages/learning` |
| `/design-system` | Living design system: colors, type, fonts, shapes, components | `src/pages/design-system` |
| `*` | 404 | `src/pages/not-found` |

The nav has Home, Projects, Toolbox and Resume (the Drive PDF). `vercel.json` rewrites every path to `index.html`; static files win first.

## Content: SQLite as the source of truth, read at build time
- `data/portfolio.sql` holds the schema and all content. `vite/sqlite-content.ts` runs it in `node:sqlite` and serves `virtual:portfolio` as JSON.
- In `build`, posts and notes are filtered to `status = 'published'`. In `dev`, drafts show with a Draft label.
- `src/content/parse.ts` is the one boundary that parses JSON into types. Unions (event kinds, link labels, statuses) are checked there.
- Highlights: `project_stat` (one number and label) or `project_flow_step` (ordered steps) per project, never both; the parser rejects both. Experience rows carry an optional `stat_value` and `stat_label`.
- Posts carry an optional `body`; paragraphs are split on blank lines.

## Design system
- Tokens live in `src/styles.css`: paper `#f6f5f4` background, white cards with a 1px `rgba(0,0,0,.08)` hairline, ink `#000`, graphite `#615d59` body text, blue `#0075de` for the one primary action, and marigold, coral, sky and midnight as panel colors. The Tailwind `@theme` names (bg, surface, ink, muted, line, accent) map to the same values. There is no dark mode.
- Shared classes (`.wrap`, `.btn*`, `.pill-word`, `.tag`, `.link-draw`) are in `src/styles.css`. Page CSS is per folder: `src/shell/shell.css` and `src/pages/home/home.css`.
- Fonts: Inter for everything, Source Serif 4 for project stat labels. Instrument Serif, Mynerve and JetBrains Mono remain for the learning and design-system pages.
- `src/pages/home/look.ts` holds per-project colors, tag tones, short highlight labels and Simple Icons slugs.
- `src/react-bits/` holds AnimatedContent, GradualBlur and Lanyard (three.js, lazy-loaded) from React Bits, typed as TSX.

## Motion
- Hero copy rises in; the lanyard card swings in on load.
- The workspace window replays its build-up every 9 seconds, with a pause button.
- The statement turns from gray to ink once in view; tech icons orbit the profile card, with a pause button.
- Grids rise in with GSAP ScrollTrigger (AnimatedContent). A page-wide blur fades the bottom edge (GradualBlur).
- Projects: picking a project redraws SVG wires with a pulse into the detail card. `#<project-slug>` in the URL selects that project.
- Learning: a 3D orbit carousel (`carousel-engine.ts`) at 900px and up; a plain grid below that or with reduced motion.
- `prefers-reduced-motion` turns movement off and never hides content.

## Content rule
Never write portfolio copy the owner did not give. A missing piece renders `<Needed what="..." />` in dev only, and the owner is asked.

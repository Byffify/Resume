# Portfolio v2: architecture

A personal portfolio in React + TypeScript + Vite + SQLite, deployed as a static site on Vercel. The November 2026 redesign follows the structure of juliannawang.framer.website (sentence hero, filter chips, statement-led sections, a separate About page) in an Apple-style neutral look.

## Pages (React Router)
| Path | Page | Folder |
|---|---|---|
| `/` | Hero, filter chips, Projects / Experience / Competitions / Learning | `src/pages/home` |
| `/about` | Draggable photos, Who I am, How I work, Outside of code, Toolbox, Certificates, contact | `src/pages/about` |
| `/learning/:slug` | One seminar, article or note | `src/pages/learning` |
| `/design-system` | Living design system: colors, type, fonts, shapes, components | `src/pages/design-system` |
| `*` | 404 | `src/pages/not-found` |

The nav has Home, About me and Resume (the Drive PDF). `vercel.json` rewrites every path to `index.html`; static files win first.

## Content: SQLite as the source of truth, read at build time
- `data/portfolio.sql` holds the schema and all content. `vite/sqlite-content.ts` runs it in `node:sqlite` and serves `virtual:portfolio` as JSON.
- In `build`, posts and notes are filtered to `status = 'published'`. In `dev`, drafts show with a Draft label.
- `src/content/parse.ts` is the one boundary that parses JSON into types. Unions (event kinds, link labels, statuses) are checked there.
- Highlights: `project_stat` (one number and label) or `project_flow_step` (ordered steps) per project, never both; the parser rejects both. Experience rows carry an optional `stat_value` and `stat_label`.
- Posts carry an optional `body`; paragraphs are split on blank lines.

## Design system
- Tokens live in `src/styles.css`: Apple neutrals (`#1D1D1F` ink, `#F5F5F7` surface), one blue accent for every interactive job, green only for the open-to-work status. Dark mode redefines the same tokens under `.dark`.
- Fonts (`src/theme/fonts.ts`): SF Pro on Apple devices, Inter elsewhere; Instrument Serif italic for one or two accent words; Mynerve handwriting for personal labels; JetBrains Mono for small uppercase labels.
- Each section uses its own pattern so the page never repeats one card: dark feature card and split cards (projects), pull quote (experience), results board (competitions), photo card, editorial text and sticky notes (learning).

## Motion
- Hero phrases blur in one after another. Sections and cards rise 24px and fade once.
- Filter chips: the active pill slides between chips; sections leave and enter with a short fade.
- Page changes fade; links with a hash scroll to the section once it mounts.
- About: photos are draggable inside a full-width area; How I work words turn from gray to ink as they scroll into view.
- `prefers-reduced-motion` turns movement off and never hides content.

## Content rule
Never write portfolio copy the owner did not give. A missing piece renders `<Needed what="..." />` in dev only, and the owner is asked.

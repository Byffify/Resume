# Portfolio v2: architecture

Goal: build the winning design (`design/ui-loop/final/`) as a real website in React + TypeScript + Vite + SQLite, with more interaction than the canvas: the page answers the visitor's actions. It deploys as a static site on Vercel.

## Content: SQLite as the source of truth, read at build time
- `data/portfolio.sql` holds the schema and all content. One file, reviewable in git, no binary DB.
- A Vite plugin (`vite/sqlite-content.ts`) opens `new DatabaseSync(':memory:')` from `node:sqlite` (built into Node 22+, no extra dependency), runs the SQL file, and queries each table. It exports the result as the virtual module `virtual:portfolio`. The browser gets JSON, never SQLite.
- `src/content/` is the one place that parses the virtual module into the types below (the boundary). Everything else trusts the types.

### Tables
```
profile(name, headline, summary, study, location, email, resume_href, updated_label)
link(id, scope, label, href, sort)      -- scope: 'profile' | 'contact'
project(slug PK, title, kind, role, summary, sort)
project_link(project_slug, label, href, sort)   -- label: 'Live' | 'Code'
tech(name PK)
project_tech(project_slug, tech_name, sort)
skill_group(name PK, sort)
skill(group_name, tech_name, sort)
experience(id, title, org, period, period_short, detail, sort)
```
`tech` is shared vocabulary. A project's stack and a skill are both foreign keys to `tech.name`, so the skill-to-project highlight needs no string matching across files.

### Types (`src/content/types.ts`)
```ts
type TechName = string & { readonly __brand: "TechName" };
type SectionId = "projects" | "experience" | "skills" | "contact";
interface Project { slug: string; title: string; kind: string; role: string; summary: string; stack: TechName[]; links: { label: "Live" | "Code"; href: string }[] }
interface SkillGroup { name: string; items: TechName[] }
interface Portfolio { profile: Profile; projects: Project[]; experience: Experience[]; skills: SkillGroup[]; contacts: ContactLink[] }
```
`SECTIONS: readonly { id: SectionId; label: string }[]` is one registry. The nav, the scroll spy and the section anchors all read it.

## Interaction state (one owner each)
| State | Owner | Shape |
|---|---|---|
| Highlighted tech | `src/interaction/tech-focus.tsx` (context) | `TechName \| null`, plus a `pinned` flag when set by click, so hover doesn't clear it |
| Active section | `src/shell/use-active-section.ts` | `SectionId \| null` from IntersectionObserver |
| Copy email | `src/sections/contact/copy-email.tsx` | `"idle" \| "copied" \| "failed"`, back to idle after 2 s |

## Motion plan (a deliberate set, not a fade-in on every section)
1. The name: BlurText (React Bits), word by word, once on load. It's visible at once under reduced motion.
2. The rest of the hero (headline, meta, summary, actions) rises 8 px and fades in, once, 80 ms apart, after the name.
3. Nav: a 1px scroll-progress line under the bar, and the active section link has an underline that slides between links (`layoutId`).
4. Projects: hovering or focusing a row draws the title underline, and the ↗ arrow moves 2 px.
5. Tech highlight: every stack word in Projects is a button. Hover or focus highlights that tech in every project and dims the projects that don't use it to 35%. Click pins it. In Skills, each tech used by a project is a button that scrolls to Projects and pins that tech. Esc or "Clear" unpins. A live region reads the count, for example "React: 2 projects".
6. Contact: a copy-email button whose icon changes to a check and says "Copied". The email is also a mailto link.
7. Links: the underline draws on hover. Buttons: darker on hover, scale 0.98 on press.
8. `prefers-reduced-motion`: no movement anywhere, and nothing stays hidden.

## Folders (one feature, one folder; a feature imports another feature only through its index.ts)
```
data/portfolio.sql
vite/sqlite-content.ts
src/main.tsx, src/App.tsx, src/styles.css
src/content/        types.ts, parse.ts, index.ts
src/shell/          nav, scroll progress, use-active-section, footer
src/interaction/    tech-focus
src/motion/         BlurText, reveal helpers
src/sections/hero | projects | experience | skills | contact
```
Design tokens are in `design/ui-loop/summary.md`. The visual reference is `design/ui-loop/final/*.png`.

## Addendum, 27 Nov 2026: theme, events, notes, posts

### Theme (light/dark)
- Shape follows shadcn's Vite dark mode doc (https://ui.shadcn.com/docs/dark-mode/vite): `type Theme = "light" | "dark" | "system"`, a ThemeProvider with `storageKey = "vite-ui-theme"` and `defaultTheme = "system"`, plus `useTheme()`. Lives in `src/theme/`.
- The button is one click that switches the resolved theme light ↔ dark (no dropdown). Icons: lucide-react `Sun` and `Moon` with shadcn's rotate/scale swap (`scale-100 rotate-0 dark:scale-0 dark:-rotate-90` / `absolute scale-0 rotate-90 dark:scale-100 dark:rotate-0`). The aria-label names the theme it will switch to.
- No flash: a small inline script in `index.html` sets the `dark` class on `<html>` before first paint, from localStorage or prefers-color-scheme. While the theme is "system", it follows system changes live.
- Tokens are CSS variables under `:root` and `.dark`. Dark: bg #0A0A0A, ink #EDEDED, ink-2 #C9C9C9, muted #A3A3A3, line #262626. The highlight pill and solid buttons invert. Every text pair must stay ≥ 4.5:1.

### Content: 3 new tables
```
event(slug PK, date TEXT 'YYYY-MM', title, kind, track, role, detail, sort)   -- kind: 'Competition' | 'Seminar' | 'Workshop'
event_link(event_slug, label, href, sort)                                     -- label: 'Certificate' | 'Project' | 'Slides'
note(slug PK, date TEXT 'YYYY-MM-DD', title, body, status)                    -- status: 'draft' | 'published'
note_tag(note_slug, tag, sort)
post(slug PK, date TEXT 'YYYY-MM-DD', title, excerpt, href, status)           -- href is NULL only while status = 'draft'
```
- The plugin knows the Vite command. In `build`, it selects only `status = 'published'`, so drafts never reach production. In `dev`, drafts show with a "Draft" label so the owner can see the components.
- `parse.ts` rejects a published post without `href`, and any kind or label outside its union.
- A section with no rows is hidden, along with its nav link. `SECTIONS` gets a `hasContent(portfolio)` per entry.

### Content rules
- Events are real. UniHack moves out of Experience into Events. Seminars: none yet, so there are no seminar rows.
- Notes and posts have no real published content yet. Seed rows are `draft`, written only from facts in the owner's vault, and the owner reviews them before publishing.

### Section order
Projects, Experience, Events, Posts, Notes, Skills, Contact. On mobile the nav row scrolls sideways, the page itself never does.

## Addendum, 28 Nov 2026: event photos, takeaways, credit
```
event_photo(event_slug, src, alt, sort)        -- src is a file under public/events/<slug>/
event_takeaway(event_slug, text, sort)
event_credit(event_slug PK, name, href)        -- who took the photos or wrote the summary
```
- An event row shows its takeaways in a closed `<details>` ("Key takeaways (n)"), then a 3-up photo grid. A photo opens in a native `<dialog>` lightbox: arrow keys move, Esc or the backdrop closes, focus returns to the thumbnail.
- When photos or takeaways come from someone else, `event_credit` names them and links the original post under the photos.

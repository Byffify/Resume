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

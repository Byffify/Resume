# ui-craft-loop: 3-round summary (27 Nov 2026)

Brief: a portfolio that reads like a clear CV. One column, white and grays, for recruiters and engineers hiring fullstack interns. Designed in FigCraft using `rounds/*.mjs` and `lib/figcraft.mjs`. Rerun with `node rounds/<file>.mjs`.

| Round | Direction | Component or reference | Score after fix | Strengths | Weaknesses left |
|---|---|---|---|---|---|
| 1 | One 680px column, Inter only, chips, gray labels | React Bits BlurText (name) | 7 (from the round 2 critique) | Content is real and readable | After the fix it gained a gutter, but labels were still above the name |
| 2 | Top nav, 68px serif name, timeline rail (21st.dev) | 21st.dev Experience Timeline, BlurText | 7 (from the round 3 critique) | Serif headings became a system | The timeline was in one section only (removed in the refine) |
| 3 ⭐ | CV gutter + serif/sans/mono (stacks in mono), gutter labels on the content baseline | BlurText | **8** (final critique) | Clear hierarchy, every gray passes AA (7:1), mobile reads cleanly | Originality 6. Two P2 items are listed below. |

Before-fix scores: R1 6 · R2 7 · R3 7. Nielsen went 23 → 23 → 26 (of 32).

**Winner: round 3 refined.** Files: `ui-loop/round-3/refined/` (desktop.png, mobile.png, design.figcraft). Source: `rounds/round-3-refined.mjs`.

## Hand-off to the React build
- Tokens: bg #FFFFFF · ink #111111 · ink-2 #333333 · muted #595959 · line #E5E5E5. Column 720px, gutter 160px + 32px. Sections: rule, 48px, heading, 24px, content, 40px between items.
- Fonts: Source Serif 4 (name 68/44, section headings 28/24) · Inter (body 16-17, title 18/600, role 14/500) · a web mono (JetBrains Mono or IBM Plex Mono) for stacks, 13-14px.
- Motion: one React Bits BlurText on the name (`npx shadcn@latest add @react-bits/BlurText-TS-TW`), visible by default, skipped under reduced motion.
- To fix during the build (from the final critique):
  - P2: the hero says Year 3 and KMUTT twice. The mobile header has no name.
  - P3: the Contact link should show the real email address. "UniHack 2026" repeats the year shown in the date column.
  - Build: focus ring 2px #111, 44px hit areas, active nav state, selection color, a 404 fallback for resume.pdf.
- The owner needs to supply: email address, a repo or live link for each project, the Resume PDF.
- Content model (later, SQLite): `content.mjs` already has the shape `profile`, `projects[]` (slug, title, kind, role, summary, stack[]), `experience[]`, `skills[]`. Each maps directly to a table.

## Limits of this run
- Lapa Ninja (403) and Godly (404) refused the fetch, so page layout used no outside reference.
- Taste's gate (gate.mjs) and the impeccable detector need HTML. They don't run on a canvas, so run both after the build.
- The critique ran as one independent critic sub-agent per round (Assessment A), not the full dual-agent critique.md. The detector part (B) doesn't apply to PNGs.

## Update 27 Nov 2026: real data (`ui-loop/final/`, `rounds/final.mjs`)
- The owner supplied the email borworn.kultumyotin@gmail.com. The project links come from RESUME_CONTEXT.md in Drive G: Khonnai Live, course registration Code (`Byffify/intproj25`, the public repo; the other two repos must not be used), KEEPHUB Live and Code. Second Brain has no link.
- Facts corrected to match RESUME_CONTEXT: course registration was a team of three with 9 study plans. UniHack was August 2026, 462 teams (1,698 people). On KEEPHUB the owner also built the React frontend.
- Fixed both P2 items: the hero no longer repeats Year 3 and KMUTT. The mobile header shows "Borworn K.".
- Resume: the Master is `G:/My Drive/Resume/Master/Borworn_Kultumyotin_Master.docx`. There's no PDF of the Master yet. Export it from Word, then put it at `public/resume.pdf` during the build.

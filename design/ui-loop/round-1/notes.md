# Round 1

## Direction
One 680px column centered on a white page, like a printed CV. Inter only. Ink #111111, muted #6B6B6B, rules #E5E5E5, chips on #F5F5F5. Sections in CV order: intro, selected projects, experience and activities, skills, education, contact. Thin rules between sections and small gray section labels.

## References (ui-craft-loop step 2)
| Section | Pick | Source | Why |
|---|---|---|---|
| Name entrance | BlurText (`npx shadcn@latest add @react-bits/BlurText-TS-TW`) | https://reactbits.dev/text-animations/blur-text | One soft reveal. SplitText staggers each letter, which is too busy for a CV. ShinyText is a sheen, not an entrance. |
| Experience list | Experience Timeline (shadcnui-blocks) | https://21st.dev/s/timeline | A CV-style timeline. Not used in round 1, kept as a candidate. |
| Page layout | none | Lapa Ninja portfolio category returned 403, Godly portfolio page returned 404 | Kept our own layout. The fallback is the reference table in the vault page "ดีไซน์เว็บจากต้นแบบรายส่วน". |

## Taste skill
Kind: service (a person is hired). Copy follows copy.md: the h1 names the category and the person, the first screen holds one hard fact (Year 3, internship in 2027), buttons are a verb plus an object, nothing is invented. Taste's HTML gate (gate.mjs, check.mjs) can't run because the design is a FigCraft canvas, not a page. It runs once the React build exists.

## impeccable
Detector: `impeccable detect` returned `[]`. There is no HTML or CSS to scan, so this check is not applicable to a canvas.
Scores: see the critique section below.

### Critique (before the fix), by an independent critic sub-agent working from the impeccable critique.md rubric
Overall 6 · Hierarchy 5 · Typography 6 · Color 7 · Layout/Spacing 6 · Motion 6 · Responsive 6 · Accessibility 6 · Originality 3 · Nielsen 23/32
- High: section labels were weaker than the item titles (inverted hierarchy). No identity of its own (looked like a template). Project and experience items used different patterns.
- Medium: 38 chips, the same stack repeated in two places. Projects had no proof links. Contact was mailto only. Links were too small to tap on mobile. Chips wrapped raggedly on mobile.
- Low: rules and gaps doubled up. Education was a section for one line. Selection and focus styles not set yet.

## Refine (round-1/refined/)
- CV grid: a 160px gutter holds the kind or date, then the content. On mobile the gutter stacks above the content.
- The name is in Source Serif 4 Semibold at 56px (40px mobile). Everything else is Inter.
- One item pattern: title 18/600, meta 14 #595959, body 16, stack as plain text joined with ·.
- Removed all chips. Skills are comma text.
- Education moved into the hero meta line. The muted gray is now #595959.
- Buttons are 44px tall. GitHub and LinkedIn moved into the button row.
- Not done, because the owner hasn't supplied it: project proof links (repo or live) and a real email address.

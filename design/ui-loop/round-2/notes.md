# Round 2

## Direction (taking round 1 refined further, not starting over)
Asked Taste's question: what still looks like a template, and where is there no point of view?
- The page had no way to navigate. Added a top bar with the name in serif on the left and Projects, Experience, Skills, Contact on the right.
- The first screen had no status line. Added "Open to fullstack internships in 2027" above the name.
- The name is now the page's one type moment: Source Serif 4 Semibold at 68px (44px mobile), tracking -2.5%.
- Experience gets a timeline rail in the gutter: a solid dot on the latest entry, hollow dots after it, a 1px rail between. Following the 21st.dev reference.
- Footer: a "Last updated November 2026" line, which feels like a real CV, and the name.
- Text links are 44px tall (12px padding top and bottom), aligned to the column's left edge on mobile.

## References (step 2)
| Section | Pick | Source |
|---|---|---|
| Experience | Experience Timeline (shadcnui-blocks): we took the dot and rail pattern into the CV gutter | https://21st.dev/s/timeline |
| Name entrance | BlurText (same as round 1) | https://reactbits.dev/text-animations/blur-text |
| Page layout | Lapa Ninja (403) and Godly (404) still blocked. Kept our own layout. | |

## Canvas bugs fixed in this round
- In FigCraft, "fill" sizing inside a "hug" parent collapses to 0 height, so the timeline disappeared. Fixed by giving the rail a fixed height.
- strokeBottomWeight drew a box around all four sides. Switched to a 1px rect as the divider.

## impeccable
Detector: not applicable to a canvas (no HTML or CSS).

### Critique (before the fix), by an independent critic with the same rubric
Overall 7 · Hierarchy 6 · Typography 7 · Color 8 · Layout/Spacing 6 · Motion 6 · Responsive 7 · Accessibility 7 · Originality 5 · Nielsen 23/32
- High: section headings (16px) were smaller than the item titles (18px). The label above the name was a banned eyebrow, and it repeated the summary.
- Medium: the timeline was used in only one section, its dots had no meaning, and it pushed the left edge right. The Contact section said "email" three times. Spacing was uneven. Nav links were underlined at rest. The mobile nav had only "Contact".
- Low: role, stack and meta all used the same tone. The footer repeated the name.

## Refine (round-2/refined/)
- Section headings are Source Serif 4 at 28px (24px mobile), so the serif is now part of the system, not a one-off.
- Removed the label above the name.
- Removed the timeline. Experience uses the same grid as Projects: year in the gutter, org on the role line.
- Contact is label/value rows (GitHub, LinkedIn, Resume) plus one Email button.
- Spacing: 48px from the rule to the heading, 24px from the heading to the content, 40px between items.
- Nav links are gray with no underline. Mobile shows all four links.
- The role line is 14/500 #333, so it reads apart from the stack line.
- The footer is only "Last updated November 2026".
- Left for round 3: the Contact gutter labels are about 12px out of line with their links.

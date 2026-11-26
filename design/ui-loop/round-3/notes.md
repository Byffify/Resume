# Round 3

## Direction (taking round 2 refined further)
Taste's question: the type is now a system (serif headings, sans body), but nothing on the page says "developer" yet.
- Tech-stack lines are set in monospace, joined with " / ". That gives three voices with one job each: serif for headings and the name, sans for body text, mono for code. In the canvas this is Consolas. In the web build it should be JetBrains Mono or IBM Plex Mono, because Consolas only exists on Windows.
- Gutter labels sit on the same baseline as their content. The offset depends on the row: 3px against a title, 2px against Skills text, 12px against a link (which has 12px padding), 13px against a button.

## References (step 2)
Same as round 2. Name entrance: React Bits BlurText. Lapa Ninja and Godly still refuse the fetch.

## impeccable
Detector: not applicable to a canvas.

### Critique (before the fix), by an independent critic with the same rubric
Overall 7 · Hierarchy 8 · Typography 7 · Color 8 · Layout/Spacing 7 · Motion 7 · Responsive 7 · Accessibility 7 · Originality 5 · Nielsen 26/32
- High: on mobile the gutter labels (Startup, the dates) stacked above the titles and became eyebrows.
- Medium: Contact repeated the hero and still had a second black button. Mobile Contact and Skills rows grouped badly. The mono line was too small. The hero's link row floated on its own.
- Low: the gutter meant something different in each section, and "2025, 2026" read awkwardly. Build-time states are still to come: focus ring, scroll-margin, selection color.

## Refine (round-3/refined/)
- Mobile: the label folds into the role line ("Co-founder and CTO · Startup", "KMUTT · July 2025 and July 2026"). Desktop keeps the CV gutter.
- Contact is four text-link rows (Email, GitHub, LinkedIn, Resume). The only black button is in the hero.
- Hero: GitHub and LinkedIn sit inline after the buttons on desktop.
- Mono 14px #595959. The gutter date reads "Jul 2025, Jul 2026". Mobile label-to-value gap is 4px.
- The resume link has the same wording everywhere: "Download resume".

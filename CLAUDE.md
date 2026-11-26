# Portfolio v2

@D:/SecondBrain/wiki/playbooks/coding-workflow.md

React 19 + TypeScript + Vite + Tailwind v4 + motion. Static site for Vercel.

- Content lives in SQLite: edit `data/portfolio.sql`. `vite/sqlite-content.ts` runs it in `node:sqlite` at build time and serves `virtual:portfolio`. The browser gets JSON only.
- `src/content/parse.ts` is the only boundary that parses data. Everything after it trusts the types.
- One feature, one folder: `src/sections/<name>`, `src/shell`, `src/interaction`, `src/motion`. Import another feature only through its `index.ts`.
- Architecture and motion plan: `docs/architecture.md`. Design and tokens: `design/ui-loop/summary.md`.
- Check: `pnpm check` (typecheck + build). Run: `pnpm dev`.
- Resume: put the PDF exported from the Master at `public/resume.pdf`.

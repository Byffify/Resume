# Portfolio v2

@D:/SecondBrain/wiki/playbooks/coding-workflow.md

React 19 + TypeScript + Vite + Tailwind v4 + motion + React Router. Static site for Vercel.

- Content lives in SQLite: edit `data/portfolio.sql`. `vite/sqlite-content.ts` runs it in `node:sqlite` at build time and serves `virtual:portfolio`. The browser gets JSON only.
- `src/content/parse.ts` is the only boundary that parses data. Everything after it trusts the types.
- One feature, one folder: `src/app` (router), `src/pages/<name>` (home, learning, design-system, not-found), `src/shell` (nav, footer, shared bits), `src/theme` (fonts), `src/react-bits` (AnimatedContent, GradualBlur, Lanyard). Import another folder only through its `index.ts`.
- Design tokens are in `src/styles.css`. The living design system is the `/design-system` page. Architecture: `docs/architecture.md`.
- Never write portfolio copy the owner did not give. Mark a gap with `<Needed what="..." />` (shows in dev only) and ask.
- Check: `pnpm check` (typecheck + build). Run: `pnpm dev`.
- Resume: `profile.resume_href` points to the owner's Google Drive PDF.

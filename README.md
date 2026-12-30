# HCT358 OSCE revision

Client-side revision suite for Cardiff University module HCT358. Tesni can work through the six exam stations on a phone or laptop. Progress stays in `localStorage` on that device.

## Stations

- **Theory 1 · Radiographic imaging (30%)** — 27 scans with masked labels, study mode, weighted drill and Magnify. Filter to the 22 exam scans or keep all 27. Each scan has a collapsible phase 2/3 practice drawer.
- **Theory 3 · Physiological diagrams (35%)** — 16 official diagrams plus 8 concept cards. Study view, exam view with background-matched masks, Magnify, 7-minute timer, three exam phases, model-answer notes and confidence ratings.
- **Practical 1 · Palpation and anatomy (30%)** — ligament, landmark, nerve, joint-line, heart/lung and glossary cards, plus muscle origin and insertion practice, nerve-course drills and heart/lung surface marking.
- **Practical 2 · Assessment skills (40%)** — goniometry, muscle length, clinical measures, chest auscultation, breathing-pattern analysis, matching and quizzes, including the official nerve-integrity questions.
- **Pathologies and adaptation** — the eight exam conditions with functional-impact prompts.

Existing imaging keys `hct358-imaging-v1` and `hct358-imaging-progress-v1` are unchanged.

## Scripts

- `npm run dev` — local dev server
- `npm test` — dataset and matching checks
- `npm run lint` — Oxlint
- `npm run build` — typecheck and production build for `/`
- `npm run build:pages` — production build for GitHub Pages at `/tesni-revision/`

Image URLs use `import.meta.env.BASE_URL`. Hash routes keep deep links working on GitHub Pages.

Diagram images live in `public/diagrams`. Scan images live in `public/scans`. Surface-marking and assessment figures live in `public/anatomy`.

## GitHub Pages

The site is intended for [https://trystan-f.github.io/tesni-revision/](https://trystan-f.github.io/tesni-revision/).

1. Push this repository to `main`.
2. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy-pages.yml` builds `dist/` with `VITE_BASE=/tesni-revision/` and deploys it.

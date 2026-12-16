# Krushnadas Patil — Editorial Data Analyst Portfolio

A responsive, editorial-style portfolio built with React, Vite, Framer Motion, Lenis and Lucide React. The visual system uses warm paper, ink, stone and restrained terracotta — no blue gradients, glassmorphism or generic AI-style hero treatment.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    ProjectVisual.jsx
    Reveal.jsx
  data/
    content.js
  App.jsx
  main.jsx
  styles.css
index.html
```

## Design decisions

- Editorial typography: Newsreader for display, DM Sans for reading, DM Mono for metadata.
- Asymmetric, hybrid page structure: editorial introduction, staggered case studies, experience narrative, grouped capabilities and education.
- Motion is used for the hero reveal, in-view section entrances, dashboard chart bars, project detail panel and subtle hover states.
- `prefers-reduced-motion` is respected; Lenis is used for smooth desktop scrolling.
- Dashboard panels are illustrative compositions, not screenshots or claims about actual source data. Their metrics are intentionally shown as em dashes unless the resume explicitly supports a count.
- Content is based on the supplied resume. Social profile URLs were not supplied, so none have been fabricated.

## Before publishing

1. Add your actual LinkedIn and GitHub profile URLs in `src/data/content.js` if you want social links included.
2. Replace the illustrative project panels with genuine, permission-safe screenshots of your Power BI/Tableau work when available.
3. Confirm that the internship dates and project descriptions are current before deployment.

## Hallmark approach

This implementation applies Hallmark's design principles: one clear visual idea, a deliberate page structure, named design tokens, real content, no invented testimonials or metrics, responsive layout, keyboard-accessible project controls and reduced-motion support. It is an original implementation inspired by the repository's design philosophy, not a pixel-copy of Hallmark's website or a claim that its automated linter has been run.

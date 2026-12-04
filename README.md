# Brian James Sager — Engineering Portfolio

Interactive Computer Engineering portfolio hosted at [briansager.github.io](https://briansager.github.io/).

Built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, featuring a precision-engineering workbench aesthetic, an interactive PCB skill matrix (`CircuitSkills`), spotlight project cards with detail modals, a full-screen image lightbox, a `Ctrl+K` / `⌘K` command palette, Dark/Light themes, and optional Web Audio UI feedback.

## Local Development

```bash
npm install
npm run dev
```

To create a production build locally:

```bash
npm run build
npm run preview
```

## Editing Portfolio Content

All portfolio copy, projects, metrics, skills, certifications, leadership entries, and external links live in a single source of truth:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)
- Static images and assets live in [`public/assets/`](public/assets/) and are referenced from the root path (e.g. `/assets/images/...`).

## Deployment

Pushes to `main` automatically build and deploy `./dist` to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

# Gharwali बात

Premium Homemade Indian Snacks Brand

**जहाँ स्वाद मिले घर जैसा**

This repository contains the Next.js website for Gharwali बात, along with the complete brand and design documentation the site is built from.

- [`docs/`](./docs) — brand concept, identity, design system, content strategy, UI guidelines, photography rules, components, and pages. **Everything in this project must follow these documents.**
- [`assets/`](./assets) — source brand assets (logo, banner, typography reference).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
npm run build   # production build
npm run lint    # lint
```

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Playfair Display, Poppins, Mukta)

Design tokens (colors, radii, fonts) live in `src/app/globals.css` and mirror [`docs/03-design-system.md`](./docs/03-design-system.md).

# portfolio-website

Portfolio de Mohamed Bakkouri — https://www.bakkouri.me

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS 4 et composants shadcn/ui
- Framer Motion pour les animations
- Vercel Analytics

## Démarrer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
npm run start   # sert le build
npm run lint
```

## Modifier le contenu

Tout le contenu (profil, expériences, compétences, projets, certifications)
se trouve dans `src/lib/portfolio-data.ts`. Les images sont dans `public/`
(captures des projets dans `public/projects/`).

Le SEO est géré dans `src/app/layout.tsx` (métadonnées, Open Graph, JSON-LD),
`src/app/robots.ts` et `src/app/sitemap.ts`.

## Déploiement

Chaque push sur `main` est déployé automatiquement en production sur
[Vercel](https://vercel.com) (projet `portfolio-website`, https://www.bakkouri.me).
Les autres branches produisent un déploiement d'aperçu (preview).

# Sapan Shah — Portfolio

Single-page portfolio built with Next.js (App Router), React and TypeScript. Plain CSS, no UI or animation libraries.

## Scripts

```bash
npm run dev     # local development
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Editing content

All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts) (types in `src/types/portfolio.ts`):
profile and contact details, experience, skills, demo-concept projects, education and certifications.

The resume is served from `public/Sapan_Shah_Resume_FE.pdf`. Replace that file (keeping the name) to update it.

## Structure

```
src/
  app/          layout (metadata, fonts), page, icon + Open Graph image
  components/   Navbar, Footer, TechOrbit, sections/, previews/ (project mockups)
  data/         portfolio content
  hooks/        useActiveSection
  styles/       layout, hero, sections, projects CSS (tokens + base are in app/globals.css)
```

## Deploying

Deploy to Vercel as-is. The Open Graph / canonical URL is derived from Vercel's
`VERCEL_PROJECT_PRODUCTION_URL` environment variable.

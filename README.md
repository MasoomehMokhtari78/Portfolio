# Masoomeh Mokhtari — engineering portfolio

A work-focused portfolio built on the existing Next.js App Router project. Includes six case-study pages, professional experience, technical skills, contact links and a print-friendly online résumé.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Validate with `npx tsc --noEmit` and `npm run build` before deployment.

## Content

- `lib/portfolio.ts` — case-study content, skills and experience.
- `app/page.tsx` — homepage.
- `app/work/[slug]/page.tsx` — statically generated case studies.
- `app/resume/page.tsx` — online résumé with print / save PDF.
- `app/globals.css` — responsive visual system, accessible focus and reduced-motion behavior.
- `components/RetroSky.tsx` — deterministic CSS starfield and perspective grid, limited to home hero and contact section.
- `components/ScrollReveal.tsx` — progressive-enhancement project entrance effects.

Actual ForgeAI screenshots are loaded from its public repository. The snippet demo image is retained from the existing portfolio assets. No artificial product screenshots, unverified performance claims or employer data are added. Project test counts are documented repository reports, not newly executed benchmarks.

The old PDF remains in the repository but is not linked in the new UI; review and replace it before offering a downloadable file.

## Deployment checklist

- Install dependencies, run type checking and production build.
- Audit and update the inherited dependency versions (including Next.js) before public deployment.
- Confirm the résumé and case-study claims with the owner.
- Import the repository/approved branch into your hosting platform and verify screenshots and links on desktop and mobile.

No hosting configuration, secrets or production deployment is changed by this branch.

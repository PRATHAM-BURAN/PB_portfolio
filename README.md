# Pratham Buran — Personal Engineering Portfolio

Minimal, editorial portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js** in a **Warm Beige & Dusty Rose** aesthetic (with Light & Dark theme support).

## Updating Content

All portfolio data lives in `src/data/` so you can update content without editing UI components:

- `src/data/personal.ts` — Name, headline, bio, contact links, portraits
- `src/data/education.ts` — Academic timeline
- `src/data/skills.ts` — Skills grouped by category
- `src/data/experience.ts` — Internships & campus leadership
- `src/data/projects.ts` — Featured projects, problem/solution case studies, GitHub & live links
- `src/data/certificates.ts` — Certifications & verification links
- `src/data/learning.ts` — Currently exploring topics

## Contact Form Setup

1. Copy `.env.example` to `.env`.
2. Add either:
   - `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id` (recommended)
   - or `VITE_WEB3FORMS_ACCESS_KEY=your_access_key`

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**).
3. Add `VITE_FORMSPREE_ENDPOINT` (or `VITE_WEB3FORMS_ACCESS_KEY`) under **Settings → Environment Variables**.
4. Deploy.

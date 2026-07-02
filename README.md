# Reetika Yadav — Portfolio

A premium, recruiter-friendly portfolio for a Computer Engineering student and aspiring
Data Analyst / Business Intelligence Engineer. Built with Next.js, TypeScript, Tailwind
CSS, and Framer Motion.

## Features

- Responsive, accessible, dark-mode-ready design
- Sections: Hero, About, Skills, Projects (with detail modals), Experience,
  Certifications, Leadership, Achievements, Guestbook, Contact
- **Guestbook** — visitors pick an avatar and leave a comment (persisted in a database)
- **Visit counter** — total site visits shown in the footer
- SEO: sitemap, robots, manifest, Open Graph metadata

## Getting Started

```bash
npm install
npm run dev
```

The app runs at http://localhost:3000 (or the next free port).

## Database (Guestbook + Visit Counter)

The app uses **libSQL** (SQLite-compatible) via `@libsql/client`.

- **Local development:** no setup needed. A `portfolio.db` SQLite file is created
  automatically in the project root and tables are initialized on first request.
- **Production (Vercel):** the serverless filesystem is read-only and ephemeral, so a
  plain SQLite file will not persist. Use a free hosted [Turso](https://turso.tech)
  database (hosted libSQL) and set these environment variables:

  ```
  TURSO_DATABASE_URL=libsql://your-db.turso.io
  TURSO_AUTH_TOKEN=your-token
  ```

  Add them in the Vercel project settings. The same code and SQL work in both places.

### API routes

- `GET/POST /api/comments` — list and create guestbook comments
- `GET/POST /api/visits` — read and increment the visit counter

## Replacing Placeholder Assets

- `public/profile.jpg` — add a professional photo (portrait, ~4:5), then set
  `photo` in `lib/data.ts` to `/profile.jpg`. Until then a branded monogram
  (`public/profile.svg`) is shown.
- `public/resume.pdf` — the downloadable resume (already added).
- `public/og-image.png` — social share preview (1200×630).
- `public/projects/*.svg` — on-brand project preview illustrations; replace with real
  dashboard screenshots if desired and update the `image` field in `lib/data.ts`.
- `public/certificates/*` — real certificate images/PDFs linked from the site.

All profile content lives in `lib/data.ts` — edit there to update text without touching UI.

## Contact Form

The Contact form currently uses an EmailJS placeholder (no email is sent yet). To enable
real delivery, install `@emailjs/browser` and wire your keys in `sections/Contact.tsx`.

## Deployment

Deploy to Vercel, set the Turso env vars (above), and push. The build is fully static
except the two API routes, which run as serverless functions.

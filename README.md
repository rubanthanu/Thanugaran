# Thanaruban Thanugaran

A personal portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS. The portfolio and project case studies are statically rendered. No API keys or database are required.

## Local development

Use Node.js 22 or 24 and npm. From the project directory, run the following commands.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3107
```

Open [the local preview](http://127.0.0.1:3107).

## Deployment settings

Set these environment variables before building. Rebuild after changing either value.

- `SITE_URL` specifies the public origin, including HTTPS, for canonical links, sharing images, structured data and the sitemap. On Vercel the site can use `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` automatically. Other hosts should set `SITE_URL` to the public website address. The local fallback uses localhost and the Next.js port.
- `PORTFOLIO_AVAILABILITY` is optional. When set, the contact section shows its text with a green dot. Leave it empty to hide the indicator.

## Production checks

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

## Updating the portfolio

- Edit contact details, project descriptions and demo links in `app/profile.ts`.
- The [MedSync](http://127.0.0.1:3107/projects/medsync) and [TaskFlow](http://127.0.0.1:3107/projects/taskflow) case studies live in `app/projects/studies.ts`. The project ID sets the URL.
- Sharing previews live in `public/share`. Each page uses a 1200 × 630 PNG. The home image is `portfolio.png` and each project uses its ID as the filename.
- Edit the introduction, education and skill groups in `app/page.tsx`. The academic year is written manually.
- Replace the CV at `public/thanaruban-thanugaran-resume.pdf` when a new version is ready. Anyone with access to the site can read the PDF, including the phone number inside it.
- Desktop and mobile screenshots in `public/projects` come from [UWU MedSync](https://uwumedsync.xo.je/) and [TaskFlow](https://taskmanager-tan-zeta.vercel.app/). Each pair uses the project ID, with `-phone` appended to the mobile filename.
- The original portrait stays in `public/thanugaran.jpg`. Its outline in `app/portrait.tsx` follows this particular photograph. Adjust that path if the portrait changes.
- The theme and layout are in `app/globals.css`. The script lettering is set in Mrs Saint Delafield. Instrument Sans and Jost come from the workspace type collection. Font licenses are in `public/fonts`. Icons come from [Lucide](https://lucide.dev/) and [Simple Icons](https://simpleicons.org/).

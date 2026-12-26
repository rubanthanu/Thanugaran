# Thanaruban Thanugaran

A personal portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS. The page is statically rendered. No API keys or database are required.

## Local development

Use Node.js 22 or 24 and npm. From the project directory, run the following commands.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3107
```

Open [the local preview](http://127.0.0.1:3107).

## Production checks

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

## Updating the portfolio

- Edit contact details, project descriptions and demo links in `app/profile.ts`.
- Edit the introduction, education and skill groups in `app/page.tsx`. The academic year is written manually.
- Replace the CV at `public/thanaruban-thanugaran-resume.pdf` when a new version is ready. Anyone with access to the site can read the PDF, including the phone number inside it.
- Desktop and mobile screenshots in `public/projects` come from [UWU MedSync](https://uwumedsync.xo.je/) and [TaskFlow](https://taskmanager-tan-zeta.vercel.app/). Each pair uses the project ID, with `-phone` appended to the mobile filename.
- The original portrait stays in `public/thanugaran.jpg`. Its outline in `app/portrait.tsx` follows this particular photograph. Adjust that path if the portrait changes.
- The theme and layout are in `app/globals.css`. The script lettering is set in Mrs Saint Delafield. Instrument Sans and Jost come from the workspace type collection. Font licenses are in `public/fonts`. Icons come from [Lucide](https://lucide.dev/) and [Simple Icons](https://simpleicons.org/).

# Yash Pandit — Portfolio

A personal portfolio built around Yash’s engineering projects.

- A full-color portrait, ivory background and green accents
- Three featured projects and a complete gallery at `/projects`
- Project covers that switch to SVG system diagrams with the diagram button
- A responsive list of skills grouped by field, education and achievements
- Individual case studies with generated sharing images

Next.js prerenders the public pages. Browser components handle navigation,
diagram controls, local time, résumé analytics and the contact form.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Custom CSS** with CSS variables, no UI or animation libraries
- **Newsreader**, **Geist** and **Geist Mono**, self-hosted through `next/font`
- **EmailJS** (server-side via REST) + **Cloudflare Turnstile** — contact form + anti-spam
- **AWS Amplify Gen 3** with the Next.js adapter
- **Vercel Analytics** only on Vercel deployments

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev                  # http://localhost:3000
```

## Environment variables

See [`.env.example`](./.env.example). The contact form needs EmailJS credentials
(including the **private key**, since sending is server-side) and, optionally,
Cloudflare Turnstile keys for the captcha. Leave the Turnstile keys blank to fall
back to honeypot-only spam protection.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run build:amplify` | Build the Next.js app and package it into `.amplify/` |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm run portrait` | Rebuild the hero portrait assets in `public/portrait/` from `public/yash-photo.jpg` |

## Project structure

```
app/          routes, metadata, OG images, /api/contact, globals.css (design tokens)
components/    UI components (Hero, Portrait, ProjectList, SystemDiagram, Skills, Contact, …)
data/          projects, diagrams, experience, and skills content
lib/           site config (URL, identity)
public/        images, logos, resume, generated portrait
scripts/       portrait generator (npm run portrait)
```

## Editing content

The first three entries in `data/projects.ts` appear on the homepage. Every
entry gets a gallery card, a case study, a sitemap entry and a sharing image.
Use `cardTitle` for a shorter heading and `image` for the illustration path in
`public/projects`. The introduction is in `components/Hero.tsx`. Colors and
typography live in `app/globals.css`.

- **Project numbers** follow the order of the array. Each project can include
  `role`, `team`, `timeline` and `challenge` for the case study. Keep redirects for
  renamed or merged project slugs in `next.config.mjs`.
- **Diagrams** live in `data/diagrams.ts`, one per project slug, laid out on a
  3 × 3 grid. Mark machine-learning nodes `kind: 'ml'` to highlight them in green.
- **Skills** are grouped by field in `data/skills.ts`. Each group has a heading,
  an icon and a list of skills.
- **Experience, education and achievements** are in `data/experience.ts`.
  Use project slugs to link an internship to a case study.
- **Portrait** — Replace `public/yash-photo.jpg` and run `npm run portrait`.
  Check the crop in `public/portrait/photo.jpg`.
- **Résumé** — Replace `public/Yash_Pandit_Resume.pdf` to update every download.
- **Availability** — Set `AVAILABILITY` in `lib/site.ts` to show a line below
  the introduction.

## Deploy on AWS Amplify

Use [Amplify Gen 3](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-next.html)
with the GitHub repository `YashPandit09/portfolio`, production branch `main` and
the repository root as the app directory. The server runtime handles
`POST /api/contact`. No database or authentication backend is required.

`amplify.jsonc` selects the locked Next.js adapter and the `.amplify` output
directory. To reproduce the build locally, use Node.js 22 or 24 and run
`npm ci --include=dev` followed by `npm run build:amplify`.

- **Contact** — Add the EmailJS variables from `.env.example` to the production
  environment. Store `EMAILJS_PRIVATE_KEY` as a secret. Until configured, visitors
  get a direct email link.
- **Turnstile** — Allow the deployed hostname in Cloudflare and set both keys
  together. Store `TURNSTILE_SECRET_KEY` as a secret. A single key disables the
  form to avoid accepting unverified submissions.
- **Links** — Set `SITE_URL` to the final HTTPS origin when using a custom domain
  or if `AMPLIFY_APP_URL` is unavailable. Rebuild after changing any variables.

Keep `.env.local`, the build output and local Amplify state out of Git. Check
the home page, project links, résumé download, sitemap and contact section
after deployment.

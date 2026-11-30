# Isaac Edward — Portfolio

Portfolio of Isaac Edward, a Full Stack Developer based in Lagos, Nigeria.

**Live site:** [new-portfolio-opal-five.vercel.app](https://new-portfolio-opal-five.vercel.app)

![The home page: "Shaping ideas into real projects that deliver results", beside a 3D model of a desk setup](public/images/og-image.jpg)

## Highlights

- An interactive 3D hero (React Three Fiber with bloom) that loads only after the page is usable
- GSAP scroll animations, all switched off for visitors whose device is set to reduce motion
- Work, Experience, Skills and Contact pages, a 404 page and a downloadable CV
- Accessible by default: a phone menu, keyboard-friendly dialogs, one `<h1>` per page and labelled controls
- Search and sharing: per-page titles and descriptions, a link-preview image, a sitemap and structured data

## Tech stack

React 19 with the React Compiler · Vite · Tailwind CSS 4 · GSAP · Three.js / React Three Fiber · React Router · Vercel

## Running it locally

Requires Node.js 20.19+ or 22.12+ (Vite 8's minimum).

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Project structure

```text
src/
  App.jsx             routes, and the home page's lazily mounted sections
  sections/           home page sections (Hero, About, ShowCase, Experience, ...)
  pages/              /work, /experience, /skills, /contact and the 404 page
  components/         shared UI: NavBar, Button, ContactForm, the 3D scenes
  hooks/              useReducedMotion, useDialogFocus, usePageMeta, ...
  constants/index.js  the site's content: projects, jobs, skills, links
public/               images, videos, the 3D model, the CV, robots.txt, sitemap.xml
scripts/              video compression and poster generation (ffmpeg)
design/               sources that aren't deployed: the logo artwork and the CV (cv.html)
```

## Updating content

Most of the text lives in `src/constants/index.js`.

- **Add a project:** add an entry to `projects`, with `tags` for the Work page filters. For a video, give it a `poster` path and run `npm run make:posters`.
- **Update the CV:** edit `design/cv.html`, open it in Chrome or Edge, Print → Save as PDF (default margins, headers and footers off) and save over `public/Isaac-Edward-CV.pdf`.
- **Add a page:** add its route in `src/App.jsx`, call `usePageMeta` in the page, and list it in `public/sitemap.xml`.

## Performance

The site is tuned for a GTmetrix A grade. Three.js loads only once the page is idle, below-the-fold sections mount one at a time, images are WebP with responsive sizes, and videos load only when they near the screen. Hashed assets are cached for a year; images, videos and the 3D model for a day (see `vercel.json`).

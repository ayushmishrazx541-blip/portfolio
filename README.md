# Ayush Mishra — Developer Portfolio

A premium, responsive, single-page developer portfolio built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

**Live portfolio content:** Ayush Mishra — Full Stack Developer and BCA student interested in web development, modern technologies, and practical digital products.

---

## Screenshots

Captured from the production build at desktop and mobile breakpoints.

### Desktop

<img src="docs/screenshots/portfolio-desktop.png" alt="Desktop view of the Ayush Mishra developer portfolio" width="900" />

### Mobile

<img src="docs/screenshots/portfolio-mobile.png" alt="Mobile view of the Ayush Mishra developer portfolio" width="390" />

---

## Overview

This repository contains a polished dark portfolio with:

- Full-screen hero with profile photo, animated professional title, and subtle entrance motion
- About section with education and grounded professional highlights
- Categorized, editable technical skill cards
- Project showcase using verified public repositories and a live demo
- Contact cards plus a validated form that prepares an email draft
- Smooth scrolling, active navigation highlighting, mobile menu transitions, scroll reveals, and a back-to-top button
- Responsive layouts for phone, tablet, and desktop
- Accessible semantics, focus states, ARIA feedback, and `prefers-reduced-motion` support

No React Router is used: the portfolio is a single page with anchor navigation.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 with `@tailwindcss/vite` |
| Animation | Framer Motion |
| Icons | Lucide React |

---

## Project structure

```text
portfolio/
├─ docs/
│  └─ screenshots/       Production desktop and mobile captures
├─ legacy/               Original static portfolio and source portrait
├─ public/
│  ├─ ayush-portrait.jpeg
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ layout/         Navbar, Footer
│  │  ├─ sections/       Hero, About, Skills, Projects, Contact
│  │  └─ ui/             Buttons, cards, backdrop, mobile-safe primitives
│  ├─ data/              Editable profile, navigation, skills, projects
│  ├─ hooks/             Active-section IntersectionObserver
│  ├─ App.jsx
│  ├─ index.css          Tailwind theme, fonts, and global styles
│  └─ main.jsx
├─ .gitignore
├─ index.html            SEO metadata, favicon, fonts, JSON-LD
├─ package.json
└─ vite.config.js
```

Most content lives in `src/data/`, so text and links can be updated without touching component code.

---

## Setup and installation

Requirements:

- Node.js 20.19 or newer
- npm

```bash
cd portfolio
npm install
```

Start the development server:

```bash
npm run dev
```

Open the URL printed by Vite, usually <http://localhost:5173>.

---

## Production build

```bash
npm run build
npm run preview
```

The optimized static site is written to `dist/`.

---

## Deployment

Any static host that supports a Vite build will work.

### Vercel

1. Import the repository.
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

### Netlify

1. Add a new site from Git.
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

For a project site such as `https://<username>.github.io/<repo>/`, set the base path in `vite.config.js`:

```js
export default defineConfig({
  base: '/<repo-name>/',
  plugins: [react(), tailwindcss()],
})
```

Then run `npm run build` and publish the `dist/` directory to the `gh-pages` branch.

### Manual static hosting

Upload the contents of `dist/` to any static web server. The app has no server-side runtime requirements.

---

## Projects shown

All displayed links were checked against public GitHub data.

| Project | Details | Links |
| --- | --- | --- |
| SkyCast Weather | Weather dashboard using live Open-Meteo data, city search, current conditions, hourly forecast, and 7-day forecast. Stack verified from public languages: JavaScript, CSS, HTML. | [Live demo](https://ayushmishrazx541-blip.github.io/skycast-weather/#weekly) · [Source](https://github.com/ayushmishrazx541-blip/skycast-weather) |
| Aura AI | AI assistant built with Next.js, Supabase, and OpenAI. Stack verified from the public README and package manifest. | [Source](https://github.com/ayushmishrazx541-blip/aura-ai) |
| Refund Checker | Python CLI helper implementing a café refund SOP. Verified from the public source and language data. | [Source](https://github.com/ayushmishrazx541-blip/refund-checker) |

GitHub profile: <https://github.com/ayushmishrazx541-blip>

A fourth public repository, `bhai`, was inspected but contains only a single static HTML file and no descriptive documentation, so it is not presented as a featured project.

---

## Customizing content

### Profile and hero

Edit `src/data/profile.js`.

- `title` is the editable professional title; `roles` controls the animated rotation.
- `intro` drives the hero introduction.
- `resumeUrl` is `null`, so **Download Resume** is hidden. Add a real file path or URL to show it.
- `linkedinUrl` is `null`, so **LinkedIn** is hidden. Add a real profile URL to show it.
- `portrait` points to `/ayush-portrait.jpeg` in `public/`.

### Skills

Edit `skillCategories` in `src/data/skills.js`. Skills are intentionally presented without proficiency percentages or expert-level claims.

### Projects

Edit `projects` in `src/data/projects.js`. Only add a `liveUrl` or `sourceUrl` when the link is real and verified.

### Contact form

The form validates name, email, subject, and message in the browser, then opens the visitor's email application with a prefilled `mailto:` draft. It does **not** send a message from the website because no backend or email service is configured. This is stated in the UI.

To enable real sending, connect a form service or backend and replace the submit handler in `src/components/sections/Contact.jsx`.

---

## Environment and secrets

No API keys, tokens, or environment variables are required to build or run this portfolio. The `.gitignore` excludes `node_modules/`, `dist/`, logs, local environment files, and common editor/OS artifacts. Do not commit `.env` files or credentials.

---

## Git preparation

No repository was created and nothing was pushed automatically.

Because this project may sit inside a larger Git working directory, initialize or use a dedicated repository for this `portfolio/` folder before committing. Suggested local commit:

```bash
git init
git add .
git commit -m "feat: add premium Ayush Mishra developer portfolio"
git branch -M main
```

Then create the remote repository on GitHub if desired and push only after review:

```bash
git remote add origin git@github.com:ayushmishrazx541-blip/<repository-name>.git
git push -u origin main
```

---

## Verification performed

- `npm run build` completes successfully.
- Production build rendered in headless Chrome at desktop and mobile viewports.
- Verified sections: home, about, skills, projects, contact.
- Verified profile image loads from local assets.
- Verified active navigation highlighting, mobile menu open/close, and form validation feedback.
- Verified no broken internal anchors, empty anchors, or unsafe external links.
- Verified no browser console errors or page exceptions during the audit.
- Verified reduced-motion preference disables smooth scrolling.
- Verified all displayed external project and profile links return HTTP `200`.

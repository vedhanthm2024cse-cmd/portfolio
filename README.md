# Vedhanth M — Developer Portfolio

[![Build](https://github.com/vedhanthm2024cse-cmd/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/vedhanthm2024cse-cmd/portfolio/actions)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-FF0055?logo=framer&logoColor=white)](https://www.framer.com/motion)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> Personal portfolio of **Vedhanth M** — B.E. Computer Science student at Sri Eshwar College of Engineering (Class of 2028). Full Stack Developer · Machine Learning Enthusiast · Data Analyst.

**Live →** [https://vedhanthm.dev](https://vedhanthm.dev)

---

## Tech Stack

| Layer       | Technology                                  |
|-------------|---------------------------------------------|
| Framework   | React 19 + Vite 8                           |
| Styling     | Tailwind CSS v4                             |
| Animations  | Framer Motion 12                            |
| Icons       | React Icons 5                               |
| Deployment  | Vercel (primary) · GitHub Pages (mirror)    |
| CI/CD       | GitHub Actions                              |

---

## Features

- Glassmorphism dark theme with animated mesh background
- Typing animation cycling through roles
- Mouse-parallax hero with floating particles
- Lazy-loaded sections (below-the-fold code splitting)
- Scroll-reveal Framer Motion animations throughout
- Fully responsive — mobile-first design
- SEO optimised — OG tags, JSON-LD schema, sitemap, robots.txt
- WCAG 2.1 AA accessible — skip link, ARIA labels, semantic HTML
- Loading screen with progress bar
- `prefers-reduced-motion` support

---

## Getting Started

### Prerequisites

- Node.js **20+**
- npm **9+**

### Installation

```bash
git clone https://github.com/vedhanthm2024cse-cmd/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Opens at **http://localhost:5173** with Hot Module Replacement.

### Production Build

```bash
npm run build
```

Output written to `dist/`. Run `npm run preview` to serve it locally at **http://localhost:4173**.

### Lint

```bash
npm run lint          # check
npm run lint:fix      # auto-fix
```

---

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg           # SVG favicon with gradient V
│   ├── robots.txt            # Search engine crawler config
│   ├── sitemap.xml           # URL sitemap
│   └── site.webmanifest      # PWA manifest
│
├── src/
│   ├── assets/               # Static assets (images, fonts)
│   ├── components/
│   │   ├── Button.jsx        # Gradient primary / glass outline variants
│   │   ├── Footer.jsx        # Site footer
│   │   ├── Navbar.jsx        # Sticky nav with active section tracking
│   │   ├── Section.jsx       # Semantic section wrapper with aria-label
│   │   └── SectionHeading.jsx # Animated gradient heading
│   ├── data/
│   │   └── config.js         # ALL site content — edit here
│   ├── hooks/
│   │   ├── useActiveSection.js  # IntersectionObserver nav highlight
│   │   ├── useScrollY.js        # Scroll position for navbar blur
│   │   └── useTypingEffect.js   # Typewriter cycling animation
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── CodingProfiles.jsx
│   │   └── Contact.jsx
│   ├── utils/
│   │   └── animations.js     # Shared Framer Motion variants
│   ├── App.jsx               # Root — lazy loads sections, Loader
│   ├── index.css             # Global styles, CSS variables, glass utilities
│   └── main.jsx              # ReactDOM entry
│
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD — build + deploy to GitHub Pages
├── vercel.json               # Vercel deployment + headers config
├── vite.config.js            # Build, chunking, aliases
└── package.json
```

---

## Updating Content

All site content lives in **`src/data/config.js`** — one file, no component changes needed:

```js
// Change personal info
export const siteConfig = { name, title, tagline, email, github, linkedin }

// Change about bio and stats
export const aboutData = { bio: [], stats: [] }

// Add/remove skills
export const skillsData = [{ category, icon, items: [{ name, icon, color }] }]

// Add/remove projects
export const projectsData = [{ title, description, tags, github, live, featured }]

// Update education
export const educationData = [{ degree, institution, duration, courses }]

// Update coding profiles
export const codingProfilesData = [{ platform, handle, url, description, tags, color }]
```

---

## Deployment

### Vercel (Recommended)

1. Push the repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import repository
3. Framework: **Vite** — Vercel auto-detects `vercel.json`
4. Click **Deploy**

Every `git push` to `main` triggers an automatic redeploy.

### GitHub Pages

The GitHub Actions workflow (`.github/workflows/deploy.yml`) runs automatically on every push to `main`:

1. Builds the project with `npm run build`
2. Deploys `dist/` to the `github-pages` environment

**One-time setup:**
1. Go to repository → **Settings → Pages**
2. Source: **GitHub Actions**
3. Push to `main` — done

### Manual (any static host)

```bash
npm run build
# Upload the dist/ folder to Netlify, Cloudflare Pages, S3, etc.
```

---

## Environment Variables

No environment variables are required for the base portfolio. If you add API integrations (e.g. contact form), create a `.env.local`:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> All Vite env variables must be prefixed with `VITE_` to be exposed to the client.

---

## Production Checklist

### Content
- [ ] Update `siteConfig.name`, `email`, `github`, `linkedin` in `config.js`
- [ ] Replace `resumeUrl: '#'` with actual resume PDF link
- [ ] Replace all placeholder project GitHub URLs with real repos
- [ ] Update `codingProfilesData` stats with current counts
- [ ] Confirm `siteConfig.twitter` or remove Twitter references

### SEO
- [ ] Replace `https://vedhanthm.dev` with actual deployed URL in `index.html`
- [ ] Create and upload a real `og-image.png` (1200×630 px) to `/public/`
- [ ] Update `sitemap.xml` `<lastmod>` date before each deploy
- [ ] Submit sitemap to Google Search Console

### Assets
- [ ] Add real `favicon-32.png` (32×32) to `/public/`
- [ ] Add real `apple-touch-icon.png` (180×180) to `/public/`
- [ ] Compress any images added to `/src/assets/` with squoosh.app

### Performance
- [ ] Run `npm run build` — confirm 0 errors, 0 warnings
- [ ] Run Lighthouse audit (target: Performance 90+, Accessibility 95+)
- [ ] Test on Chrome, Firefox, Safari, and mobile

### Security
- [ ] Confirm `vercel.json` security headers are active
- [ ] No API keys or secrets committed — check with `git log`

---

## License

MIT © 2025 [Vedhanth M](https://github.com/vedhanthm2024cse-cmd)

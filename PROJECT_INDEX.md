# Project WCP — Project Index

- **Index Name:** Project WCP
- **Brand / Client:** White Celebration Productions
- **Target Platform:** GitHub Pages (Static SPA / Landing Showcase)
- **Stack:** HTML5, Tailwind CSS v4 (`@tailwindcss/vite`), Vanilla ES Modules, Vite 6
- **Supported Displays:** Mobile (`320px+`), Tablet (`768px+`), Desktop PC (`1024px–1440px+`), Full HD & 4K TV (`1792px–2560px+`)

## Directory Map

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SEO/Open Graph metadata, responsive sections, lightbox modal, mobile drawer |
| `src/styles.css` | Tailwind CSS v4 `@theme` tokens, custom `xs`/`3xl`/`4xl` TV breakpoints, fluid `clamp()` typography, paper textures, smooth animations & `prefers-reduced-motion` support |
| `src/main.js` | Scroll progress & parallax, IntersectionObserver scroll reveals, reactive discipline switcher, animated portfolio filter, TV/keyboard lightbox, client reflections carousel, inquiry brief generator |
| `public/images/` | Optimized progressive JPEG editorial photography assets |
| `.github/workflows/deploy.yml` | Automated GitHub Actions build & deployment pipeline for GitHub Pages |
| `vite.config.js` | Vite build configuration (`base: './'` for seamless subpath or custom-domain hosting) |

## Quick Commands

```bash
npm install     # Install Vite and Tailwind CSS v4
npm run dev     # Start local development server
npm run build   # Build optimized production bundle to dist/
npm run preview # Preview the production dist/ bundle locally
```

# Project WCP — Project Index

- **Index Name:** Project WCP
- **Brand:** White Celebration Productions
- **Visual Direction:** Minimalist Monochrome (Black & White), Montserrat Bold/ExtraBold typography, sticky curtain layered scroll transitions
- **Target Platform:** GitHub Pages (Static Landing Page)
- **Stack:** HTML5, Tailwind CSS v4 (`@tailwindcss/vite`), Vanilla ES Modules, Vite 6
- **Supported Displays:** Mobile (`320px+`), Tablet (`768px+`), Desktop PC (`1024px–1440px+`), Full HD & 4K TV (`1792px–2560px+`)

## Directory Map

| Path | Purpose |
| --- | --- |
| `index.html` | Minimalist 5-layer sticky curtain landing page (`Intro`, `Studio`, `Work`, `Process`, `Contact`) + monochrome lightbox & mobile drawer |
| `src/styles.css` | Pure black-and-white Tailwind CSS v4 `@theme` tokens, Montserrat typography, `xs`/`3xl`/`4xl` TV breakpoints, sticky curtain transitions |
| `src/main.js` | Layered scroll depth recession, automatic light/dark header & rail polarity switching, accurate sticky anchor navigation, lightbox, contact form |
| `public/logos/` | Official logos (`Black.png`, `White.png`, `Transparent.png`, `Transparent White.png`, `WC_Landscape.png`) plus tightly cropped web variants (`wcp-landscape-*.png`, `wcp-stacked-*.png`, `wcp-mark-*.png`, `favicon.png`) |
| `public/images/` | Preview photography (styled in monochrome grayscale — drop your personal photographs here when ready) |
| `.github/workflows/deploy.yml` | Automated GitHub Actions build & deployment pipeline for GitHub Pages |
| `vite.config.js` | Vite build configuration (`base: './'` for seamless subpath or custom-domain hosting) |

## Quick Commands

```bash
npm install     # Install Vite and Tailwind CSS v4
npm run dev     # Start local development server
npm run build   # Build optimized production bundle to dist/
npm run preview # Preview the production dist/ bundle locally
```

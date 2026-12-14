# Project WCP — Project Index

- **Index Name:** Project WCP
- **Brand:** White Celebration Productions
- **Visual Direction:** Minimalist Monochrome (Black & White) UI with Montserrat Bold/ExtraBold typography, sticky curtain layered scroll transitions, and full-color original photography
- **Target Platform:** GitHub Pages (Static Landing Page)
- **Stack:** HTML5, Tailwind CSS v4 (`@tailwindcss/vite`), Vanilla ES Modules, Vite 6
- **Supported Displays:** Mobile (`320px+`), Tablet (`768px+`), Desktop PC (`1024px–1440px+`), Full HD & 4K TV (`1792px–2560px+`)

## Curated Photography Inventory (`public/images/`)

| Category | Featured Shot | Secondary Curated Shot |
| --- | --- | --- |
| **Astrophotography** | `astro-milky-way.jpg` (*Galactic Core*) | `astro-starlight.jpg` (*Deep Sky Band*) |
| **Creative** | `creative-sunset-frame.jpg` (*Horizon Within*) | `creative-industrial-frame.jpg` (*Steel Aperture*) |
| **Street** | `street-light-trails.jpg` (*After Hours*) | `street-atrium-light.jpg` (*Shaft of Light*) |
| **Cosplay** | `cosplay-ring-character.jpg` (*In Character*) | `cosplay-tactical-ghost.jpg` (*Tactical Contrast*) |
| **Events** | `events-crimson-parade.jpg` (*Crimson Procession*) | `events-court-drive.jpg` (*Mid-Drive*) |
| **Church Events** | `church-speaker.jpg` (*Spoken Word*) | `church-fellowship.jpg` (*Sunday Fellowship*) |
| **Birthday** | `birthday-remy-70.jpg` (*Seventy Years*) | `birthday-celebrant.jpg` (*Milestone Joy*) |

## Directory Map

| Path | Purpose |
| --- | --- |
| `index.html` | Minimalist 5-layer sticky curtain landing page (`Intro`, `Studio`, `Best Shots`, `Approach`, `Contact`) + full-aspect lightbox |
| `src/styles.css` | Pure black-and-white Tailwind CSS v4 `@theme` tokens, Montserrat typography, `xs`/`3xl`/`4xl` TV breakpoints, sticky curtain transitions |
| `src/main.js` | Layered scroll depth recession, light/dark header switching, 7-category reactive gallery filter, full-aspect lightbox, contact form |
| `public/logos/` | Official logos (`Black.png`, `White.png`, `Transparent.png`, `Transparent White.png`, `WC_Landscape.png`) + cropped web variants & favicon |
| `public/images/` | 14 curated, progressive-optimized photographs from `BEST_SHOTS.zip` |
| `.github/workflows/deploy.yml` | Automated GitHub Actions build & deployment pipeline for GitHub Pages |

# Project WCP — White Celebration Productions

Minimalist monochrome (black & white) layered landing page for **White Celebration Productions**, built for GitHub Pages with Tailwind CSS v4 and Montserrat typography.

- **Live Website:** https://teachermelict.github.io/project-wcp/
- **Terms & Copyright:** https://teachermelict.github.io/project-wcp/terms.html
- **Contact:** info.whitecelebration@gmail.com

## Highlights

- **Sticky Curtain Layered Scroll:** Five full-viewport alternating pure white, pure black, and light gray layers glide smoothly over one another as you scroll, with subtle depth recession and automatic light/dark header inversion.
- **Official Brand Identity:** Houses all official logos in `public/logos/` alongside tightly cropped transparent light/dark web lockups and custom favicon.
- **Curated Photography Showcase:** 14 optimized original shots organized across 7 categories (*Astrophotography, Creative, Street, Cosplay, Events, Church Events,* and *Birthday*) with a zero-orphan responsive grid and full-aspect lightbox.
- **Multi-Screen Adaptive:** Fluid `clamp()` scaling and extended Tailwind CSS v4 breakpoints (`xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`) tailored for Mobile, Tablet, Desktop PC, and Full HD / 4K TV displays.
- **Direct Contact & Legal Pages:** Zero-dependency `mailto:` contact form with clipboard backup and a dedicated Terms & Conditions / Copyright page (`terms.html`).

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

Every push to `main` automatically builds and deploys `dist/` (`index.html` and `terms.html`) via `.github/workflows/deploy.yml`.

## Changelog

### December 14, 2026 — Initial Launch (`v1.0.0`)
- Launched **Project WCP** live on GitHub Pages at `https://teachermelict.github.io/project-wcp/`.
- Implemented the minimalist monochrome black-and-white 5-layer sticky curtain landing page with **Montserrat** typography and responsive Mobile, Tablet, PC, and TV support.
- Integrated official White Celebration Productions logos (`public/logos/`) and 14 curated original photographs across 7 categories with reactive filtering and a full-aspect lightbox.
- Configured the **05 / Contact Us** slide with instant direct `mailto:info.whitecelebration@gmail.com` delivery and one-click message copy.
- Added the standalone **Terms & Conditions / Copyright** page (`terms.html`) and linked it from the site footer.

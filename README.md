# Project WCP — White Celebration Productions

Minimalist monochrome (black & white) layered landing page for **White Celebration Productions**, built for GitHub Pages with Tailwind CSS v4 and Montserrat typography.

## Highlights

- **Sticky Curtain Layered Scroll:** Full-viewport alternating pure white, pure black, and light gray layers glide smoothly over one another as you scroll, with subtle scale/dim depth and automatic light/dark header inversion.
- **Official Brand Identity:** Houses all official logos in `public/logos/` alongside tightly cropped transparent light/dark web lockups and favicon.
- **Multi-Screen Adaptive:** Fluid `clamp()` scaling and extended Tailwind CSS v4 breakpoints (`xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`) tailored for Mobile, Tablet, Desktop PC, and Full HD / 4K TV displays.
- **Ready for Personal Photography:** Drop your own photos into `public/images/` and update the 3 entries in `index.html` and `src/main.js`.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g., `TeacherMelICT/project-wcp`).
2. In your GitHub repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and deploys `dist/` via `.github/workflows/deploy.yml`.

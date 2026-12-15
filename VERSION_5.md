# Portfolio Version 5

The Version 5 portfolio is stored in [`version-5/`](version-5/).

- **Live (GitHub Pages):** <https://sidm13.github.io/version5/>
- **Deployment repository:** <https://github.com/SidM13/version5>

Version 5 builds on Version 3 (<https://github.com/SidM13/Portfolio-V3>) and adds imagery throughout:

- campus photos on the Formal Education cards and the Continuing Education panels (Stanford, UC Berkeley, San José State);
- workplace photos on every Professional Experience card;
- each Medium / NEX3 Studio article's own cover image as its card background, in a dark section;
- background images on all eight project cards, in a dark section;
- Sidereal Advisory made public, with four screenshots of the live site.

Wikimedia Commons photos are credited in the site footer.

This branch is intentionally **not** the GitHub Pages production source for this repository. The current published portfolio remains on the `main` branch.

## Local development

```bash
cd version-5
npm install
npm run dev    # http://localhost:5173/Portfolio-V3/ (the deployment repo builds for /version5/)
```

## Verification

```bash
npm run check
```

Changes pushed to `main` of `SidM13/version5` redeploy the live Version 5 site automatically.

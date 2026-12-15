# Portfolio V3: Siddharth Manchanda

A professional and academic portfolio for corporate recruiters, consulting firms, university faculty, research collaborators and admissions committees.

- **Live:** https://sidm13.github.io/Portfolio-V3/
- **Version 1 (preserved, never modified):** https://sidm13.github.io/, repo `SidM13/SidM13.github.io`
- **Read before changing anything:** [`CLAUDE.md`](CLAUDE.md), the permanent project rules for accuracy, logos, privacy and deployment

## Contents
1. [Overview](#overview)
2. [Technology stack](#technology-stack)
3. [Install & run](#install--run)
4. [Build & checks](#build--checks)
5. [Deployment](#deployment)
6. [Project structure](#project-structure)
7. [Content update guide](#content-update-guide)
8. [Logo asset management](#logo-asset-management)
9. [Publication update guide](#publication-update-guide)
10. [Project update guide](#project-update-guide)
11. [Replacing the resume & CV](#replacing-the-resume--cv)
12. [Review mode & open content items](#review-mode--open-content-items)

## Overview
A single-page site with hash-routed project detail pages:
- **Hero.** Typography-led by design, with no photographs. Shows credentials, achievements and certification badges, plus resume and CV downloads.
- **Affiliations band.** All 6 university and 6 employer logos. Each logo links to its entry further down the page.
- **§01 Overview:** professional and academic pathways.
- **§02 Professional Experience:** an interactive, reverse-chronological timeline that filters by country.
- **§03 Formal Education** and **§04 Continuing Education & Professional Development** (non-degree).
- **§05 Innovation & Projects.** FixLoop is the flagship. The section has category filters and search, and each project has a detail page at `#/projects/<slug>` with a gallery and previous/next navigation.
- **§06 Research Interests:** labelled as proposed.
- **§07 Publications:** 8 co-authored Medium articles with search, topic filter, sorting and a copy-APA-citation button.
- **§08 Certifications** (CSM, CSPO, SAFe 6) and **§09 Skills.**
- **§10 Contact.** Email links with topic-specific subjects. There is no form and no message is stored, so nothing simulates delivery.
- Light and dark themes, responsive down to 360px, WCAG 2.2 AA-oriented. A custom `404.html` is included.

## Technology stack
| Area | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 (`base: "/Portfolio-V3/"`) |
| Styling | Tailwind CSS 4 with semantic CSS-variable tokens in `src/styles/index.css` |
| Icons / motion | lucide-react · Framer Motion via `LazyMotion` (animation features load asynchronously) |
| Fonts | Self-hosted DM Serif Display, Fira Sans and Fira Mono (SIL OFL) in `public/fonts`, with the critical ones preloaded |
| Routing | A minimal hash router (`src/utils/router.ts`), which works on GitHub Pages with no server rewrites |
| Hosting | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) |

There is no backend, no analytics and no third-party requests at page load.

## Install & run
Requires Node 22+.
```bash
npm install
npm run dev          # http://localhost:5173/Portfolio-V3/   (shows review flags, see below)
```

## Build & checks
```bash
npm run build        # type-check (tsc) + production build → dist/
npm run preview      # serve dist/ at http://localhost:4173/Portfolio-V3/
npm run check        # build + check:assets + check:seo (CI runs this)
npm run check:assets # every asset-manifest path exists; no private files in dist/
npm run check:seo    # JSON-LD articles match publications.ts; meta/canonical/robots present; SEO files in dist/
npm run build:review # build WITH review flags into dist-review/ (for proofreading, never deployed)
```

## Deployment
Deployment happens only with Siddharth's explicit approval (CLAUDE.md §9).

**One-time setup**
1. Create the public repository **`SidM13/Portfolio-V3`**. Never reuse or modify `SidM13.github.io` or `SidM13/Portfolio-V2`.
2. Push this project to `main`.
3. In the repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

**Every deploy:** push to `main`. The workflow runs `npm ci` and `npm run check`, uploads `dist/`, and deploys. Watch it under the **Actions** tab. The site is served at `https://sidm13.github.io/Portfolio-V3/`.

**Subpath notes**
- All asset URLs are prefixed with `/Portfolio-V3/` by Vite.
- Project pages use `#/projects/<slug>`, so direct links work.
- `public/404.html` turns path-style links such as `/Portfolio-V3/projects/fixloop` into the hash route and shows a branded 404 page for everything else.
- `robots.txt` only takes effect at the domain root, which belongs to V1. Submit `https://sidm13.github.io/Portfolio-V3/sitemap.xml` in Google Search Console instead.

**Before each deploy:**
- Re-check the external demo links and update `availability` in `src/data/projects.ts`.
- Run `npm run check`.

## Project structure
```
src/
  data/            ← ALL content lives here (single source of truth)
    profile.ts       name, headline, summary, achievements, contact, documents, navigation
    experience.ts    6 roles (reverse-chronological)
    education.ts     degrees + continuing education
    projects.ts      innovation projects + professional case studies (detail pages)
    publications.ts  8 articles + APA citation builder
    certifications.ts, skills.ts, research.ts
    assetManifest.ts every logo / badge / screenshot with source + verification status
  components/      OrganizationLogo, Header, Footer, Reveal, ReviewFlag, DownloadButtons …
  components/sections/  one file per homepage section
  components/projects/  ProjectCard, Gallery, ProjectLinks
  pages/           HomePage, ProjectDetailPage
  utils/           router, meta (titles/descriptions), useTheme, publicUrl, cn
  assets/          logos/{universities,employers,issuers,projects}, badges/certifications,
                   screenshots/projects, brand
public/            fonts/, documents/ (PDFs), favicons, og-image.png, robots.txt, sitemap.xml, 404.html
scripts/           verify-assets.mjs, check-seo.mjs
private/           git-ignored originals (never committed, never deployed)
```

## Content update guide
Edit only `src/data/*.ts`; components never hard-code facts. After any change, run `npm run check`.

| To change… | Edit |
|---|---|
| Headline, summary, hero achievements, contact | `src/data/profile.ts` (also update `<title>`/description in `index.html` and `src/utils/meta.ts` if the headline changes) |
| A role | `src/data/experience.ts`. Keep reverse-chronological order. `achievements[0]` is the highlighted achievement |
| A degree or course | `src/data/education.ts` (`education` = degrees, `continuing` = non-degree) |
| Skills | `src/data/skills.ts`. Give each skill an `evidence` note. Do not add proficiency bars |
| Certifications | `src/data/certifications.ts`. Add `verifyUrl` only with your real credential link. Never invent IDs or dates |

**Accuracy rules:**
- Never add metrics, outcomes or credentials that are not in your documents.
- If sources conflict, add a `CR-xx` entry in the local `CONTENT_REVIEW.md` and `review: ["CR-xx"]` on the item.

## Logo asset management
1. Use only **authentic, official** artwork. Never redraw, recolour or generate a logo.
2. Put the original file in the right folder under `src/assets/` (for example `logos/employers/acme.png`). The original is the master.
3. Create a web derivative: lossless WebP for flat artwork, or quality ≥ 90 for gradients, at 2× the largest display size with the aspect ratio preserved. Save it next to the master as `acme.webp`.
4. Register it in `src/data/assetManifest.ts`: `id`, `organization`, `category`, import of the `.webp`, `source` (where it came from), `localPath`, `verification`, and `aspect` (`"square"` / `"wide"`).
5. Use it anywhere with `<OrganizationLogo id="acme" size="md" />`. Pass `decorative` when the organization name is visible next to it.
6. If no authentic logo exists, set `verification: "missing"` and omit `src`. The component then renders nothing rather than a substitute.
7. Run `npm run check:assets`.

## Publication update guide
1. Add an entry at the top of `publications` in `src/data/publications.ts`:
   - **Fields:** `title` (exact display title), `apaTitle` (sentence case), `apaSuffix` (2026a, b… in date order for same-year items), `authors`, ISO `date`, `url`, `category`, and a one-line `description`.
   - **Description:** base it only on the title or the article's own subtitle.
2. Add the matching `Article` object to the JSON-LD in `index.html`.
3. Run `npm run check:seo`. It fails if the two lists differ.
4. Keep the "co-authored industry article — not peer-reviewed" labelling. Never add citation counts or readership numbers.

## Project update guide
1. Add or edit an object in `src/data/projects.ts`. The `slug` becomes `#/projects/<slug>`. Fill every detail-page field:
   - summary, problem, solution, objectives, methodology, contribution, tools, outcomes
   - `type`, `categories`, `status`, `period`
2. **Screenshots.** Use only authentic captures. Save `name.webp` (≤1440 px wide) plus a 480 px `name-thumb.webp` in `src/assets/screenshots/projects/`. The thumbnail is attached automatically. Give each screenshot an `alt`, `caption` and `source`.
3. **Links.** Set each link's `availability` (`live` / `limited` / `unavailable`, with a `note`) after actually testing it, and update `linksChecked`.
4. **Ownership.** If ownership is unconfirmed, set `reviewOnly: true`. The project is then hidden from the public build.
5. **Prototype data.** Keep prototype features and proposed features separate. Sample or simulated data must never be presented as results.

## Replacing the resume & CV
Public files: `public/documents/Siddharth-Manchanda-Resume.pdf` and `public/documents/Siddharth-Manchanda-Academic-CV.pdf`. Paths are set in `profile.documents`.

1. Put the new original in `private/resumes/`, which is git-ignored.
2. Make a **privacy-reviewed copy.** Remove the phone number and any other unapproved personal data using **true redaction**, not a white box over the text. PyMuPDF `add_redact_annot` + `apply_redactions` works. Also clear the document metadata.
3. Verify by extracting the text: there must be no phone number.
4. Replace the file in `public/documents/` under the same name. Run `npm run check`, then click both download buttons on desktop and mobile.
5. Make sure the PDF content agrees with the site, or log the difference in the local `CONTENT_REVIEW.md`.

## Review mode & open content items
`npm run dev` and `npm run build:review` show dashed **verify: CR-xx** flags next to unresolved content. They are compiled out of `npm run build`.

The content-review log (`CONTENT_REVIEW.md`) and the internal reports in `docs/` (inventories, QA report) are kept **locally and are not part of this public repository**. Progress is tracked in [`DEVELOPMENT_PROGRESS.md`](DEVELOPMENT_PROGRESS.md).

## Licences
Fonts are licensed under the SIL Open Font License (licence files in `public/fonts`). Organization logos and certification badges belong to their respective owners and are shown only to identify Siddharth's education, employment and credentials.

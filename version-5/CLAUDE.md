# Portfolio V3: permanent project instructions

Siddharth Manchanda's personal portfolio, Version 2.0.
Target URL: https://sidm13.github.io/Portfolio-V3/

These rules are mandatory for every session, every agent and every contributor.

## 1. Protect Version 1
- V1 lives in the GitHub repo **SidM13/SidM13.github.io** and is served at https://sidm13.github.io/.
  The Phase 1 baseline is commit `0bce34b`.
- **Never** push to, open PRs against, rewrite history of, delete, or modify that repository or its GitHub Pages settings.
- The related repos `SidM13/Portfolio-` and the local `~/portfolio-website` (Json-Portifolio-) are also off-limits.
- To reuse a V1 asset, copy it into this project and record it in `src/data/assetManifest.ts`.

## 2. Preserve university and employer logos
- Use only **authentic, official** logos. Never generate, redraw, recolour, trace or "approximate" a logo.
- Do not stretch, crop or distort a logo. Keep its original colours, proportions and aspect ratio (`object-contain`).
- Every logo goes through `<OrganizationLogo id="…" />`, backed by `src/data/assetManifest.ts`.
- If no authentic logo exists, set `verification: "missing"`. The component then renders a neutral placeholder.
  Report the gap in `CONTENT_REVIEW.md`. Never substitute another image.
- Required universities: NYIT, Northeastern, The NorthCap University, Stanford, UC Berkeley, San Jose State.
- Required employers: Nex3 Consulting Inc., EXL Service, Northeastern University, ONGC, AITMC, Toshiba Water Solutions.
- Required badges: CSM, CSPO, Certified SAFe 6 Agilist (all three now on file as official artwork).
- University logos appear with every education entry (Academic Journey); employer logos with every experience entry (Professional Journey). Never use generic icons, initials or AI-made marks in their place.

## 3. Maintain factual accuracy
- The sources of truth are the private resumes in `private/resumes/` and Siddharth's written confirmations.
- Content lives only in `src/data/*.ts`. Do not hard-code facts inside components.
- When sources conflict, do not pick a side silently. Log it in `CONTENT_REVIEW.md` with a `CR-xx` id and reference that id in the data file (`review: ["CR-xx"]`).

## 4. Never fabricate achievements or credentials
- Do not invent metrics, outcomes, titles, dates, degrees, certifications, awards, clients or testimonials.
- Do not upgrade wording beyond the source. "Helped develop" must not become "Led". A plan must not be described as "adopted" unless the source says so.
- Show a credential only when it is in the resumes or backed by a certificate document, and still open review items are resolved.

## 5. Preserve approved project assets
- Approved assets are the files listed as `verified` in the asset manifest, plus the certificate documents in `public/documents/`.
- Do not delete, replace or re-compress them without approval. New assets need a manifest entry that records their source.

## 6. Maintain a consistent visual identity
- The look is an "executive dossier": ivory paper with navy ink in light mode, and deep navy with ivory in dark mode. Gold hairlines and numbered § sections. Teal is used for links.
- It descends from V1: navy `#0e1729`, teal, and the gold SM monogram.
- Fonts: DM Serif Display (display), Fira Sans (body), Fira Mono (labels).
- Light and dark modes are required. Semantic tokens (`--paper`, `--ink`, `--muted`, `--gold`, `--gold-ink`, `--teal` …) live in `src/styles/index.css`. Use the tokens, not ad-hoc hex values. Small gold text must use `text-gold-ink` to keep contrast.

## 7. Mobile responsiveness and accessibility
- Build mobile-first. Layouts must work at 360px width with no horizontal scroll.
- Target WCAG 2.2 AA: semantic landmarks, visible focus states, alt text (decorative logos use `alt=""` when the name is visible), contrast of at least 4.5:1, and full keyboard navigation.
- Respect `prefers-reduced-motion`. Framer Motion is wrapped in `<MotionConfig reducedMotion="user">`.

## 7a. NO PHOTOGRAPHS OF SIDDHARTH (decision 2026-11-30, overrides everything else)
- No headshot, portrait, personal photograph, AI-generated portrait, avatar, silhouette, profile-picture placeholder or photo container anywhere on the site.
- The hero is typography-led by design: name, headline, statement, summary, credentials, achievements, certifications and calls to action.
- Do not use screenshots that feature personal photographs of people. This is why the Chargeman homepage capture was rejected.

## 7b. Confirmed positioning and content decisions (2026-11-30)
- Lead with **Project Management | Business Strategy | AI Innovation & Research**. Hero statement: "Bridging Business, Technology and Research to Drive Meaningful Transformation."
- Supporting themes: AI innovation, marketing, consulting, business analytics, financial auditing. Never present Siddharth as only a marketer, an auditor or a software developer.
- Audience: corporate recruiters, hiring managers, consulting firms, professors, research collaborators and PhD admissions committees. Keep both the professional and the academic pathways.
- MBA: show "MBA Candidate", Jan 2026 to Mar 2027 (expected, pending university confirmation), until the degree is conferred.
- Six Sigma is a skill or methodology only. Do not present it as a certification until the issuer, level and date are confirmed.
- Do not show certification issue dates, expiry dates, credential IDs or verification links until they are verified.
- The 8 Medium articles are labelled **co-authored industry articles / thought leadership, not peer-reviewed**. Keep titles, authors, dates and links exactly as they are.
- Public contact channels: smanch06@nyit.edu, LinkedIn, GitHub, and Vancouver, BC. Never publish the phone number or residential address.
- Employer names and logos may be shown. Confidential client names, internal data and proprietary documents may not. New client identities need approval.
- Prototype figures (FixLoop dashboard and app screens, projections) are sample or projected data. Never present them as results.

## 7c. Phase 3 content rules (2026-11-30)
- **Unresolved conflicts stay visible to reviewers.** Every data item with an open `review: ["CR-xx"]` shows a dashed "verify: CR-xx" flag in `npm run dev` and `npm run build:review`. The flags are compiled out of the normal `npm run build`. Never delete a `review` ref until the item is resolved in CONTENT_REVIEW.md.
- **MBA:** shown as "Jan 2026 – Present", MBA Candidate, not conferred. Do not show a completion date until it is confirmed (CR-01).
- **Continuing education is non-degree.** It lives in its own section and every entry carries a type label. Show years only. Month dates and completion status are unverified.
- **Publications:** the 8 titles, authors, dates and URLs are fixed exactly as given. Descriptions must come only from the title and Siddharth's research statement; do not write abstracts. Never add citation counts, reads, claps or impact metrics. "Medium" appears as a text label only, not the Medium logo.
- **Research interests** are labelled *proposed*. Never call Siddharth a PhD student, a doctoral candidate or an established researcher, and never name the programs he has applied to.
- **Certifications:** `aboutUrl` links to the issuer's public description page. Add `verifyUrl` only when Siddharth supplies his own credential link. Never invent credential IDs or dates.
- **Skills:** every skill records its evidence in `src/data/skills.ts`. Do not use proficiency bars or percentages.

## 7d. Phase 4 — Innovation & Projects rules (2026-11-30)
- **All projects live in `src/data/projects.ts`**, including the 4 professional case studies. Each has a `type` label (Academic project & AI prototype / Academic project / Personal prototype / Professional work / Website project / Professional case study), `categories`, `status` and the full detail-page fields.
- **Detail pages use hash routes** (`#/projects/<slug>`). These work on GitHub Pages with no 404 rewrites. Plain anchors (`#experience`) still scroll the homepage. Do not switch to path routing without adding a 404.html fallback.
- **Demo links record availability** (`live` / `limited` / `unavailable`) and the check date (`linksChecked`). Unavailable links render as a warning, never as a working button. Re-check every URL before deployment and update `availability`.
- **Prototype vs proposed:** FixLoop's working prototype features and proposed features stay in separate sections. Prototype figures (dashboard KPIs, projections, revenue tiers) are sample or simulated data and are never shown as results. FixLoop is never described as an operating business.
- **Ownership gate:** projects without evidence of Siddharth's authorship use `reviewOnly: true` and are hidden from the public build (currently Sidereal Advisory).
- **Screenshots:** use only authentic captures or Siddharth's own deck slides, and record the source on each image. Do not use slides that carry teammates' names. Do not use pages that show personal photographs (Chargeman).
- **Techsoft:** do not show any savings figure, because the sources conflict. Only figures recomputed from the case workbook may be shown.

## 7e. Phase 5 — production rules (2026-11-30)
- **Quality gate:** `npm run check` (build + asset manifest + private-file scan + SEO sync) must pass before any push. CI runs the same command.
- **Fonts** are self-hosted in `public/fonts` and the critical ones are preloaded in `index.html`. Do not re-add Google Fonts or any third-party request.
- **Images:** keep the original masters and serve WebP derivatives (logos: lossless or q≥90 at 2× display size; screenshots: ≤1440px plus a 480px `-thumb.webp`). Every `<img>` needs `width`/`height` or a fixed box.
- **Performance budget:** keep the critical JS ≤ 160 KB gzip. Framer Motion must stay behind `LazyMotion` (`m.*` components only; `motion.*` breaks the budget). Keep the hero text visible on first paint (no fade-from-0).
- **SEO sync:** if the homepage title or description changes, update `index.html` and `src/utils/meta.ts`. If publications change, update the JSON-LD in `index.html` (`npm run check:seo` enforces this).
- **Public PDFs** in `public/documents/` must be privacy-reviewed: phone removed with true redaction and metadata cleaned. Originals stay in `private/`.
- **Internal docs:** `CONTENT_REVIEW.md` and `docs/` must never contain personal data, identity-document details, file paths to private material, or client personal details.

## 8. Protect personal and confidential information
- `private/` is git-ignored and must never be committed, bundled or deployed. It holds the original resumes, candidate photos and notes.
- Approved for publication: smanch06@nyit.edu, LinkedIn, GitHub, "Vancouver, BC". Do not publish the phone number, any personal email, home address, identity documents, student numbers or certificate IDs without explicit approval.
- No photographs of Siddharth may be used (see §7a).
- Do not send personal data to external services.

## 9. Do not deploy without approval
- Do not push to a remote, create a GitHub repo, enable Pages or run a deploy workflow without Siddharth's explicit, per-occasion approval.
- Before any deploy, run `npm run build`, then `npm run check:assets`, which also confirms that no private files are in `dist/`.

## Project map
```
src/
  assets/      logos/{universities,employers,issuers,projects} badges/certifications
               screenshots/projects brand  photos/{campus,workplaces} covers/  (places and article covers only — never photos of Siddharth, §7a)
  components/  OrganizationLogo, Header, Footer, ThemeToggle, Reveal, SectionHeader …
  components/sections/  Hero, Affiliations, Pathways, AcademicJourney, ProfessionalJourney,
               FeaturedProjects, CaseStudies, Publications, Credentials, Contact
  layouts/     SiteLayout
  pages/       HomePage
  data/        profile, education, experience, certifications, publications, projects,
               caseStudies, skills, assetManifest
  styles/      index.css (Tailwind v4 + @theme tokens)
  types/       content.ts
  utils/       cn, publicUrl, useTheme
public/documents/   approved downloadable documents (certificates)
private/            NEVER COMMITTED: original resumes
docs/phase-1/       inventories and reports
```

## Workflow
- `npm run dev` (shows review flags), `npm run build` (public build, no flags), `npm run build:review` (flags, output in dist-review/), `npm run preview`, `npm run check` (full gate), `npm run check:assets`, `npm run check:seo`
- Deployment: `.github/workflows/deploy.yml` (GitHub Actions → Pages) on push to `main` of **SidM13/Portfolio-V3** only, and only after explicit approval.
- Track progress in `DEVELOPMENT_PROGRESS.md`. Track open facts in `CONTENT_REVIEW.md`.
- Finish the current phase, report, and stop. Do not start the next phase without approval.

# Development progress: Portfolio V2

| Phase | Scope | Status |
|---|---|---|
| 1 | Discovery, inventories, protected V2 environment, scaffold, initial build | ✅ Complete (2026-11-30) |
| 2 | Content decisions, information architecture, visual design and homepage build, local preview testing | ✅ Complete (2026-11-30) |
| 3 | Full professional and academic content integration: career timeline, education, continuing education, research interests, publication library, certifications, skills | ✅ Complete (2026-11-30) |
| 4 | Innovation & Projects: flagship FixLoop, filterable and searchable project index, 9 project detail pages with galleries and prev/next navigation, URL validation | ✅ Complete (2026-11-30) |
| 5 | Production readiness: content and logo audit, contact, resume downloads, SEO, performance, accessibility, testing, 404, CI/CD, documentation; then deployment | ✅ **Deployed 2026-11-30** with explicit approval: https://sidm13.github.io/Portfolio-V2/ |

---

## Phase 1: Discovery and foundation ✅
See `docs/phase-1/`. Baseline V1 is `SidM13/SidM13.github.io@0bce34b`, untouched.

## Phase 2: Content, IA and design ✅

**Decisions applied** (from Siddharth's clarifications; details in CLAUDE.md §7a/§7b and CONTENT_REVIEW.md)
- Positioning: Project Management | Business Strategy | AI Innovation & Research, with the confirmed hero statement
- No photographs of any kind. The hero is typography-led
- MBA Candidate, Jan 2026 – Mar 2027 (expected)
- Six Sigma appears as a skill only. Certification dates are not shown
- The 7 Medium articles are labelled co-authored industry articles (not peer-reviewed)
- Contact: NYIT email, LinkedIn, GitHub, Vancouver. No phone number

**Information architecture: single page, 10 regions**
1. Hero: name, headline, statement, summary, CTAs, and a credentials panel (3 degrees with logos, 4 verified achievements, 3 certification badges)
2. Affiliations band: all 6 university and 6 employer logos
3. §01 Overview: two pathways (professional, academic)
4. §02 Academic Journey: 3 degrees and 3 continuing-education entries, each with its university logo
5. §03 Professional Journey: 6 roles on a timeline, each with its employer logo, plus expandable full responsibilities
6. §04 Featured Projects: FixLoop flagship (website and mobile screenshots, 5 pillars, disclaimer), then Project Pilot, Nex3, Techsoft and Chargeman
7. §05 Professional Case Studies: EXL, ONGC, Toshiba, AITMC (challenge, approach, evidence)
8. §06 Research & Publications: 7 articles, themes, non-peer-reviewed label
9. §07 Credentials & Capabilities: CSM, CSPO and SAFe 6 badges; 4 additional certificates with documents; 6 skill groups
10. §08 Contact: 4 intent cards (mailto) and direct channels

**Design system:** "executive dossier" in ivory and navy, with gold hairlines and numbered sections. Fonts are DM Serif Display, Fira Sans and Fira Mono. Light and dark modes follow the system setting, with a persistent toggle and no flash on load. Framer Motion fade-up reveals respect reduced motion.

**New assets**
- Official Scrum Alliance CSM and CSPO badges
- 4 authentic project screenshots in WebP (FixLoop website, FixLoop mobile prototype, Project Pilot, Nex3 site)
- A favicon made from the SM monogram

**Verification (local preview, `vite preview` at /Portfolio-V2/, scrolled end-to-end in Chrome via puppeteer-core)**
| Check | 1440 light | 1440 dark | 820 tablet dark | 390 mobile light/dark |
|---|---|---|---|---|
| Horizontal overflow | none | none | none | none |
| Broken images | 0 | 0 | 0 | 0 |
| Images without alt | 0 | 0 | 0 | 0 |
| Elements left invisible after reveal | 0 | 0 | 0 | 0 |
| Console errors | 0 | 0 | 0 | 0 |
| `<h1>` count | 1 | 1 | 1 | 1 |

- `npm run build` passes (tsc and vite). `npm run check:assets` passes: 24 manifest paths, no private files in `dist/`.
- JS bundle is about 146 KB gzip; CSS is about 8 KB gzip.

**Deferred to later phases**
- Nex3 logo PNG is 539 KB. Convert to WebP or SVG in Phase 4.
- Higher-resolution NorthCap logo (CR-17).
- OG / social image, and a sitemap if the site becomes indexable. `noindex` is set during development.
- A formal WCAG audit with axe and Lighthouse (Phase 4). Phase 2 covered semantic landmarks, the skip link, focus-visible styles, `aria-current` navigation, Escape to close the menu, and contrast-checked tokens.

## Phase 3: Content integration ✅ (2026-11-30)

**New and rebuilt sections** (in page order, 11 numbered sections)
| § | Section | What's new |
|---|---|---|
| 02 | Professional Experience | Interactive reverse-chronological timeline with a year rail, filtering by country (All / Canada / USA / India) using `aria-pressed`, per-card expand and collapse using `aria-expanded` and `aria-controls`, and Expand all / Collapse all. Each card shows the employer logo, role, company, location, dates, a key achievement, skills, and (when expanded) responsibilities and any further achievements. |
| 03 | Formal Education | Three degree cards, each with the university logo, dates, GPA and location. NYIT shows "MBA Candidate · Jan 2026 – Present · not yet conferred". |
| 04 | Continuing Education & Professional Development | A separate, explicitly **non-degree** section. Stanford has 7 courses with years. UC Berkeley (summer program) and SJSU (non-degree program) carry type labels. All three show their university logos. |
| 07 | Academic Research Interests | A two-paragraph statement, a "proposed question" and 8 proposed interests. Siddharth is not described as a PhD student. |
| 08 | Publications & Thought Leadership | A library of all 7 articles with text search, 4 topic filters, newest/oldest sorting, a live result count and an empty state. Each card has title, authors, date, topic, description, the Medium text label, the "Co-authored industry article" label, a Read Article button and a Copy APA Citation button (clipboard API with fallback, plus a screen-reader announcement). |
| 09 | Professional Certifications | Showcase of the CSM, CSPO and SAFe 6 Agilist badges, each with issuer and an official "About this certification" link. No IDs or dates. Additional credentials are listed below. |
| 10 | Skills & Competencies | 6 categorized cards with 44 skills in total. No proficiency bars. Each skill's evidence source is recorded in `src/data/skills.ts`. |

Navigation updated: Experience · Education · Projects · Research · Publications · Credentials · Contact.

**Content validation**
- Every experience item was cross-checked against R/CV. Additions that come only from the Phase 3 brief are logged as CR-29.
- MBA date conflict: CR-01 reopened. The degree shows as "Present" and not conferred, and no completion date is displayed.
- Continuing-education titles, dates and types are flagged (CR-05, 06, 07, 30). Only years are shown.
- Publications: titles, authors and URLs were cross-checked across the CV, the Phase 3 brief, the APA reference PDF and the research statement. One date conflict was found (CR-31). Live Medium verification was not possible from this environment (CR-11).
- Skills: each item was mapped to evidence. Weakly evidenced items are logged as CR-32.
- **Review mode:** `npm run dev` and `npm run build:review` render "verify: CR-xx" flags beside unresolved content. `npm run build` compiles them out (confirmed: 0 flags in the production bundle).

**Verification (production build, `vite preview` at /Portfolio-V2/, puppeteer-core with installed Chrome)**
- Interaction test passed:
  - Timeline: 6 roles. The India filter shows 3 (ONGC, AITMC, Toshiba). Expand all opens every visible card. The order is reverse-chronological.
  - Publications: 7 shown. Newest-first sorting starts with the Nov 8 article and oldest-first with Jul 16. Searching "local" returns 2. The topic filters return 2, 3, 1 and 1 articles. The no-results state and Reset work.
  - Copy APA Citation put exactly `Purmehdi, M., & Manchanda, S. (2026g, November 8). One person organization template owner and AI. Medium. https://medium.com/p/803d39f6885a` on the clipboard.
  - All 7 Medium hrefs match the brief.
- Layout test: 1440 light and dark, 820 tablet, 390 mobile dark and 360 mobile light all have no horizontal overflow, 0 broken images, 0 images without alt, nothing left invisible and 0 console errors.
  - A Contact-grid overflow at 360px was found and fixed.
  - As a safeguard, 20 responsive grids now have an explicit `grid-cols-1` base.
- `npm run build` passes, as does `npm run check:assets` (24 paths, no private files in dist/).

**Open items for Siddharth** (see CONTENT_REVIEW.md 🔴)
- CR-01: MBA completion date.
- CR-05: Stanford official course titles and dates.
- CR-06: SJSU type and dates.
- CR-11: click-test the Medium links and titles.
- CR-31: chatbot article date (Oct 1 vs Oct 6).

## Phase 4: Innovation & Projects ✅ (2026-11-30)

**What was built**
- **§05 Innovation & Projects** on the homepage replaces the Phase 2 projects and case-study sections. It contains:
  - A **flagship FixLoop feature**: logo, sustainability objective, live demo buttons and three prototype thumbnails.
  - **Category filters** (All, AI Innovation, Business Analytics, Project Management, Digital Transformation, Sustainability, Professional Case Studies) with counts.
  - **Project search** across name, summary, type, tools and categories, with an empty state.
  - Featured-first **project cards**.
- **9 public project detail pages** at `#/projects/<slug>`: FixLoop, Project Pilot, Techsoft, Nex3, Chargeman, EXL, ONGC, Toshiba and AITMC. Sidereal is in review mode only. Each page has:
  - Breadcrumb, type label, status, period and categories.
  - Logo and executive summary.
  - Problem, solution, objectives, methodology, individual contribution, tools, and results or prototype outcomes.
  - A confidentiality note where relevant.
  - Previous/next project navigation (wraps around) and a link back to the projects section.
  - A "Project not found" page for unknown slugs.
- **Screenshot gallery:** main image, previous/next buttons, thumbnails, arrow keys, and a full-screen viewer (Escape closes it and focus returns). Each image shows its source.
- **Demo buttons that reflect availability:** live links are buttons. "Limited" links carry a note (the Expo mobile app). Unavailable links appear as a warning with the reason and the check date, not as links.
- **FixLoop extra sections:** sustainability objective, target customers (personas), customer journey, business model (labelled as proposed, no revenue claimed), "Working in the prototypes" next to "Proposed — not yet built", and the Stanford coursework.
- **Techsoft extra sections:** decisions analysed, business constraints, and figures recomputed from the case workbook. No savings estimate.
- **Hash router** (`src/utils/router.ts`): GitHub Pages compatible. Browser back/forward works. Returning to a homepage anchor lands on the section, and the page title updates per project.

**New authentic assets (all recorded in the manifest)**
- FixLoop logo and mark, cropped unaltered from the live site header.
- 5 slides from Siddharth's Stanford showcase deck (Nov 30 2026): title, three prototypes, website, dashboard (simulated data) and mobile app.
- Captures of the mobile prototype's Expo launch page and the Project Pilot command center.
- Techsoft slide 3 (presented by Siddharth).

**URL validation (Nov 30 2026)**
| URL | Result |
|---|---|
| sidm13.github.io/FixLoop, Project-Pilot, Project-Pilot/command-center, Nex-3-consulting- | ✅ 200 |
| pasted-assets--sidm13.replit.app (mobile) | ✅ 200, but an Expo launch page (QR code to Expo Go) |
| chargemanenergy.com · sidereal.lovable.app | ✅ 200 |
| fixloop-repair-first.lovable.app · chargeman-energy-crafted.lovable.app | ❌ 404 "Project not found" |
| prodash-analytics-…run.app (FixLoop dashboard) | ❌ 500, then 503 on 3 retries |
| GitHub repos for FixLoop, Project-Pilot, Chargeman, Sidereal | ✅ 200 |

**Ownership checks:** every commit in the FixLoop, Project-Pilot and CHARGEMAN repos is authored by Siddharth Manchanda or SidM13. The FixLoop Stanford deck names Siddharth as presenter. In the Techsoft report, Siddharth authored sections 1–2. Sidereal could not be confirmed (CR-38).

**Tests (production build, puppeteer-core, Chrome)**
- Index:
  - 9 cards. Category counts: AI Innovation 3, Business Analytics 5, Project Management 3, Digital Transformation 3, Sustainability 1, Professional Case Studies 4.
  - Searching "solver" returns Techsoft. The empty state and Reset work. Sidereal is hidden.
- Detail pages:
  - A card click opens `#/projects/fixloop` scrolled to the top, with the correct page title.
  - Gallery: next and thumbnails work; full screen opens with focus on Close, arrow keys work, and Escape closes it.
  - Next/previous project navigation works, including wrap-around. Back to all projects lands in the projects section. The browser Back button works.
  - All 9 deep links render with 0 broken images and no horizontal overflow. Unknown slugs show "Project not found".
  - None of the unavailable URLs appears as a link.
- Layout:
  - Home at 1440 and 360. FixLoop detail at 1440 light and dark and at 360. Techsoft at 1440. Chargeman at 360 dark.
  - In all of them: no overflow, 0 broken images, 0 images without alt, nothing left invisible, 0 console errors.
- Bugs found and fixed during testing:
  - Detail pages opened mid-scroll because of smooth scrolling; they now jump instantly.
  - The gallery's position carried over between projects and crashed the next/previous navigation; each project page is now keyed by its slug.
  - Returning to `#projects` misaligned after layout shifts; the position is now corrected after the layout settles.
- `npm run build` passes, as does `npm run check:assets` (34 paths, no private files in dist/). No review flags in the public bundle.

**Open items for Siddharth**
- CR-35: republish the FixLoop Lovable site and dashboard, or send new URLs.
- CR-38: confirm Sidereal ownership.
- CR-37: confirm Chargeman scope and that the client can be named.
- CR-30: choose which Stanford course title to show in Education.

## Phase 5: Production readiness ✅ (2026-11-30), deployment pending approval

**Content and logos**
- Full audit against R, CV, V1, the briefs and project evidence. See `docs/QA_REPORT.md` §2 and §3.
- 12/12 mandatory logos are present, authentic, undistorted and accessible, and each links to its entry. All 3 badges are present.
- The hero `h1` accessible name was fixed: it read "SiddharthManchanda" because of the `<br>`.
- ID-document references were sanitized out of the internal docs.

**Contact and documents**
- 5 inquiry categories (`mailto:` with subject lines): employment, academic collaboration, research, consulting and projects, general.
- Direct channels and a no-simulation note.
- Privacy-reviewed resume and CV PDFs (phone truly redacted, metadata cleaned), downloadable from the hero and Contact.

**SEO**
- The specified title and description, canonical URL, Open Graph and Twitter tags, `og-image.png` (1200×630, no photo).
- JSON-LD: WebSite, ProfilePage, Person and 7 Articles.
- `sitemap.xml`, `robots.txt`, a favicon set and a `noscript` fallback. Per-project titles and descriptions are set at runtime.
- `npm run check:seo` added.

**Performance**
- Self-hosted, preloaded fonts.
- WebP logo derivatives (−830 KiB) and screenshot thumbnails with `srcset`.
- `LazyMotion` (critical JS 182 → 151 KB gzip) and intrinsic image sizes (CLS 0).
- Measured and reverted: lazy-loading the detail page.

**Accessibility**
- Contrast tokens adjusted (`--gold-ink` #6f531f).
- Invalid `dl` markup fixed.
- axe: 0 violations across 7 scans. Lighthouse accessibility: 100 everywhere.

**Infrastructure**
- `public/404.html`: branded page, and path-style project links redirect to hash routes.
- `.github/workflows/deploy.yml`: Pages via Actions, running `npm run check`.
- Comprehensive `README.md`.

**Lighthouse (final):**
- **Home:** mobile 91 (simulated) / 94 (DevTools); desktop 100.
- **FixLoop:** mobile 87 / 94; desktop 100.
- **Accessibility, best practices and SEO:** 100 in every run.

**Deployment prerequisites (verified)**
- `SidM13/Portfolio-V2` does not exist yet, so the name is available.
- The SidM13 account is authenticated in `gh` (inactive; the active account is piratesandnavy, which cannot create repos under SidM13).
- The V1 repo HEAD is still `0bce34b`.

**Phase 6 options (not started):**
- Build-time pre-rendering of the hero.
- Re-run Lighthouse on the live URL.
- Submit the sitemap in Search Console.
- Resolve the 🔴 CONTENT_REVIEW items.

## Deployment ✅ (2026-11-30, approved by Siddharth)
- **Repository:** https://github.com/SidM13/Portfolio-V2 (public). The initial commit is `bd47a8b`.
- **Hosting:** GitHub Pages, with GitHub Actions as the source. The first workflow run passed: build (`npm run check`) and deploy.
- **Live:** https://sidm13.github.io/Portfolio-V2/
- **Decisions at deploy:**
  - Publish the redacted resume and CV PDFs.
  - Keep `CONTENT_REVIEW.md` and `docs/` local (git-ignored), not public.
- **Live verification:**
  - Every page, PDF, font and asset returns 200.
  - Unknown paths return the branded 404, and path-style project links redirect to their hash routes.
  - Private and review files are not reachable.
  - axe: 0 violations on 7 scans. All functional suites pass on production.
- **Lighthouse (live):**
  - Home: mobile 95–96, desktop 100.
  - FixLoop: mobile 95, desktop 100.
  - Accessibility, best practices and SEO: 100.
- **Version 1 unchanged:** https://sidm13.github.io/ still returns 200 with the original title, and `SidM13/SidM13.github.io` HEAD is still `0bce34b`.

## Version 3 created (2026-11-30)
- **Repository:** https://github.com/SidM13/Portfolio-V3 (public), started as a copy of Portfolio-V2 at `f59c697`.
- **Base path:** every `/Portfolio-V2/` path and URL was switched to `/Portfolio-V3/` (Vite base, canonical/OG/JSON-LD URLs, sitemap, robots, 404 redirect, deploy workflow).
- **Live:** https://sidm13.github.io/Portfolio-V3/
- **Earlier versions unchanged:** Portfolio-V2 (https://sidm13.github.io/Portfolio-V2/) and V1 (https://sidm13.github.io/) are untouched. Entries above this one describe V2's history.

## 2026-12-07 — Content update (V3)
- NorthCap logo replaced with the official vector file from ncuindia.edu (CR-17 resolved).
- Berkeley and SJSU continuing-education cards now use the Stanford layout (course list + year); course titles unchanged, from R/CV.
- Removed Project Pilot and Chargeman Energy (data, screenshots, manifest entries).
- FixLoop: removed the mobile-app prototype link and its Expo launch-page screenshot; added an optional `video` walkthrough box (`VideoWalkthrough`), rendered only when `video` is set in projects.ts.
- Nex3 project link → https://nex3.xyz/ (GitHub Pages, HTTP 200, checked 2026-12-07).
- Added article 8 "Our AI Agent Wrote Its Own Cold Emails" (2026-12-02, verified from the author's Medium RSS feed); counts updated 7 → 8; JSON-LD updated; check-seo accepts full Medium URLs.
- FixLoop video walkthrough live (YouTube _sJ1co7qfWs, youtube-nocookie embed, no autoplay, "Watch on YouTube" link) on homepage + detail page.
- QA (CDP, 1440/820/375): no horizontal overflow, no broken images, 16:9 player, all new links target=_blank.

## 2026-12-07 — Continuing Education redesign
- §04 rebuilt as one compact tabbed panel (institution tabs left with cardinal accent bar; logo, name, meta, "Selected Coursework" right).
- Content exactly as supplied by Siddharth: Stanford "2022–2026 · Online & on-campus" with per-course On campus / Online labels; Berkeley "2019 · Summer Program · Berkeley, USA"; SJSU "2020 · Winter Program · San Jose, USA". This resolves CR-06 (SJSU type) and CR-20 (Stanford format); CR-05, CR-07, CR-30 flags kept.
- New tokens --cardinal / --slate (light + dark). Deep links #cont-<id> select the tab. Keyboard: arrow keys / Home / End.
- "View course details" opens the public Academic CV PDF.

## 2026-12-07 — Larger education panel; self-hosted FixLoop video
- Continuing Education panel extends past the content width on xl/2xl screens (≈1250px at 1440, ≈1390px at 1920) with larger logo, type and spacing.
- FixLoop walkthrough now self-hosted: public/videos/fixloop-walkthrough.mp4 (Siddharth's FixLoop_Marketing_Video_v3_CalmMusic.mp4, H.264/AAC 1080p, 2:02, 23.2 MB, faststart, unaltered) with a WebP poster from its first frame. YouTube embed and "Watch on YouTube" link removed. Centered play button overlay (native controls stay usable); no autoplay.

## 2026-12-14 — Place photos and article covers (requested by Siddharth)
- Formal Education, Continuing Education (Stanford, Berkeley, SJSU) and Professional Experience cards now show a campus or workplace photo that fades into the card colour; logos stay in their white tiles (`<PhotoBackdrop>`, `src/data/photoManifest.ts`).
- Publications: each of the 9 articles shows its own cover image as the card background (`src/data/publicationCovers.ts`); the section now uses the dark tokens, so it no longer has white cards.
- Wikimedia Commons photos are credited in the footer. The ONGC (Delhi) and EXL (320 Park Ave) photos were supplied by Siddharth; their copyright holder is not recorded yet.
- `scripts/verify-assets.mjs` now also checks the photo and cover manifests.
- Sidereal Advisory: Siddharth confirmed it is his own project (2026-12-14), which resolves CR-38. `reviewOnly` removed, so it now shows in the public build. Text is limited to what the live site shows. Four screenshots added (home, about, services, capabilities). The contact page was not used because it shows an email address that is not approved for publication (§8).

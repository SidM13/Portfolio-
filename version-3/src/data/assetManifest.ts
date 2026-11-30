/**
 * ASSET MANIFEST — single source of truth for every organization logo,
 * certification badge and brand image used on the site.
 *
 * Rules (see CLAUDE.md):
 *  - Only authentic, official artwork. Never generate or redraw a logo.
 *  - If an authentic asset is unavailable, set verification: "missing"
 *    and leave `src` undefined. <OrganizationLogo> renders nothing rather
 *    than an incorrect logo.
 *  - Raster logos are served as lossless WebP derivatives (max 2× display size,
 *    aspect ratio preserved). The original PNG beside each file is the master.
 */
import type { AssetManifestEntry } from "@/types/content";

// Universities
import nyit from "@/assets/logos/universities/nyit.webp";
import northeasternEdu from "@/assets/logos/universities/northeastern.webp";
import northcap from "@/assets/logos/universities/northcap.webp";
import stanford from "@/assets/logos/universities/stanford.webp";
import berkeley from "@/assets/logos/universities/berkeley.svg";
import sjsu from "@/assets/logos/universities/sjsu.webp";
import trinity from "@/assets/logos/universities/trinity-college-london.webp";
import rockschool from "@/assets/logos/universities/rockschool-rsl.webp";
// Employers
import nex3 from "@/assets/logos/employers/nex3.webp";
import exl from "@/assets/logos/employers/exl.webp";
import northeasternEmp from "@/assets/logos/employers/northeastern.webp";
import ongc from "@/assets/logos/employers/ongc.webp";
import aitmc from "@/assets/logos/employers/aitmc.webp";
import toshiba from "@/assets/logos/employers/toshiba.webp";
// Credential issuers
import google from "@/assets/logos/issuers/google-g.webp";
import deeplearningMark from "@/assets/logos/issuers/deeplearning-ai-mark.webp";
// Certification badges
import safe6 from "@/assets/badges/certifications/safe-6-agilist.webp";
import csm from "@/assets/badges/certifications/csm.webp";
import cspo from "@/assets/badges/certifications/cspo.webp";

// Project screenshots (captured from live sites / showcase PDF)
import shotFixloopWeb from "@/assets/screenshots/projects/fixloop-website.webp";
import shotFixloopMobile from "@/assets/screenshots/projects/fixloop-mobile-prototype.webp";
import shotProjectPilot from "@/assets/screenshots/projects/projectpilot.webp";
import shotNex3 from "@/assets/screenshots/projects/nex3-website.webp";
// Project logos
import fixloopLogo from "@/assets/logos/projects/fixloop.webp";
import fixloopMark from "@/assets/logos/projects/fixloop-mark.webp";
import shotFlTitle from "@/assets/screenshots/projects/fixloop-stanford-showcase-title.webp";
import shotFlThree from "@/assets/screenshots/projects/fixloop-three-prototypes.webp";
import shotFlWebShow from "@/assets/screenshots/projects/fixloop-website-showcase.webp";
import shotFlDash from "@/assets/screenshots/projects/fixloop-analytics-dashboard.webp";
import shotFlApp from "@/assets/screenshots/projects/fixloop-mobile-app.webp";
import shotFlLaunch from "@/assets/screenshots/projects/fixloop-mobile-launch-page.webp";
import shotPPcc from "@/assets/screenshots/projects/projectpilot-command-center.webp";
import shotTechsoft from "@/assets/screenshots/projects/techsoft-problem-diagnosis.webp";
// Brand
import monogram from "@/assets/brand/sm-monogram.webp";

const V1 = "Version 1 repo SidM13/SidM13.github.io @ 0bce34b";

export const assetManifest: AssetManifestEntry[] = [
  // ── Universities ────────────────────────────────────────────────
  { id: "nyit", organization: "New York Institute of Technology", category: "university", src: nyit, source: `${V1} public/assets/universities/nyit.png`, localPath: "src/assets/logos/universities/nyit.webp", verification: "verified", aspect: "square" },
  { id: "northeastern", organization: "Northeastern University", category: "university", src: northeasternEdu, source: `${V1} public/assets/universities/northeastern.png`, localPath: "src/assets/logos/universities/northeastern.webp", verification: "verified", aspect: "square" },
  { id: "northcap", organization: "The NorthCap University", category: "university", src: northcap, source: `${V1} public/assets/universities/northcap.png`, localPath: "src/assets/logos/universities/northcap.webp", verification: "needs-review", aspect: "square", notes: "Authentic but very low resolution (192×192, visibly pixelated). Replace with an official high-resolution file before launch.", review: ["CR-17"] },
  { id: "stanford", organization: "Stanford University", category: "university", src: stanford, source: `${V1} public/assets/universities/stanford.png`, localPath: "src/assets/logos/universities/stanford.webp", verification: "verified", aspect: "square" },
  { id: "berkeley", organization: "University of California, Berkeley", category: "university", src: berkeley, source: `${V1} public/assets/universities/berkeley.svg`, localPath: "src/assets/logos/universities/berkeley.svg", verification: "verified", aspect: "square", notes: "Vector; Berkeley Blue #002676 tile." },
  { id: "sjsu", organization: "San Jose State University", category: "university", src: sjsu, source: `${V1} public/assets/universities/sjsu.png`, localPath: "src/assets/logos/universities/sjsu.webp", verification: "verified", aspect: "wide" },
  { id: "trinity", organization: "Trinity College London", category: "university", src: trinity, source: `${V1} public/assets/universities/trinity-college-london.png`, localPath: "src/assets/logos/universities/trinity-college-london.webp", verification: "verified", aspect: "wide" },
  { id: "rockschool", organization: "Rockschool (RSL Awards)", category: "university", src: rockschool, source: `${V1} public/assets/universities/rockschool-rsl.png`, localPath: "src/assets/logos/universities/rockschool-rsl.webp", verification: "verified", aspect: "square" },

  // ── Employers ───────────────────────────────────────────────────
  { id: "nex3", organization: "Nex3 Consulting Inc.", category: "employer", src: nex3, source: `${V1} public/assets/experience/nex3-v2.png (the version V1 displays)`, localPath: "src/assets/logos/employers/nex3.webp", verification: "needs-review", aspect: "wide", darkBackground: true, notes: "Two wordmarks exist in V1 (nex3-v2.png used; nex3.png unused, kept as nex3-alt-wordmark.png). Confirm the official mark with Nex3.", review: ["CR-18"] },
  { id: "exl", organization: "EXL Service", category: "employer", src: exl, source: `${V1} public/assets/experience/exl.png`, localPath: "src/assets/logos/employers/exl.webp", verification: "verified", aspect: "square" },
  { id: "northeastern-employer", organization: "Northeastern University", category: "employer", src: northeasternEmp, source: `${V1} public/assets/experience/northeastern.png (identical to university file)`, localPath: "src/assets/logos/employers/northeastern.webp", verification: "verified", aspect: "square" },
  { id: "ongc", organization: "Oil and Natural Gas Corporation (ONGC)", category: "employer", src: ongc, source: `${V1} public/assets/experience/ongc.png`, localPath: "src/assets/logos/employers/ongc.webp", verification: "verified", aspect: "square" },
  { id: "aitmc", organization: "All Indian Technical and Management Council (AITMC)", category: "employer", src: aitmc, source: `${V1} public/assets/experience/aitmc.png`, localPath: "src/assets/logos/employers/aitmc.webp", verification: "verified", aspect: "square", notes: "Logo text reads 'All India Technical and Management Council' — resume says 'All Indian'.", review: ["CR-19"] },
  { id: "toshiba", organization: "Toshiba Water Solutions Pvt Ltd", category: "employer", src: toshiba, source: `${V1} public/assets/experience/toshiba.png`, localPath: "src/assets/logos/employers/toshiba.webp", verification: "verified", aspect: "square", notes: "Parent Toshiba wordmark (no subsidiary-specific mark); heavy padding.", review: ["CR-24"] },

  // ── Credential issuers ──────────────────────────────────────────
  { id: "google", organization: "Google (Career Certificates)", category: "issuer", src: google, source: `${V1} public/assets/universities/google-g.png`, localPath: "src/assets/logos/issuers/google-g.webp", verification: "verified", aspect: "square" },
  { id: "deeplearning-ai", organization: "DeepLearning.AI", category: "issuer", src: deeplearningMark, source: `${V1} public/assets/universities/deeplearning-ai-mark.png`, localPath: "src/assets/logos/issuers/deeplearning-ai-mark.webp", verification: "verified", aspect: "square" },

  // ── Certification badges ────────────────────────────────────────
  { id: "badge-csm", organization: "Scrum Alliance — Certified ScrumMaster (CSM)", category: "certification-badge", src: csm, source: "Official Scrum Alliance badge library: https://www.scrumalliance.org/images/badgelibraryprovider/default-album/sa-csm-300.png (public CSM page, downloaded 2026-11-30)", localPath: "src/assets/badges/certifications/csm.webp", verification: "verified", aspect: "square", notes: "300×300 official artwork. Issue date / credential ID not displayed (CR-09)." },
  { id: "badge-cspo", organization: "Scrum Alliance — Certified Scrum Product Owner (CSPO)", category: "certification-badge", src: cspo, source: "Official Scrum Alliance badge library: https://www.scrumalliance.org/images/badgelibraryprovider/default-album/sa-cspo-300.png (public CSPO page, downloaded 2026-11-30)", localPath: "src/assets/badges/certifications/cspo.webp", verification: "verified", aspect: "square", notes: "300×300 official artwork. Issue date / credential ID not displayed (CR-09)." },
  { id: "badge-safe", organization: "Scaled Agile — Certified SAFe 6 Agilist", category: "certification-badge", src: safe6, source: "Local file ~/Documents/Downloads/certified-safe-6-agilist.png (official Scaled Agile badge artwork, 2001×2001)", localPath: "src/assets/badges/certifications/safe-6-agilist.webp", verification: "verified", aspect: "square", notes: "SAFe 6 confirmed by Siddharth (2026-11-30). Dates not displayed (CR-09)." },

  // ── Project screenshots ─────────────────────────────────────────
  { id: "shot-fixloop-web", organization: "FixLoop — website", category: "project", src: shotFixloopWeb, source: "Headless capture of https://sidm13.github.io/FixLoop/ (2026-11-30), WebP 1440×900", localPath: "src/assets/screenshots/projects/fixloop-website.webp", verification: "verified", aspect: "wide" },
  { id: "shot-fixloop-mobile", organization: "FixLoop — mobile app prototype", category: "project", src: shotFixloopMobile, source: "Rendered from ~/Desktop/FixLoop Stanford Showcase.pdf (Dec 2026), WebP 1440×817", localPath: "src/assets/screenshots/projects/fixloop-mobile-prototype.webp", verification: "verified", aspect: "wide", notes: "Contains sample data (labelled on slide)." },
  { id: "shot-projectpilot", organization: "Project Pilot — demo", category: "project", src: shotProjectPilot, source: "Headless capture of https://sidm13.github.io/Project-Pilot/ (2026-11-30)", localPath: "src/assets/screenshots/projects/projectpilot.webp", verification: "verified", aspect: "wide" },
  { id: "shot-nex3", organization: "Nex3 Consulting — migrated website", category: "project", src: shotNex3, source: "Headless capture of https://sidm13.github.io/Nex-3-consulting-/ (2026-11-30)", localPath: "src/assets/screenshots/projects/nex3-website.webp", verification: "verified", aspect: "wide" },
  { id: "shot-chargeman", organization: "Chargeman Energy — website", category: "project", source: "Not captured: the live homepage features a personal photograph of a third party (photo policy).", localPath: null, verification: "missing", review: ["CR-26"] },

  { id: "fixloop", organization: "FixLoop — logo lockup", category: "project", src: fixloopLogo, source: "Cropped (unaltered) from the live FixLoop site header at 2× (sidm13.github.io/FixLoop, Nov 30 2026)", localPath: "src/assets/logos/projects/fixloop.webp", verification: "verified", aspect: "wide" },
  { id: "fixloop-mark", organization: "FixLoop — mark", category: "project", src: fixloopMark, source: "Cropped from the same header capture", localPath: "src/assets/logos/projects/fixloop-mark.webp", verification: "verified", aspect: "square" },
  { id: "shot-fixloop-title", organization: "FixLoop — Stanford showcase title slide", category: "project", src: shotFlTitle, source: "Slide 1 image, ~/Desktop/FixLoop_Stanford_Final_Presentation_Nov30_2026.pptx", localPath: "src/assets/screenshots/projects/fixloop-stanford-showcase-title.webp", verification: "verified", aspect: "wide" },
  { id: "shot-fixloop-three", organization: "FixLoop — three prototypes slide", category: "project", src: shotFlThree, source: "Slide 4 image, ~/Desktop/FixLoop_Stanford_Final_Presentation_Nov30_2026.pptx", localPath: "src/assets/screenshots/projects/fixloop-three-prototypes.webp", verification: "verified", aspect: "wide" },
  { id: "shot-fixloop-webshow", organization: "FixLoop — website prototype slide", category: "project", src: shotFlWebShow, source: "Slide 5 image, ~/Desktop/FixLoop_Stanford_Final_Presentation_Nov30_2026.pptx", localPath: "src/assets/screenshots/projects/fixloop-website-showcase.webp", verification: "verified", aspect: "wide" },
  { id: "shot-fixloop-dashboard", organization: "FixLoop — analytics dashboard slide (simulated data)", category: "project", src: shotFlDash, source: "Slide 6 image, ~/Desktop/FixLoop_Stanford_Final_Presentation_Nov30_2026.pptx", localPath: "src/assets/screenshots/projects/fixloop-analytics-dashboard.webp", verification: "verified", aspect: "wide", notes: "Simulated data — labelled on slide and caption." },
  { id: "shot-fixloop-app", organization: "FixLoop — mobile app slide (sample data)", category: "project", src: shotFlApp, source: "Slide 7 image, ~/Desktop/FixLoop_Stanford_Final_Presentation_Nov30_2026.pptx", localPath: "src/assets/screenshots/projects/fixloop-mobile-app.webp", verification: "verified", aspect: "wide" },
  { id: "shot-fixloop-launch", organization: "FixLoop — mobile prototype Expo launch page", category: "project", src: shotFlLaunch, source: "Headless capture of pasted-assets--sidm13.replit.app (Nov 30 2026)", localPath: "src/assets/screenshots/projects/fixloop-mobile-launch-page.webp", verification: "verified", aspect: "wide" },
  { id: "shot-projectpilot-cc", organization: "Project Pilot — command center", category: "project", src: shotPPcc, source: "Headless capture of sidm13.github.io/Project-Pilot/command-center (Nov 30 2026)", localPath: "src/assets/screenshots/projects/projectpilot-command-center.webp", verification: "verified", aspect: "wide" },
  { id: "shot-techsoft", organization: "Techsoft — problem diagnosis slide (presented by Siddharth)", category: "project", src: shotTechsoft, source: "Slide 3 preview, Techsoft QANT 630 consulting-style deck (Codex work folder, Jun 2026)", localPath: "src/assets/screenshots/projects/techsoft-problem-diagnosis.webp", verification: "verified", aspect: "wide", notes: "Only slide 3 used — other slides carry teammates' names." },

  // ── Brand ───────────────────────────────────────────────────────
  { id: "sm-monogram", organization: "Siddharth Manchanda — SM monogram", category: "brand", src: monogram, source: `${V1} public/assets/sm-monogram.png`, localPath: "src/assets/brand/sm-monogram.webp", verification: "verified", aspect: "wide", darkBackground: true },

];

export const assetsById: Record<string, AssetManifestEntry> = Object.fromEntries(
  assetManifest.map((a) => [a.id, a]),
);

import type { ProjectItem } from "@/types/content";
import fixloopWeb from "@/assets/screenshots/projects/fixloop-website.webp";
import fixloopMobileShowcase from "@/assets/screenshots/projects/fixloop-mobile-prototype.webp";
import fixloopTitle from "@/assets/screenshots/projects/fixloop-stanford-showcase-title.webp";
import fixloopThree from "@/assets/screenshots/projects/fixloop-three-prototypes.webp";
import fixloopWebShowcase from "@/assets/screenshots/projects/fixloop-website-showcase.webp";
import fixloopDashboard from "@/assets/screenshots/projects/fixloop-analytics-dashboard.webp";
import fixloopMobileApp from "@/assets/screenshots/projects/fixloop-mobile-app.webp";
import techsoftSlide from "@/assets/screenshots/projects/techsoft-problem-diagnosis.webp";
import nex3Web from "@/assets/screenshots/projects/nex3-website.webp";
import siderealWeb from "@/assets/screenshots/projects/sidereal-website.webp";
import siderealAbout from "@/assets/screenshots/projects/sidereal-about.webp";
import siderealServices from "@/assets/screenshots/projects/sidereal-services.webp";
import siderealCapabilities from "@/assets/screenshots/projects/sidereal-capabilities.webp";
import fixloopVideoPoster from "@/assets/screenshots/projects/fixloop-video-poster.webp";
import { publicUrl } from "@/utils/publicUrl";

/**
 * Innovation & Projects — single source of truth for the project index and
 * every project detail page.
 *
 * Evidence (see CONTENT_REVIEW.md CR-35 … CR-40):
 * - FixLoop: MRKT 620 pitch deck (NYIT, Jun 2026); Stanford Continuing Studies
 *   "Building AI Products Through Rapid Prototyping" showcase deck presented by
 *   Siddharth (Nov 30 2026); live GitHub Pages site; repo commits (all SidM13).
 * - Techsoft: QANT 630 report (Siddharth authored §1–2), team deck slide 3
 *   (presented by Siddharth), case data workbook (figures recomputed below).
 * - Nex3: Resume/CV; migrated site on SidM13 GitHub Pages.
 * Prototype numbers (dashboard KPIs, projections) are sample/simulated data
 * and are never presented as results.
 *
 * Link availability checked 2026-11-30 (HTTP + headless Chrome render).
 */
const CHECKED = "2026-11-30";

export const projects: ProjectItem[] = [
  // ───────────────────────────── FLAGSHIP ─────────────────────────────
  {
    slug: "fixloop",
    name: "FixLoop",
    tagline: "Repair Before Recycle",
    type: "Academic project & AI prototype",
    categories: ["AI Innovation", "Sustainability", "Business Analytics", "Digital Transformation"],
    status: "Working prototypes (sample data) · Metro Vancouver pilot proposed, not launched",
    period: "Jun – Nov 2026",
    logoId: "fixloop",
    featured: true,
    flagship: true,
    summary:
      "FixLoop is a sustainability-focused digital platform concept that connects consumers with local repair providers and encourages repair before replacement. A photo of a broken item becomes a recommendation — repair, reuse, harvest parts, resell or recycle — with a transparent comparison against buying new. It began as an NYIT marketing-strategy project and was developed into three working AI prototypes for Stanford Continuing Studies.",
    problem:
      "Waste management starts after the decision to discard. Repairable items are thrown away because repair options are hard to find, repair prices are unknown until you visit a shop, and replacement is simply easier. The project deck cites 62 million tonnes of e-waste generated globally per year, with less than a quarter properly collected and recycled (Global E-waste Monitor 2024).",
    solution:
      "An AI-assisted pre-disposal decision engine: scan an item, compare repair against replacement with transparent pricing, and book a vetted local provider — supported by an operations dashboard for providers and city partners.",
    objectives: [
      "Make repair as fast and easy as buying new.",
      "Make repair options and prices visible before the decision to discard.",
      "Give providers pre-qualified leads and partners measurable waste-diversion data.",
      "Validate the concept through working prototypes before any pilot.",
    ],
    methodology: [
      "Problem analysis and industry landscape (right-to-repair, circular economy, AI diagnosis).",
      "Customer segmentation with two personas and a competitive-position comparison.",
      "Value waterfall design: repair → reuse → parts harvest → donate/resale → recycle.",
      "Rapid AI prototyping of a website, a mobile app and an analytics dashboard.",
      "Business model, phased rollout and risk register for a proposed Metro Vancouver pilot.",
    ],
    contribution: [
      "Business concept development and positioning.",
      "AI prototyping of all three prototypes — website, mobile app and analytics dashboard.",
      "Business strategy: segmentation, competitive position, business model and rollout plan.",
      "Analytics: the operations dashboard prototype (repair volume, provider performance, waste diversion — simulated data).",
      "Presented the Stanford prototype showcase (Nov 30, 2026); co-presented the NYIT MRKT 620 pitch with a classmate.",
    ],
    tools: ["Lovable", "Replit", "Expo", "Google Cloud Run", "GitHub Pages", "Generative AI tools"],
    outcomes: [
      "Three working prototypes built and demonstrated: a website, a mobile app and an analytics dashboard.",
      "A public GitHub Pages version of the website is live.",
      "Presented as an AI prototype showcase for Stanford Continuing Studies’ “Building AI Products Through Rapid Prototyping” (Nov 30, 2026).",
    ],
    screenshots: [
      { src: fixloopWeb, alt: "FixLoop website home page: “Repair Anything. Compare Prices. Reduce Waste.”", caption: "Website — GitHub Pages version (live)", source: "Captured from sidm13.github.io/FixLoop, Nov 30 2026" },
      { src: fixloopThree, alt: "Slide titled Three Working Prototypes describing the FixLoop website, analytics dashboard with simulated data, and mobile app", caption: "Three working prototypes", source: "Stanford showcase deck, Nov 30 2026" },
      { src: fixloopWebShowcase, alt: "Slide showing the consumer-facing FixLoop website prototype and its key features", caption: "Consumer-facing website prototype", source: "Stanford showcase deck" },
      { src: fixloopMobileApp, alt: "Slide showing three FixLoop mobile app screens: scan your item, repair options and booking confirmed", caption: "Mobile app prototype · sample data", source: "Stanford showcase deck" },
      { src: fixloopDashboard, alt: "Slide showing the FixLoop analytics dashboard prototype with simulated repair, provider and CO₂ metrics", caption: "Analytics dashboard prototype · simulated data", source: "Stanford showcase deck" },
      { src: fixloopMobileShowcase, alt: "FixLoop mobile app showcase slide: scan and diagnose, compare and choose, book and track", caption: "Mobile app flow · sample data", source: "FixLoop Stanford Showcase PDF, Dec 2026" },
      { src: fixloopTitle, alt: "Title slide: FixLoop, Repair Before Recycle — Stanford Continuing Studies, Building AI Products Through Rapid Prototyping, presented by Siddharth Manchanda", caption: "Stanford Continuing Studies showcase", source: "Stanford showcase deck, Nov 30 2026" },
    ],
    links: [
      { label: "Website (GitHub version)", href: "https://sidm13.github.io/FixLoop/", kind: "site", availability: "live" },
      { label: "Website (Lovable)", href: "https://fixloop-repair-first.lovable.app/", kind: "demo", availability: "unavailable", note: "Returned “Project not found” on Nov 30 2026." },
      { label: "Analytics dashboard", href: "https://prodash-analytics-702584781979.us-east1.run.app/", kind: "demo", availability: "unavailable", note: "Server returned HTTP 503 on repeated checks, Nov 30 2026." },
    ],
    video: {
      title: "FixLoop – Platform Video Walkthrough",
      description: "Explore FixLoop, an innovative repair-before-recycle platform designed to promote sustainability and the circular economy. This video demonstrates the platform's functionality, user experience, and approach to making product repair more accessible and convenient.",
      // Self-hosted (H.264/AAC, 1920×1080, 2:02, faststart) — supplied by Siddharth 2026-12-07.
      src: publicUrl("videos/fixloop-walkthrough.mp4"),
      poster: fixloopVideoPoster,
    },
    linksChecked: CHECKED,
    extra: {
      sustainability:
        "Keep repairable products out of the e-waste stream by intercepting the discard decision and making repair the default — measured through waste-diversion and CO₂-avoided metrics in the dashboard prototype.",
      customers: [
        { name: "Eco-conscious urban professional (persona “Maya”)", body: "Values sustainability but lacks time to research repair options; needs instant repairability scores and vetted technicians." },
        { name: "Value-conscious student renter (persona “Liam”)", body: "On a tight budget; needs a clear repair-vs-replace price comparison and the cheapest reliable option." },
        { name: "Repair providers", body: "Need affordable customer acquisition and pre-qualified job leads." },
        { name: "Cities & partners", body: "Need reliable waste-diversion data." },
      ],
      journey: [
        { step: "Scan & diagnose", body: "Photograph the item; AI identifies it and assesses repairability." },
        { step: "Compare & choose", body: "Side-by-side repair, reuse or recycle options against the cost of buying new." },
        { step: "Book & track", body: "One-tap booking with a local provider and repair-status tracking." },
        { step: "See the impact", body: "An impact score for the item kept out of the waste stream." },
      ],
      businessModel: [
        { name: "Repair commissions", body: "A commission on each facilitated repair." },
        { name: "Provider subscriptions", body: "Tiered monthly plans for repair providers." },
        { name: "Data partnerships", body: "Waste-diversion data for municipal, insurance and retail partners." },
        { name: "Resale & parts", body: "Commission on secondary-market resale and parts." },
      ],
      working: [
        { name: "Website prototype", items: ["Photo-to-quote flow", "Provider network view", "CO₂ impact tracking", "One-tap booking"] },
        { name: "Mobile app prototype", items: ["Camera scan & diagnose", "Browse local providers", "Repair status tracking", "Impact score view"] },
        { name: "Analytics dashboard (simulated data)", items: ["Repair volume & trends", "Provider performance", "Waste-diversion metrics", "Revenue & commission data"] },
      ],
      proposed: [
        "Production-grade AI assessment and real repair pricing (the prototypes use sample data).",
        "A recruited, vetted provider network.",
        "Partner channels for reuse, parts harvesting and resale.",
        "A phased Metro Vancouver pilot, followed by expansion — proposed, not launched.",
      ],
      coursework:
        "FixLoop was developed into three working prototypes for Stanford Continuing Studies’ “Building AI Products Through Rapid Prototyping” and presented by Siddharth as an AI prototype showcase on November 30, 2026. The concept originated in NYIT’s MRKT 620 Marketing Strategy & Branding (June 2026).",
    },
    review: ["CR-27", "CR-35"],
  },

  // ───────────────────────────── TECHSOFT ─────────────────────────────
  {
    slug: "techsoft",
    name: "Techsoft Supply Chain Optimization",
    tagline: "Strategic cost reduction for a lower-priced product",
    type: "Academic project",
    categories: ["Business Analytics"],
    status: "Completed · Summer 2026 coursework (group project)",
    period: "Summer 2026",
    logoId: "nyit",
    featured: true,
    summary:
      "A business-analytics case study for NYIT’s QANT 630 Operations & Supply Chain Management. A technology manufacturer’s new graphics card sells at half its predecessor’s price, so supply chain cost becomes a primary profitability driver. The team analysed supplier, demand, freight, warehouse and production data for a Singapore-to-North-America pilot and used Microsoft Excel Solver in its optimization analysis.",
    problem:
      "Per-card supply chain cost had not fallen with the selling price. Late order changes forced premium air-expedited freight, four suppliers added complexity, and a flat, very high service level drove excess inventory.",
    solution:
      "Shift from reactive logistics to planned fulfilment: segment customers by required service level, consolidate suppliers by segment, plan freight mode instead of defaulting to air-expedited, and introduce an order-freeze policy.",
    objectives: [
      "Reduce per-card supply chain cost without compromising quality or service commitments.",
      "Match service levels to what each customer segment actually requires.",
      "Reduce supplier complexity and reactive premium freight.",
    ],
    methodology: [
      "Problem identification and issue-tree diagnosis of cost drivers.",
      "Demand analysis of 12 weeks of first-quarter sales by customer category.",
      "Weighted supplier scoring using each segment’s stated factor weights.",
      "Optimization analysis in Microsoft Excel Solver across freight mode, supplier and service-level decisions.",
      "Implementation plan and risk assessment for a Singapore pilot.",
    ],
    contribution: [
      "Authored the company background and problem-identification sections of the report.",
      "Presented the problem-diagnosis section (issue tree of cost drivers).",
      "Applied Microsoft Excel Solver within the team’s optimization analysis.",
    ],
    tools: ["Microsoft Excel", "Excel Solver", "Microsoft PowerPoint"],
    outcomes: [
      "Plant utilization of about 31% showed production capacity was not a constraint.",
      "Under Category A’s stated weights, Flexit scored highest among the four suppliers.",
      "Air-expedited freight costs about three times sea freight per card, making freight mode the most controllable cost.",
    ],
    screenshots: [
      { src: techsoftSlide, alt: "Problem-diagnosis slide with an issue tree: late customer changes, premium freight default, excess inventory buffers and supplier complexity", caption: "Problem diagnosis — presented by Siddharth", source: "Team presentation, slide 3" },
    ],
    links: [],
    extra: {
      decisions: [
        "Supplier selection for each customer category (consolidating from four suppliers).",
        "Freight-mode mix for the Singapore → North America lane (air expedited, air cargo or sea).",
        "Service level and safety stock for each customer category.",
        "Order-freeze window ahead of production.",
      ],
      constraints: [
        "Service levels: 95% for Category A and 90% for Category B customers.",
        "Supplier fulfilment target of 98%.",
        "Production capacity: 50 cards per shift × 20 shifts = 1,000 cards per week.",
        "Warehouse: 15,000 m², with 35% dedicated to the product.",
        "Demand: 12 weeks of first-quarter sales by category.",
      ],
      verifiedFigures: [
        { value: "311", label: "Average weekly demand (cards), Q1 data" },
        { value: "1,000", label: "Weekly production capacity (cards)" },
        { value: "31%", label: "Implied plant utilization" },
        { value: "$6.50 vs $2.19", label: "Per-card freight: air expedited vs sea" },
      ],
    },
    confidentiality: "Teammates are not named. Techsoft and its suppliers are fictional companies from the course case.",
    review: ["CR-25", "CR-36"],
  },

  // ───────────────────────────── NEX3 ─────────────────────────────
  {
    slug: "nex3",
    name: "Nex3 Consulting — Digital Transformation",
    tagline: "Website migration & AI-enabled marketing",
    type: "Professional work",
    categories: ["Digital Transformation", "AI Innovation"],
    status: "Ongoing · internship since Jul 2026",
    period: "Jul 2026 – Present",
    logoId: "nex3",
    summary:
      "As AI Marketing and Sales Intern, Siddharth moved the company website off a paid AI platform onto GitHub-based infrastructure and supports AI-enabled marketing, lead generation and sales workflows.",
    problem:
      "The company website was hosted on a paid AI platform with ongoing costs, and marketing and sales follow-up relied on manual work.",
    solution:
      "Migrate the website to cost-effective GitHub-based hosting and apply LLMs and AI agents to marketing, sales outreach and CRM updates.",
    objectives: [
      "Reduce the ongoing cost of running the company website.",
      "Strengthen brand positioning and sales messaging.",
      "Support lead generation with AI-assisted workflows.",
    ],
    methodology: [
      "Website migration from the paid AI platform to GitHub storage and hosting.",
      "Market research and competitive analysis to identify sales opportunities.",
      "AI-assisted workflows for sales outreach, lead prioritization and CRM updates.",
    ],
    contribution: [
      "Migrated the company website from a paid AI platform to a GitHub-based solution.",
      "Developed marketing materials and sales messaging.",
      "Supported AI-enabled marketing, lead generation and customer engagement.",
      "Applied LLMs and AI agents to sales outreach and CRM-update workflows.",
    ],
    tools: ["GitHub", "GitHub Pages", "Gemini", "Claude", "AI agents"],
    outcomes: [
      "The migrated company website is live on GitHub Pages.",
    ],
    screenshots: [
      { src: nex3Web, alt: "Nex3 website hero: “Your Next 3 Decisions in the AI & Web3 Economy.”", caption: "Migrated company website", source: "Captured Nov 30 2026" },
    ],
    links: [
      { label: "View migrated website", href: "https://nex3.xyz/", kind: "site", availability: "live" },
    ],
    linksChecked: "2026-12-07",
    confidentiality: "No client names, internal data or proprietary documents are disclosed.",
    review: ["CR-04"],
  },

  // ───────────────────────────── SIDEREAL ─────────────────────────────
  // Ownership confirmed by Siddharth (2026-12-14, resolves CR-38). Content limited to what the live site shows.
  {
    slug: "sidereal",
    name: "Sidereal Advisory",
    tagline: "Founder website for a strategy advisory practice",
    type: "Website project",
    categories: ["Digital Transformation"],
    status: "Live",
    period: "2026",
    summary: "Sidereal Advisory is Siddharth’s own strategy advisory brand (“Strategy That Moves Business Forward”). He built its website with Lovable: Home, About, Services, Capabilities, Insights and Contact pages, in English, French and Hindi.",
    problem: "A new advisory practice needed a credible web presence that explains its three practice areas (Financial Consulting, Project & Operations, and Strategy & AI) and invites visitors to book a strategy call.",
    solution: "A multi-page website built with Lovable: a founder profile, practice-area pages, a capabilities and tech-stack page, thought-leadership articles and a contact page with a booking link, available in English, French and Hindi.",
    // Goals: as stated on the live site. Contribution: features visible on the live site (checked 2026-12-14).
    // Not reproduced: the site's client testimonials and figures, and its skill percentages (§4, §7c).
    objectives: [
      "Help organizations solve complex challenges with AI, strategy and execution.",
      "Close the gap between strategy and execution, so every engagement is benefit-driven and outcome-measured.",
      "Offer engagements from a 30-day diagnostic to a multi-quarter transformation, scoped as fixed-fee, sprint or retainer work.",
      "Work across North American, European and Asian business contexts from a base in Vancouver, BC.",
    ],
    methodology: [],
    contribution: [
      "Founded the Sidereal Advisory brand (confirmed by Siddharth, 2026-12-14) and built its website with Lovable.",
      "Built a multi-page site (Home, About, Services, Capabilities, Insights and Contact) with English, French and Hindi versions.",
      "Wrote a founder profile presenting his education across India, the USA and Canada.",
      "Structured three practice areas (Financial Consulting, Project & Operations, and Strategy & AI), each with its own list of services.",
      "Designed a value-added matrix that maps each client challenge to a solution, the value added and the expected outcome.",
      "Built a capabilities page listing the tech stack (Excel, Tableau, Power BI, Jira, SQL, Python, Confluence and an AI toolchain) and eight working principles.",
      "Added a contact page with an enquiry form, a LinkedIn link and a booking link for a 30-minute strategy call.",
    ],
    tools: ["Lovable"],
    outcomes: [],
    screenshots: [
      { src: siderealWeb, alt: "Sidereal Advisory website hero: “Strategy That Moves Business Forward.”", caption: "Sidereal Advisory homepage", source: "Captured Dec 14 2026 from https://sidereal.lovable.app/" },
      { src: siderealAbout, alt: "Sidereal Advisory About page: founder profile of Siddharth Manchanda with education trajectory.", caption: "About the founder", source: "Captured Dec 14 2026 from https://sidereal.lovable.app/about" },
      { src: siderealServices, alt: "Sidereal Advisory Services page: “Three disciplines. One operating system for growth.”", caption: "Practice areas", source: "Captured Dec 14 2026 from https://sidereal.lovable.app/services" },
      { src: siderealCapabilities, alt: "Sidereal Advisory Capabilities page: “A modern operator's toolkit.”", caption: "Capabilities and tech stack", source: "Captured Dec 14 2026 from https://sidereal.lovable.app/capabilities" },
    ],
    links: [{ label: "sidereal.lovable.app", href: "https://sidereal.lovable.app/", kind: "site", availability: "live" }],
    linksChecked: CHECKED,
  },

  // ───────────────────────────── PROFESSIONAL CASE STUDIES ─────────────────────────────
  {
    slug: "exl-premium-audit",
    name: "EXL — Premium Audit",
    tagline: "Accurate premium auditing at scale",
    type: "Professional case study",
    categories: ["Professional Case Studies", "Business Analytics"],
    status: "Completed · May 2023 – Oct 2025",
    period: "2023 – 2025",
    logoId: "exl",
    summary:
      "As a Premium Auditor at EXL Service, Siddharth completed 500+ premium audits for 5+ clients, validating that policyholders were charged correctly for their actual exposure during the policy term.",
    problem:
      "Insurance premiums must reflect a policyholder’s actual exposure during the policy term, which means reconciling financial records accurately and on deadline across many accounts.",
    solution:
      "A disciplined audit process: collect the right documentation, reconcile it against the policy, and report findings clearly to clients.",
    objectives: ["Ensure each customer is charged the correct premium.", "Complete audits accurately and on time.", "Maintain professional client relationships."],
    methodology: [
      "Reviewed payroll records, IRS Form 941 filings, profit & loss statements and audit worksheets.",
      "Coordinated with insureds, clients and agents to collect data on time.",
      "Prepared audit reports on proprietary platforms and in advanced Excel.",
    ],
    contribution: ["Conducted and reported the audits personally.", "Maintained accurate records and protected confidential information."],
    tools: ["Advanced Excel", "Proprietary audit platforms", "Microsoft Office"],
    outcomes: ["500+ premium audits completed for 5+ clients, with a strong record of accuracy and timeliness."],
    screenshots: [],
    links: [],
    confidentiality: "Client names and audit documentation are confidential and not shown.",
    review: ["CR-29"],
  },
  {
    slug: "ongc-operational-plan",
    name: "ONGC — Systematic Operational Plan",
    tagline: "Structuring project management functions",
    type: "Professional case study",
    categories: ["Professional Case Studies", "Project Management"],
    status: "Completed · Feb – Apr 2021",
    period: "2021",
    logoId: "ongc",
    summary:
      "As a Project Management Intern at Oil and Natural Gas Corporation, Siddharth helped develop a Systematic Operational Plan for the organization’s project management functions.",
    problem: "Project management functions needed a structured operational plan spanning the project life cycle.",
    solution: "A systematic plan covering planning, scheduling, execution, monitoring, control and completion.",
    objectives: ["Structure project management activities across the life cycle.", "Identify risks and schedule threats early."],
    methodology: [
      "Supported planning and scheduling across project phases.",
      "Identified scope constraints, risks and resource dependencies.",
      "Analyzed schedules for delays affecting critical-path activities.",
    ],
    contribution: ["Helped develop the Systematic Operational Plan.", "Contributed documentation and progress reporting across engineering, operations and management."],
    tools: ["Microsoft Project", "Microsoft Office"],
    outcomes: ["Contributed to the Systematic Operational Plan for ONGC project management functions."],
    screenshots: [],
    links: [],
    confidentiality: "Internal ONGC documents are not shown.",
  },
  {
    slug: "toshiba-water-treatment",
    name: "Toshiba Water Solutions — Water Treatment Project Planning",
    tagline: "Infrastructure project documentation & control",
    type: "Professional case study",
    categories: ["Professional Case Studies", "Project Management"],
    status: "Completed · May – Jun 2020",
    period: "2020",
    logoId: "toshiba",
    summary:
      "As a Project Management Intern, Siddharth created project management documentation, schedules and budget tracking for a water treatment plant project.",
    problem: "A water treatment plant project needed clear documentation, schedules and cost control for external clients.",
    solution: "Structured project documentation, a resource-loaded schedule and budget tracking with regular client reporting.",
    objectives: ["Document requirements and the management approach.", "Keep schedule and spending under control.", "Keep external clients informed."],
    methodology: [
      "Built project schedules covering resources, dependencies and vendor needs.",
      "Tracked spending against budget and flagged cost variances.",
      "Maintained decision logs and lessons learned.",
    ],
    contribution: ["Created the project management documentation.", "Delivered progress and status reports to external clients with a cross-functional team."],
    tools: ["Microsoft Project", "Microsoft Excel"],
    outcomes: ["Detailed project management documentation created for the water treatment plant project."],
    screenshots: [],
    links: [],
    confidentiality: "Client documents are not shown.",
  },
  {
    slug: "aitmc-social-media",
    name: "AITMC — Social Media Strategy",
    tagline: "Multi-platform campaigns",
    type: "Professional case study",
    categories: ["Professional Case Studies", "Business Analytics"],
    status: "Completed · May – Jul 2020",
    period: "2020",
    logoId: "aitmc",
    summary:
      "As a Social Media Marketing Intern, Siddharth executed three promotional strategies across Facebook, LinkedIn and Instagram and analysed their performance.",
    problem: "The council needed a consistent, measurable presence across three social platforms.",
    solution: "Channel-specific strategies supported by content calendars, competitor research and metric-based review.",
    objectives: ["Promote the council consistently across platforms.", "Measure campaign effectiveness."],
    methodology: [
      "Planned multi-platform content calendars.",
      "Researched competitor strategies for positioning gaps.",
      "Analyzed social media metrics and engagement data.",
    ],
    contribution: ["Executed the three strategies.", "Moderated comments and built follower relationships."],
    tools: ["Facebook", "LinkedIn", "Instagram", "Social media analytics"],
    outcomes: ["Three promotional strategies executed across Facebook, LinkedIn and Instagram, with effectiveness measured through engagement data."],
    screenshots: [],
    links: [],
    review: ["CR-19"],
  },
];

// Attach 480px thumbnails by naming convention: <name>.webp ↔ <name>-thumb.webp
const fullByName = import.meta.glob<string>("../assets/screenshots/projects/*.webp", { eager: true, import: "default" });
const nameBySrc = new Map(Object.entries(fullByName).filter(([k]) => !k.endsWith("-thumb.webp")).map(([k, v]) => [v, k]));
for (const p of projects) {
  for (const s of p.screenshots) {
    const name = nameBySrc.get(s.src);
    if (name) s.thumb = fullByName[name.replace(/\.webp$/, "-thumb.webp")];
  }
}

/** Projects visible in the current build (review-only items appear in review mode). */
export function visibleProjects(reviewMode: boolean): ProjectItem[] {
  return projects.filter((p) => reviewMode || !p.reviewOnly);
}

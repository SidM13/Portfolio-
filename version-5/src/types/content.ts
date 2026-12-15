/** Verification status for any asset or content item. */
export type VerificationStatus =
  | "verified" // authentic & confirmed against an approved source
  | "needs-review" // authentic source but a detail must still be confirmed
  | "missing"; // no authentic asset available — never substitute a fake

/** ID of an item in CONTENT_REVIEW.md (e.g. "CR-05"). */
export type ReviewRef = `CR-${string}`;

export type AssetCategory = "university" | "employer" | "issuer" | "certification-badge" | "project" | "brand";

export interface AssetManifestEntry {
  id: string;
  organization: string;
  category: AssetCategory;
  /** Resolved URL (Vite import) — undefined when status is "missing". */
  src?: string;
  source: string;
  localPath: string | null;
  verification: VerificationStatus;
  aspect?: "square" | "wide" | "tall";
  /** Artwork designed for a dark background (render on a dark tile). */
  darkBackground?: boolean;
  notes?: string;
  review?: ReviewRef[];
}

export interface EducationItem {
  id: string;
  orgId: string;
  institution: string;
  credential: string;
  period: string;
  location: string;
  status?: string; // e.g. "MBA Candidate"
  gpa?: string;
  note?: string;
  review?: ReviewRef[];
}

export interface ContinuingCourse {
  title: string;
  /** Delivery format, as confirmed by Siddharth (2026-12-07). Omitted when not stated. */
  delivery?: "On campus" | "Online";
  review?: ReviewRef[];
}

export interface ContinuingItem {
  id: string;
  orgId: string;
  institution: string;
  /** Plain-language type — always explicitly non-degree. */
  type: string;
  period: string;
  location?: string;
  courses: ContinuingCourse[];
  review?: ReviewRef[];
}

export interface ExperienceItem {
  id: string;
  orgId: string;
  company: string;
  role: string;
  period: string;
  location: string;
  country: "Canada" | "USA" | "India";
  /** Key outcomes stated in the resume (quantified where the source is). */
  achievements: string[];
  responsibilities: string[];
  skills: string[];
  review?: ReviewRef[];
}

export interface CertificationItem {
  id: string;
  name: string;
  short: string;
  issuer: string;
  badgeId?: string;
  issuerLogoId?: string;
  /** Only shown when verified. */
  issued?: string;
  /** Official page describing the certification (not a personal verification link). */
  aboutUrl?: string;
  /** Personal credential verification URL — only when supplied by Siddharth. */
  verifyUrl?: string;
  evidence?: string;
  kind: "agile" | "ai" | "music";
  verification: VerificationStatus;
  review?: ReviewRef[];
}

export interface PublicationItem {
  id: string;
  title: string;
  /** Sentence-case title as used in the APA reference list. */
  apaTitle: string;
  /** APA same-author-same-year suffix (2026a … 2026i). */
  apaSuffix: string;
  authors: string;
  date: string; // ISO yyyy-mm-dd
  venue: "Medium" | "Nex3 Studio";
  /** Format label shown on the card. Defaults to "Co-authored industry article". */
  format?: string;
  url: string;
  category: string;
  description: string;
  review?: ReviewRef[];
}

export interface ResearchInterest {
  title: string;
  body: string;
}

export interface Screenshot {
  src: string;
  /** 480px variant for cards/thumbnails (auto-attached from <name>-thumb.webp). */
  thumb?: string;
  alt: string;
  caption: string;
  /** Where the image comes from (shown as a credit line). */
  source?: string;
}

export const PROJECT_CATEGORIES = [
  "AI Innovation",
  "Business Analytics",
  "Project Management",
  "Digital Transformation",
  "Sustainability",
  "Professional Case Studies",
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectType =
  | "Academic project & AI prototype"
  | "Academic project"
  | "Personal prototype"
  | "Professional work"
  | "Website project"
  | "Professional case study";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "demo" | "site" | "repo";
  /** Result of the URL check recorded in `checked`. */
  availability: "live" | "limited" | "unavailable";
  note?: string;
}

/** Video walkthrough. `src` is a YouTube/Vimeo/Google Drive URL (embedded) or a direct video file (.mp4/.webm). Never autoplays. */
export interface ProjectVideo {
  title: string;
  description: string;
  src: string;
  /** Optional poster image for direct video files. */
  poster?: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  type: ProjectType;
  categories: ProjectCategory[];
  status: string;
  period: string;
  /** Asset-manifest id for the project/organization logo. */
  logoId?: string;
  featured?: boolean;
  flagship?: boolean;
  /** Hidden from the public build until ownership is confirmed. */
  reviewOnly?: boolean;
  summary: string;
  problem: string;
  solution: string;
  objectives: string[];
  methodology: string[];
  contribution: string[];
  tools: string[];
  /** Verified results or prototype outcomes — never invented metrics. */
  outcomes: string[];
  screenshots: Screenshot[];
  links: ProjectLink[];
  /** Optional video walkthrough (rendered only when set). */
  video?: ProjectVideo;
  /** Date the links were checked (ISO). */
  linksChecked?: string;
  /** Optional rich sections (FixLoop, Techsoft). */
  extra?: {
    sustainability?: string;
    customers?: { name: string; body: string }[];
    journey?: { step: string; body: string }[];
    businessModel?: { name: string; body: string }[];
    working?: { name: string; items: string[] }[];
    proposed?: string[];
    coursework?: string;
    decisions?: string[];
    constraints?: string[];
    verifiedFigures?: { value: string; label: string }[];
  };
  confidentiality?: string;
  review?: ReviewRef[];
}

export interface Skill {
  name: string;
  /** Where the skill is evidenced (resume, CV, V1, repo, or "self-reported"). */
  evidence: string;
}

export interface SkillGroup {
  title: string;
  icon: "briefcase" | "kanban" | "calculator" | "sparkles" | "megaphone" | "wrench";
  items: Skill[];
}

import type { ContinuingItem, EducationItem } from "@/types/content";

/** Formal degrees — as confirmed by Siddharth (2026-11-30, Phase 3 brief). */
export const education: EducationItem[] = [
  { id: "nyit-mba", orgId: "nyit", institution: "New York Institute of Technology", credential: "Master of Business Administration", status: "MBA Candidate", period: "Jan 2026 – Present", location: "Vancouver, Canada", gpa: "3.8 / 4.0", note: "Degree in progress — not yet conferred.", review: ["CR-01"] },
  { id: "neu-msp", orgId: "northeastern", institution: "Northeastern University", credential: "Master of Science in Project Management", period: "Sep 2021 – Apr 2023", location: "San Jose, USA", gpa: "3.8 / 4.0" },
  { id: "ncu-bba", orgId: "northcap", institution: "The NorthCap University", credential: "Bachelor of Business Administration", period: "Jul 2018 – Jun 2021", location: "Gurgaon, India", gpa: "3.0 / 4.0" },
];

/**
 * Continuing education & professional development — NON-DEGREE.
 * Course titles from the Phase 3 brief (matching Resume/CV); years from the Resume.
 * Month-level dates and completion status are unverified (CR-05/06/07/30).
 */
export const continuing: ContinuingItem[] = [
  { id: "stanford", orgId: "stanford", institution: "Stanford University", type: "Online courses · Continuing studies", period: "2022 – 2026", location: "Online", review: ["CR-05", "CR-20"],
    courses: [
      { title: "Digital Media & Social Networks", year: "2022" },
      { title: "Harnessing AI", year: "2025" },
      { title: "Building Better Business Models", year: "2025" },
      { title: "Go-to-Market Business Strategy", year: "2025" },
      { title: "Leading the Future of Finance", year: "2026" },
      { title: "Introduction to Python Programming", year: "2026" },
      { title: "Rapid AI Prototyping", year: "2026", review: ["CR-30"] },
    ] },
  { id: "berkeley", orgId: "berkeley", institution: "University of California, Berkeley", type: "Summer program", period: "2019", location: "Berkeley, USA", context: "Taken during undergraduate studies.", review: ["CR-07"],
    courses: [
      { title: "Marketing", year: "2019" },
      { title: "Leadership", year: "2019" },
      { title: "Project Management", year: "2019" },
    ] },
  { id: "sjsu", orgId: "sjsu", institution: "San Jose State University", type: "Non-degree program", period: "2020", location: "San Jose, USA", context: "Taken during undergraduate studies.", review: ["CR-06"],
    courses: [
      { title: "Operations & Supply Chain", year: "2020" },
    ] },
];

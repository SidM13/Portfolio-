import type { ContinuingItem, EducationItem } from "@/types/content";

/** Formal degrees — as confirmed by Siddharth (2026-11-30, Phase 3 brief). */
export const education: EducationItem[] = [
  { id: "nyit-mba", orgId: "nyit", institution: "New York Institute of Technology", credential: "Master of Business Administration", status: "MBA Candidate", period: "Jan 2026 – Present", location: "Vancouver, Canada", gpa: "3.8 / 4.0", note: "Degree in progress — not yet conferred.", review: ["CR-01"] },
  { id: "neu-msp", orgId: "northeastern", institution: "Northeastern University", credential: "Master of Science in Project Management", period: "Sep 2021 – Apr 2023", location: "San Jose, USA", gpa: "3.8 / 4.0" },
  { id: "ncu-bba", orgId: "northcap", institution: "The NorthCap University", credential: "Bachelor of Business Administration", period: "Jul 2018 – Jun 2021", location: "Gurgaon, India", gpa: "3.0 / 4.0" },
];

/**
 * Continuing education & professional development — NON-DEGREE.
 * Institution names, course titles, dates, program types and delivery labels
 * exactly as supplied by Siddharth (Education redesign brief, 2026-12-07).
 */
export const continuing: ContinuingItem[] = [
  { id: "stanford", orgId: "stanford", institution: "Stanford University", type: "Online & on-campus", period: "2022–2026", review: ["CR-05"],
    courses: [
      { title: "Digital Media & Social Networks", delivery: "On campus" },
      { title: "Harnessing AI", delivery: "On campus" },
      { title: "Building Better Business Models", delivery: "On campus" },
      { title: "Go-to-Market Business Strategy", delivery: "On campus" },
      { title: "Leading the Future of Finance", delivery: "Online" },
      { title: "Introduction to Python Programming", delivery: "Online" },
      { title: "Rapid AI Prototyping", delivery: "Online", review: ["CR-30"] },
    ] },
  { id: "berkeley", orgId: "berkeley", institution: "University of California, Berkeley", type: "Summer Program", period: "2019", location: "Berkeley, USA", review: ["CR-07"],
    courses: [{ title: "Marketing" }, { title: "Leadership" }, { title: "Project Management" }] },
  { id: "sjsu", orgId: "sjsu", institution: "San Jose State University", type: "Winter Program", period: "2020", location: "San Jose, USA",
    courses: [{ title: "Operations & Supply Chain" }] },
];

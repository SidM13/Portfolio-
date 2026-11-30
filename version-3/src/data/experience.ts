import type { ExperienceItem } from "@/types/content";

/**
 * Reverse-chronological career data.
 * Sources: Resume (R), CV, and Siddharth's Phase 3 brief (S). Items that come
 * only from S (not in R/CV) are listed in CONTENT_REVIEW.md → CR-29.
 * Achievements contain only facts stated in R/CV; no added metrics.
 */
export const experience: ExperienceItem[] = [
  {
    id: "nex3", orgId: "nex3", company: "Nex3 Consulting Inc.", role: "AI Marketing and Sales Intern",
    period: "Jul 2026 – Present", location: "Vancouver, Canada", country: "Canada", review: ["CR-04", "CR-29"],
    achievements: [
      "Migrated the company website from a paid AI platform to a cost-effective, GitHub-based solution.",
    ],
    responsibilities: [
      "Support AI-enabled marketing and sales initiatives.",
      "Conduct market research and competitive analysis to identify new sales opportunities.",
      "Develop sales messaging and marketing materials that strengthen brand positioning.",
      "Support lead generation and customer engagement.",
      "Execute marketing campaigns aligned with business objectives, with performance reporting.",
      "Apply LLMs and AI agents to sales outreach and CRM-update workflows.",
    ],
    skills: ["AI-enabled marketing", "Market research", "Competitive analysis", "Brand positioning", "Lead generation", "Workflow automation", "GitHub"],
  },
  {
    id: "exl", orgId: "exl", company: "EXL Service", role: "Premium Auditor",
    period: "May 2023 – Oct 2025", location: "San Jose, USA", country: "USA", review: ["CR-23", "CR-29"],
    achievements: [
      "Completed 500+ premium audits serving 5+ clients with a strong record of accuracy and timeliness.",
    ],
    responsibilities: [
      "Reviewed payroll records, IRS Form 941 filings, profit and loss statements and other financial documentation to confirm correct policy charges.",
      "Coordinated with insureds, clients and agents to collect audit data on time.",
      "Prepared audit reports using proprietary audit platforms and advanced Excel.",
      "Maintained accurate records and protected confidential information.",
      "Supported timely audit completion and professional, solution-oriented client relationships.",
    ],
    skills: ["Premium auditing", "Financial statement analysis", "Payroll documentation", "Advanced Excel", "Client coordination", "Confidentiality"],
  },
  {
    id: "neu-proctor", orgId: "northeastern-employer", company: "Northeastern University", role: "Student Proctor",
    period: "Jan 2022 – Apr 2023", location: "San Jose, USA", country: "USA",
    achievements: [
      "Supported 10+ professors conducting live remote classes.",
      "Upheld academic integrity standards across 40+ remote examination sessions with detailed documentation.",
    ],
    responsibilities: [
      "Monitored virtual presentations and examinations.",
      "Maintained student attendance, grades and assignment records.",
      "Coordinated with faculty and students.",
      "Resolved technical infrastructure issues during live classes.",
    ],
    skills: ["Academic operations", "Record keeping", "Technical support", "Academic integrity"],
  },
  {
    id: "ongc", orgId: "ongc", company: "Oil and Natural Gas Corporation (ONGC)", role: "Project Management Intern",
    period: "Feb 2021 – Apr 2021", location: "Delhi, India", country: "India",
    achievements: [
      "Helped develop a Systematic Operational Plan for ONGC project management functions.",
    ],
    responsibilities: [
      "Supported project planning and scheduling across the project life cycle.",
      "Identified scope constraints, risks and resource dependencies.",
      "Analyzed schedules to identify delays affecting critical-path activities.",
      "Contributed to project documentation and progress reporting across engineering, operations and management.",
    ],
    skills: ["Operational planning", "Scheduling", "Risk identification", "Critical-path analysis", "Documentation"],
  },
  {
    id: "aitmc", orgId: "aitmc", company: "All Indian Technical and Management Council (AITMC)", role: "Social Media Marketing Intern",
    period: "May 2020 – Jul 2020", location: "Gurgaon, India", country: "India", review: ["CR-19"],
    achievements: [
      "Executed three promotional strategies across Facebook, LinkedIn and Instagram.",
    ],
    responsibilities: [
      "Planned multi-platform social media content calendars.",
      "Analyzed campaign performance using social media metrics and engagement data.",
      "Researched competitor strategies to find positioning gaps.",
      "Built audience engagement through moderation and follower relationships.",
    ],
    skills: ["Social media marketing", "Content planning", "Campaign analytics", "Competitor research"],
  },
  {
    id: "toshiba", orgId: "toshiba", company: "Toshiba Water Solutions Pvt Ltd", role: "Project Management Intern",
    period: "May 2020 – Jun 2020", location: "Gurgaon, India", country: "India",
    achievements: [
      "Created detailed project management documentation for a water treatment plant.",
    ],
    responsibilities: [
      "Built project schedules covering resources, dependencies and vendor needs.",
      "Tracked spending against budget and flagged cost variances.",
      "Coordinated with vendors, cross-functional team members and stakeholders.",
      "Delivered progress and status reports to external clients.",
      "Maintained decision logs and lessons learned for future infrastructure projects.",
    ],
    skills: ["Infrastructure planning", "Scheduling", "Budget tracking", "Stakeholder coordination", "Reporting"],
  },
];

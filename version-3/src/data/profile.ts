/** Core profile — positioning confirmed by Siddharth on 2026-11-30 (resolves CR-03, CR-13). */
export const profile = {
  name: "Siddharth Manchanda",
  firstName: "Siddharth",
  lastName: "Manchanda",
  status: "MBA Candidate",
  headline: ["Project Management", "Business Strategy", "AI Innovation & Research"],
  statement: "Bridging Business, Technology and Research to Drive Meaningful Transformation.",
  summary:
    "A multidisciplinary business professional with graduate training in project management and business administration, and experience across Canada, the United States and India — spanning premium auditing, project delivery, marketing, and AI-enabled business innovation. Currently an MBA candidate at the New York Institute of Technology in Vancouver, co-authoring industry articles on practical and local AI, and prototyping AI products for the circular economy.",
  location: "Vancouver, British Columbia, Canada",
  email: "smanch06@nyit.edu",
  links: {
    linkedin: "https://www.linkedin.com/in/siddharthmspm/",
    github: "https://github.com/sidm13",
  },
  /**
   * Privacy-reviewed copies (phone number removed with true redaction, metadata
   * cleaned). Originals stay in private/ and are never published.
   */
  documents: {
    resume: { label: "Professional resume", file: "documents/Siddharth-Manchanda-Resume.pdf", download: "Siddharth-Manchanda-Resume.pdf" },
    cv: { label: "Academic CV", file: "documents/Siddharth-Manchanda-Academic-CV.pdf", download: "Siddharth-Manchanda-Academic-CV.pdf" },
  },
  /** Facts drawn verbatim from the resume / CV — no derived or inflated figures. */
  achievements: [
    { value: "500+", label: "Premium audits completed for 5+ clients at EXL Service" },
    { value: "7", label: "Co-authored articles on AI and business (2026)" },
    { value: "3.8", label: "GPA in both the MBA and M.S. Project Management programs" },
    { value: "3", label: "Countries of study and work — Canada, USA, India" },
  ],
} as const;

export const navigation = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

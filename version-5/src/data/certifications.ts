import type { CertificationItem } from "@/types/content";

/**
 * Issue dates, expiry dates, credential IDs and personal verification links are
 * intentionally omitted until supplied/verified (CR-09). `aboutUrl` points to the
 * issuer's public description of the certification — not a personal credential.
 */
export const certifications: CertificationItem[] = [
  { id: "csm", name: "Certified ScrumMaster", short: "CSM", issuer: "Scrum Alliance", badgeId: "badge-csm", aboutUrl: "https://www.scrumalliance.org/get-certified/scrum-master-track/certified-scrummaster", kind: "agile", verification: "verified", review: ["CR-09"] },
  { id: "cspo", name: "Certified Scrum Product Owner", short: "CSPO", issuer: "Scrum Alliance", badgeId: "badge-cspo", aboutUrl: "https://www.scrumalliance.org/get-certified/product-owner-track/certified-scrum-product-owner", kind: "agile", verification: "verified", review: ["CR-09"] },
  { id: "safe", name: "Certified SAFe 6 Agilist", short: "SAFe 6", issuer: "Scaled Agile, Inc.", badgeId: "badge-safe", aboutUrl: "https://scaledagile.com/certification/safe-agilist/", kind: "agile", verification: "verified", review: ["CR-09"] },
  { id: "google-ai", name: "Google AI Professional Certificate", short: "Google AI", issuer: "Google Career Certificates · Coursera", issuerLogoId: "google", issued: "Jul 2026", evidence: "documents/certificates/google-ai-professional-certificate.png", kind: "ai", verification: "verified" },
  { id: "ai-for-everyone", name: "AI for Everyone", short: "AI for Everyone", issuer: "DeepLearning.AI · Coursera", issuerLogoId: "deeplearning-ai", issued: "Nov 2025", evidence: "documents/certificates/ai-for-everyone-certificate.png", kind: "ai", verification: "verified" },
  { id: "rockschool", name: "Grade 8 Electric Guitar — Merit", short: "RSL Grade 8", issuer: "Rockschool (RSL Awards)", issuerLogoId: "rockschool", issued: "Nov 2017", evidence: "documents/certificates/rockschool-grade-8-certificate.pdf", kind: "music", verification: "verified" },
  { id: "trinity", name: "Grade 7 Rock & Pop Guitar", short: "Trinity Grade 7", issuer: "Trinity College London", issuerLogoId: "trinity", issued: "Jan 2017", evidence: "documents/certificates/trinity-grade-7-certificate.pdf", kind: "music", verification: "verified" },
];

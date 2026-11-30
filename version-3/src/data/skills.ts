import type { SkillGroup } from "@/types/content";

/**
 * Skill categories from the Phase 3 brief, each validated against evidence.
 * R = Resume, CV = Academic CV, V1 = Version 1 site/resume, S = Siddharth's brief.
 * No proficiency bars or percentages by design. Weakly evidenced items → CR-32.
 */
export const skillGroups: SkillGroup[] = [
  { title: "Business & Strategy", icon: "briefcase", items: [
    { name: "Business analysis", evidence: "V1 resume skills" },
    { name: "Strategic planning", evidence: "V1 skills" },
    { name: "Market research", evidence: "R — Nex3" },
    { name: "Competitive analysis", evidence: "R — Nex3, AITMC" },
    { name: "Client relationship management", evidence: "R — EXL; R skills (CRM & Client Management)" },
    { name: "Stakeholder management", evidence: "R skills (Stakeholder Engagement)" },
  ] },
  { title: "Project Management", icon: "kanban", items: [
    { name: "Agile", evidence: "R skills; CSM/CSPO/SAFe" },
    { name: "Scrum", evidence: "R skills; CSM, CSPO" },
    { name: "SAFe", evidence: "SAFe 6 Agilist" },
    { name: "Project scheduling", evidence: "R — ONGC, Toshiba" },
    { name: "Risk management", evidence: "R — ONGC; V1 resume skills" },
    { name: "Process optimization", evidence: "R skills" },
    { name: "Project governance", evidence: "V1 skills; ONGC operational plan" },
  ] },
  { title: "Financial Analysis & Audit", icon: "calculator", items: [
    { name: "Premium auditing", evidence: "R — EXL" },
    { name: "Financial statement analysis", evidence: "R — EXL (P&L statements)" },
    { name: "Payroll documentation", evidence: "R — EXL (Form 941); S" },
    { name: "Profit & loss analysis", evidence: "R — EXL" },
    { name: "Advanced Excel", evidence: "R — EXL" },
    { name: "Financial reporting", evidence: "R — EXL audit reports; S" },
  ] },
  { title: "Artificial Intelligence", icon: "sparkles", items: [
    { name: "Generative AI", evidence: "CV summary; Google AI certificate" },
    { name: "Large language models", evidence: "CV summary (Gemini, Claude)" },
    { name: "AI agents", evidence: "CV summary; Gallery AI repo; articles" },
    { name: "AI-enabled marketing", evidence: "R/CV — Nex3" },
    { name: "Workflow automation", evidence: "CV summary; V1 resume" },
    { name: "AI prototyping", evidence: "Stanford course; FixLoop; Project Pilot" },
  ] },
  { title: "Marketing & Sales", icon: "megaphone", items: [
    { name: "Digital marketing", evidence: "R skills" },
    { name: "Content strategy", evidence: "R skills" },
    { name: "Lead generation", evidence: "R — Nex3" },
    { name: "Campaign analytics", evidence: "R — AITMC; R skills" },
    { name: "CRM management", evidence: "R skills; CV summary" },
    { name: "Google Analytics", evidence: "R skills" },
  ] },
  { title: "Tools & Technology", icon: "wrench", items: [
    { name: "Microsoft Excel", evidence: "R" },
    { name: "Microsoft PowerPoint", evidence: "R (Microsoft Office); project decks" },
    { name: "Microsoft Project", evidence: "R" },
    { name: "Jira", evidence: "R" },
    { name: "Smartsheet", evidence: "R" },
    { name: "Trello", evidence: "R" },
    { name: "Python", evidence: "R; Stanford course" },
    { name: "GitHub", evidence: "R — Nex3 migration; github.com/sidm13" },
    { name: "ChatGPT", evidence: "V1 tools" },
    { name: "Claude", evidence: "CV; V1 resume" },
    { name: "Gemini", evidence: "CV; V1 resume" },
    { name: "Lovable", evidence: "V1 tools; FixLoop pitch deck" },
    { name: "Replit", evidence: "self-reported (S)" },
  ] },
];

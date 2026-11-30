import type { ResearchInterest } from "@/types/content";

/**
 * Proposed research interests (Phase 3 brief). The statement is grounded in
 * Siddharth's own research statement (local/cloud/hybrid AI, consumer trust,
 * brand consistency, global marketing performance) and his co-authored articles.
 * Siddharth is NOT presented as a PhD student or an established researcher.
 */
export const researchStatement = [
  "My proposed research interests sit where artificial intelligence meets marketing strategy. I am interested in how generative AI, chatbots and AI agents change the way firms reach customers, how consumers decide when the conversation on the other side is an AI system, and what these shifts mean for organizational performance.",
  "This direction grows out of applied work: AI-enabled marketing and sales at Nex3 Consulting, and seven co-authored industry articles on AI deployment costs, chatbot implementation and multi-agent workflows. One question I would like to explore is whether running AI locally, in the cloud, or in a hybrid arrangement affects consumer trust, brand consistency and marketing performance across markets such as Canada and the United States.",
];

export const researchInterests: ResearchInterest[] = [
  { title: "Artificial intelligence in marketing", body: "How AI tools reshape segmentation, messaging, personalization and lead generation." },
  { title: "Global marketing strategy", body: "Keeping brand communication consistent across markets with different expectations and regulations." },
  { title: "AI-enabled consumer behavior", body: "Trust, privacy concerns and willingness to engage when customers interact with AI systems." },
  { title: "Generative AI in business decision-making", body: "Where generative AI supports — or distorts — managerial judgment." },
  { title: "AI agents & organizational productivity", body: "Whether chatbots and AI agents narrow the capability gap between small and large firms." },
  { title: "Digital transformation", body: "How organizations move from pilots to durable, cost-aware AI adoption." },
  { title: "Technology adoption", body: "Factors that shape when firms and consumers adopt — or reject — new AI technologies." },
  { title: "Comparative marketing: Canada & the United States", body: "Differences in AI-mediated marketing practice and consumer response across the two markets." },
];

export const proposedQuestion =
  "Local, cloud, or hybrid AI: how might deployment choices affect consumer trust, brand consistency and global marketing performance?";

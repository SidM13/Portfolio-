import type { PublicationItem } from "@/types/content";

/**
 * Co-authored industry articles / thought leadership on Medium and NEX3 Studio (NOT peer-reviewed).
 * Titles & dates: Phase 3 brief (S), matching the Academic CV. Sentence-case titles
 * and 2026a–h suffixes: Medium_Articles_APA7_References.pdf.
 * Descriptions: derived only from each title and the scope stated in Siddharth's
 * research statement ("AI deployment costs, chatbot implementation strategies, and
 * setup of multi-agent workflows"). Replace with article subtitles once verified (CR-11).
 */
const AUTHORS = "Purmehdi, M., & Manchanda, S.";

export const publications: PublicationItem[] = [
  // p9: interactive article on NEX3 Studio; title and date verified on the live page (2026-12-12); description and contribution supplied by Siddharth (2026-12-12).
  { id: "p9", apaSuffix: "i", title: "Synthetic Colleagues: What Changes When AI Is a Collaborator", apaTitle: "Synthetic colleagues: What changes when AI is a collaborator", authors: AUTHORS, date: "2026-12-06", venue: "Nex3 Studio", format: "Interactive article", url: "https://nex3.xyz/blog/synthetic-colleagues", category: "AI adoption & strategy",
    description: "An interactive guide to AI adoption for small businesses, created with Mostafa Purmehdi, CEO of Nex3. I built the calculator that lets readers estimate how many hours they could save each month based on how long a task takes, how often they do it, and how much time they expect AI to save." },
  // p8: date verified from the author's Medium RSS feed (pubDate Wed, 02 Dec 2026 20:02 GMT); byline "Mostafa Purmehdi and Siddharth Manchanda, Nex3 Inc."; description supplied by Siddharth (2026-12-07).
  { id: "p8", apaSuffix: "h", title: "Our AI Agent Wrote Its Own Cold Emails", apaTitle: "Our AI agent wrote its own cold emails", authors: AUTHORS, date: "2026-12-02", venue: "Medium", url: "https://medium.com/@Purmehdi/our-ai-agent-wrote-its-own-cold-emails-d03f88e09cd8", category: "AI agents & workflows",
    description: "An exploration of how AI agents can automate and personalize cold email outreach, highlighting practical applications of artificial intelligence in sales and marketing automation." },
  { id: "p7", apaSuffix: "g", title: "One Person Organization Template Owner and AI", apaTitle: "One person organization template owner and AI", authors: AUTHORS, date: "2026-11-08", venue: "Medium", url: "https://medium.com/p/803d39f6885a", category: "AI agents & workflows",
    description: "On how AI can support a one-person organization run by its template owner." },
  { id: "p6", apaSuffix: "f", title: "What Is Local AI Actually Good At?", apaTitle: "What is local AI actually good at?", authors: AUTHORS, date: "2026-11-07", venue: "Medium", url: "https://medium.com/p/c0d5bc4d29f3", category: "AI deployment & cost",
    description: "Considers the practical uses where locally run AI is a good fit." },
  { id: "p5", apaSuffix: "e", title: "Run Your Gallery Like a Team of Seven Agents, With a Payroll of One", apaTitle: "Run your gallery like a team of seven agents, with a payroll of one", authors: AUTHORS, date: "2026-10-07", venue: "Medium", url: "https://medium.com/p/165859d82b91", category: "AI agents & workflows",
    description: "Describes a multi-agent workflow approach to running a gallery business with one person." },
  { id: "p4", apaSuffix: "d", title: "How to Create Your Chatbot AI on Your Website", apaTitle: "How to create your chatbot AI on your website", authors: AUTHORS, date: "2026-10-06", venue: "Medium", url: "https://medium.com/p/c6470664183b", category: "Chatbots & customer engagement",
    description: "A practical guide to implementing an AI chatbot on a business website.", review: ["CR-31"] },
  { id: "p3", apaSuffix: "c", title: "Your AI Chat History Is Not a Knowledge Base", apaTitle: "Your AI chat history is not a knowledge base", authors: AUTHORS, date: "2026-09-29", venue: "Medium", url: "https://medium.com/p/9dec797f31d9", category: "Knowledge management",
    description: "Argues that AI chat history should not be treated as an organizational knowledge base." },
  { id: "p2", apaSuffix: "b", title: "We Vibe-Coded a Website for Free, Then Found Out It Would Cost Us Forever!", apaTitle: "We vibe-coded a website for free, then found out it would cost us forever!", authors: AUTHORS, date: "2026-07-27", venue: "Medium", url: "https://medium.com/p/61ec170d170e", category: "AI deployment & cost",
    description: "On the hidden, ongoing costs of a website built for free on an AI platform." },
  { id: "p1", apaSuffix: "a", title: "Stop Burning Cash on AI: Why Your Company Should Go Local", apaTitle: "Stop burning cash on AI: Why your company should go local", authors: AUTHORS, date: "2026-07-16", venue: "Medium", url: "https://medium.com/p/ca6a9d4a1099", category: "AI deployment & cost",
    description: "Makes the business case for local AI as an alternative to ongoing AI spending." },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** APA 7 reference (plain text) — matches the format of the supplied APA reference list. */
export function apaCitation(p: PublicationItem): string {
  const [y, m, d] = p.date.split("-").map(Number);
  return `${p.authors} (${y}${p.apaSuffix}, ${MONTHS[m - 1]} ${d}). ${p.apaTitle}. ${p.venue}. ${p.url}`;
}

export const publicationCategories = Array.from(new Set(publications.map((p) => p.category))).sort();

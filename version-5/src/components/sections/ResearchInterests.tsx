import { Lightbulb } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { proposedQuestion, researchInterests, researchStatement } from "@/data/research";

const darkBand =
  "bg-navy text-[#f3efe6] [--ink:#f3efe6] [--ink-soft:#d3d6de] [--muted:#a9b1c0] [--line:rgb(243_239_230/0.12)] [--line-strong:rgb(243_239_230/0.24)] [--gold-ink:#dcbb78] [--teal:#3ccfc4] [--card:#111b2f] [--paper-2:#0f182b]";

export function ResearchInterests() {
  return (
    <SectionShell id="research" labelledBy="research-title" className={darkBand}>
      <SectionHeader index="06" eyebrow="Academic Research Interests" id="research-title" title={<>Where AI meets <em className="text-gold-ink">marketing and decision-making.</em></>} />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Research interests statement</p>
          <div className="mt-4 space-y-5 text-lg leading-relaxed text-ink-soft">
            {researchStatement.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <figure className="mt-8 border-l-2 border-gold pl-6">
            <figcaption className="eyebrow flex items-center gap-2"><Lightbulb className="h-4 w-4" aria-hidden />A proposed question</figcaption>
            <blockquote className="mt-3 font-display text-2xl leading-snug text-ink">“{proposedQuestion}”</blockquote>
          </figure>
        </Reveal>

        <div className="lg:col-span-5">
          <p className="eyebrow">Proposed research interests</p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {researchInterests.map((r, i) => (
              <Reveal as="li" key={r.title} delay={Math.min(i * 0.03, 0.15)} className="grid grid-cols-[2.5rem_1fr] gap-2 py-4">
                <span className="font-mono text-xs text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-medium text-ink">{r.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{r.body}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}

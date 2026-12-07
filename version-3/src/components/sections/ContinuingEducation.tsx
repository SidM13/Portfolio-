import { BookOpen } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag } from "@/components/ReviewFlag";
import { continuing } from "@/data/education";

export function ContinuingEducation() {
  return (
    <SectionShell id="continuing" labelledBy="continuing-title" className="pt-0 sm:pt-0">
      <SectionHeader index="04" eyebrow="Non-degree study" id="continuing-title" title={<>Continuing Education &amp; <em className="text-gold-ink">Professional Development</em></>}>
        Courses, summer programs and continuing studies taken alongside degree programs. None of these is a degree.
      </SectionHeader>

      <div className="mt-14 space-y-6">
        {continuing.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.08}>
            <article id={`cont-${e.id}`} className="card scroll-mt-24 grid grid-cols-1 overflow-hidden lg:grid-cols-12">
              <div className="flex flex-col items-start gap-5 border-b border-line bg-paper-2/60 p-7 lg:col-span-4 lg:border-b-0 lg:border-r sm:p-9">
                <OrganizationLogo id={e.orgId} size="xl" decorative />
                <div>
                  <span className="chip"><BookOpen className="mr-1.5 h-3.5 w-3.5" aria-hidden />{e.type}</span>
                  <h3 className="mt-4 font-display text-3xl text-ink">{e.institution}</h3>
                  <p className="mt-1 font-mono text-xs text-muted">{e.period} · {e.location}</p>
                  {e.context && <p className="mt-3 text-sm text-muted">{e.context}</p>}
                  <ReviewFlag refs={e.review} className="mt-3" />
                </div>
              </div>
              <ol className="divide-y divide-line lg:col-span-8" aria-label={`Courses at ${e.institution}`}>
                {e.courses.map((c) => (
                  <li key={c.title} className="flex items-baseline justify-between gap-4 px-7 py-4 sm:px-9">
                    <span className="font-display text-xl text-ink">{c.title} <ReviewFlag refs={c.review} /></span>
                    {c.year && <span className="shrink-0 font-mono text-xs text-muted">{c.year}</span>}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

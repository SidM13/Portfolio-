import { BookOpen } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag } from "@/components/ReviewFlag";
import { continuing } from "@/data/education";

export function ContinuingEducation() {
  const [stanford, ...others] = continuing;
  return (
    <SectionShell id="continuing" labelledBy="continuing-title" className="pt-0 sm:pt-0">
      <SectionHeader index="04" eyebrow="Non-degree study" id="continuing-title" title={<>Continuing Education &amp; <em className="text-gold-ink">Professional Development</em></>}>
        Courses, summer programs and continuing studies taken alongside degree programs. None of these is a degree.
      </SectionHeader>

      <Reveal className="mt-14">
        <article id={`cont-${stanford.id}`} className="card scroll-mt-24 grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 border-b border-line bg-paper-2/60 p-7 lg:col-span-4 lg:border-b-0 lg:border-r sm:p-9">
            <OrganizationLogo id={stanford.orgId} size="xl" decorative className="h-24 w-24" />
            <div>
              <span className="chip"><BookOpen className="mr-1.5 h-3.5 w-3.5" aria-hidden />{stanford.type}</span>
              <h3 className="mt-4 font-display text-3xl text-ink">{stanford.institution}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{stanford.period} · {stanford.location}</p>
              <ReviewFlag refs={stanford.review} className="mt-3" />
            </div>
          </div>
          <ol className="divide-y divide-line lg:col-span-8">
            {stanford.courses.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 px-7 py-4 sm:px-9">
                <span className="font-display text-xl text-ink">{c.title} <ReviewFlag refs={c.review} /></span>
                {c.year && <span className="shrink-0 font-mono text-xs text-muted">{c.year}</span>}
              </li>
            ))}
          </ol>
        </article>
      </Reveal>

      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {others.map((e, i) => (
          <Reveal as="li" key={e.id} id={`cont-${e.id}`} delay={i * 0.08} className="card scroll-mt-24 flex gap-5 p-7">
            <OrganizationLogo id={e.orgId} size="lg" decorative />
            <div className="min-w-0">
              <span className="chip"><BookOpen className="mr-1.5 h-3.5 w-3.5" aria-hidden />{e.type}</span>
              <h3 className="mt-3 font-display text-2xl leading-tight text-ink">{e.institution}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{e.period} · {e.location}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Courses">
                {e.courses.map((c) => <li key={c.title} className="rounded-md bg-gold/10 px-2.5 py-1 text-sm text-ink">{c.title}</li>)}
              </ul>
              {e.context && <p className="mt-3 text-sm text-muted">{e.context}</p>}
              <ReviewFlag refs={e.review} className="mt-3" />
            </div>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}

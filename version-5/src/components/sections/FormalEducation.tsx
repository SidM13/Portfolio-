import { GraduationCap } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag } from "@/components/ReviewFlag";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";
import { education } from "@/data/education";

export function FormalEducation() {
  return (
    <SectionShell id="education" labelledBy="education-title">
      <SectionHeader index="03" eyebrow="Formal Education" id="education-title" title={<>Three degrees, <em className="text-gold-ink">three countries.</em></>}>
        Business administration in India, project management in Silicon Valley, and an MBA in progress in Vancouver.
      </SectionHeader>

      <ol className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {education.map((e, i) => (
          <Reveal as="li" key={e.id} id={`edu-${e.id}`} delay={i * 0.08} className="card group relative scroll-mt-24 flex h-full flex-col overflow-hidden">
            <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-gold via-gold/40 to-transparent" />
            <div className="relative flex h-56 items-end px-7 pb-2">
              <PhotoBackdrop orgId={e.orgId} />
              <OrganizationLogo id={e.orgId} size="xl" decorative className="relative h-24 w-24 shadow-[0_10px_28px_-10px_rgb(14_23_41/0.55)]" />
            </div>
            <div className="flex flex-1 flex-col px-7 pb-7 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted"><GraduationCap className="h-4 w-4" aria-hidden />Degree</span>
                {e.status && <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-ink">{e.status}</span>}
                <ReviewFlag refs={e.review} />
              </div>
              <h3 className="mt-4 font-display text-[1.7rem] leading-tight text-ink">{e.credential}</h3>
              <p className="mt-1 text-ink-soft">{e.institution}</p>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                <div><dt className="eyebrow">Dates</dt><dd className="mt-1 text-ink">{e.period}</dd></div>
                <div><dt className="eyebrow">GPA</dt><dd className="mt-1 text-ink">{e.gpa}</dd></div>
                <div className="col-span-2"><dt className="eyebrow">Location</dt><dd className="mt-1 text-ink">{e.location}</dd></div>
              </dl>
              {e.note && <p className="mt-4 text-xs text-muted">{e.note}</p>}
            </div>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  );
}

import { useId, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Award, ChevronDown, ListChecks, MapPin } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag } from "@/components/ReviewFlag";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";
import { experience } from "@/data/experience";
import type { ExperienceItem } from "@/types/content";
import { cn } from "@/utils/cn";

const regions = ["All", "Canada", "USA", "India"] as const;
type Region = (typeof regions)[number];

const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? "";

function TimelineCard({ x, open, onToggle }: { x: ExperienceItem; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  return (
    <article className={cn("card group overflow-hidden transition-shadow", open && "shadow-[0_24px_48px_-28px_rgb(14_23_41/0.35)]")}>
      <div className="relative h-36 sm:h-48">
        <PhotoBackdrop orgId={x.orgId} />
      </div>
      <div className="relative -mt-14 flex gap-4 px-5 pb-5 sm:-mt-16 sm:gap-6 sm:px-7 sm:pb-7">
        <OrganizationLogo id={x.orgId} size="lg" decorative className={cn("shadow-[0_10px_28px_-10px_rgb(14_23_41/0.55)]", x.orgId === "nex3" ? "h-16 w-28 sm:h-20 sm:w-36" : "h-16 w-16 sm:h-20 sm:w-20")} />
        <div className="min-w-0 flex-1 pt-8 sm:pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-[1.45rem] leading-tight text-ink sm:text-[1.75rem]">{x.role}</h3>
            <p className="font-mono text-xs text-muted">{x.period}</p>
          </div>
          <p className="mt-1 font-medium text-ink-soft">{x.company}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" aria-hidden />{x.location}</p>
          <ReviewFlag refs={x.review} className="ml-2" />
        </div>
      </div>

      {/* Key achievement always visible */}
      <div className="mx-5 flex gap-3 rounded-xl bg-gold/10 p-4 sm:mx-7">
        <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden />
        <p className="text-[0.95rem] leading-relaxed text-ink">{x.achievements[0]}</p>
      </div>

      <div className="px-5 pb-5 pt-4 sm:px-7 sm:pb-7">
        <ul className="flex flex-wrap gap-2" aria-label={`Skills used at ${x.company}`}>
          {x.skills.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-gold"
        >
          {open ? "Hide details" : "View responsibilities"}
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-6 md:grid-cols-5">
                <div className="md:col-span-3">
                  <h4 className="eyebrow flex items-center gap-2"><ListChecks className="h-4 w-4" aria-hidden />Responsibilities</h4>
                  <ul className="mt-3 space-y-2.5">
                    {x.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft"><span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-gold" />{r}</li>
                    ))}
                  </ul>
                </div>
                {x.achievements.length > 1 && (
                <div className="md:col-span-2">
                  <h4 className="eyebrow flex items-center gap-2"><Award className="h-4 w-4" aria-hidden />More achievements</h4>
                  <ul className="mt-3 space-y-2.5">
                    {x.achievements.slice(1).map((a) => (
                      <li key={a} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft"><span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-gold" />{a}</li>
                    ))}
                  </ul>
                </div>
                )}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

/** Interactive reverse-chronological career timeline. */
export function ExperienceTimeline() {
  const [region, setRegion] = useState<Region>("All");
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(["nex3"]));
  const items = useMemo(() => (region === "All" ? experience : experience.filter((x) => x.country === region)), [region]);
  const allOpen = items.every((x) => openIds.has(x.id));

  const toggle = (id: string) => setOpenIds((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const setAll = (open: boolean) => setOpenIds(open ? new Set(items.map((x) => x.id)) : new Set());

  let lastYear = "";
  return (
    <SectionShell id="experience" labelledBy="experience-title" className="bg-paper-2/50">
      <SectionHeader index="02" eyebrow="Professional Experience" id="experience-title" title={<>A career across <em className="text-gold-ink">three countries.</em></>}>
        Six roles in reverse chronological order — AI consulting, insurance audit, higher education, energy, marketing and water infrastructure.
      </SectionHeader>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter roles by country" className="flex flex-wrap gap-2">
          {regions.map((r) => {
            const count = r === "All" ? experience.length : experience.filter((x) => x.country === r).length;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={region === r}
                onClick={() => setRegion(r)}
                className={cn("rounded-full border px-4 py-2 text-sm transition-colors", region === r ? "border-ink bg-ink text-paper" : "border-line-strong text-ink-soft hover:border-gold")}
              >
                {r === "All" ? "All roles" : r} <span className="opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setAll(!allOpen)} className="link-underline text-sm font-medium text-teal">
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{items.length} roles shown</p>

      <ol className="relative mt-10 space-y-6 sm:pl-28">
        <span aria-hidden className="absolute bottom-0 left-[5rem] top-0 hidden w-px bg-gradient-to-b from-gold via-line-strong to-transparent sm:block" />
        {items.map((x) => {
          const y = startYear(x.period);
          const showYear = y !== lastYear;
          lastYear = y;
          return (
            <m.li key={x.id} id={`role-${x.id}`} layout="position" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.5 }} className="relative scroll-mt-24">
              {showYear && (
                <span className="absolute -left-28 top-7 hidden w-16 text-right font-display text-2xl text-gold-ink sm:block" aria-hidden>{y}</span>
              )}
              <span aria-hidden className="absolute -left-[2.375rem] top-9 hidden h-3 w-3 rounded-full border-2 border-gold bg-paper sm:block" />
              <TimelineCard x={x} open={openIds.has(x.id)} onToggle={() => toggle(x.id)} />
            </m.li>
          );
        })}
      </ol>
    </SectionShell>
  );
}

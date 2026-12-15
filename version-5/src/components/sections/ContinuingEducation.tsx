import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag } from "@/components/ReviewFlag";
import { PhotoBackdrop } from "@/components/PhotoBackdrop";
import { continuing } from "@/data/education";
import { assetsById } from "@/data/assetManifest";
import type { ContinuingCourse } from "@/types/content";
import { publicUrl } from "@/utils/publicUrl";
import { cn } from "@/utils/cn";

const DETAILS_HREF = publicUrl("documents/Siddharth-Manchanda-Academic-CV.pdf");

/** Small status dot: Stanford red = on campus, slate blue = online, neutral when not stated. */
function Dot({ delivery }: { delivery?: ContinuingCourse["delivery"] }) {
  const tone = delivery === "On campus" ? "bg-cardinal" : delivery === "Online" ? "bg-slate" : "bg-gold";
  return (
    <span aria-hidden className={cn("relative mt-[0.55rem] grid h-3 w-3 lg:mt-[0.7rem] shrink-0 place-items-center rounded-full", tone)}>
      <span className={cn("absolute inset-[-3px] rounded-full opacity-20", tone)} />
    </span>
  );
}

/**
 * Continuing education — one compact panel: institution tabs on the left,
 * the selected institution's logo, details and coursework on the right.
 * Deep links (#cont-stanford, #cont-berkeley, #cont-sjsu) select the matching tab.
 */
export function ContinuingEducation() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const e = continuing[active];
  const hasDelivery = e.courses.some((c) => c.delivery);
  const deliveries = Array.from(new Set(e.courses.map((c) => c.delivery).filter(Boolean)));

  // Select the tab named in the URL hash (e.g. from the "Studied at" logos).
  const syncFromHash = useCallback(() => {
    const id = window.location.hash.match(/^#cont-([a-z0-9-]+)$/)?.[1];
    const i = continuing.findIndex((x) => x.id === id);
    if (i >= 0) setActive(i);
  }, []);
  useEffect(() => {
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [syncFromHash]);

  const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    const last = continuing.length - 1;
    const next = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: last }[ev.key];
    if (next === undefined) return;
    ev.preventDefault();
    const i = (next + continuing.length) % continuing.length;
    setActive(i);
    tabs.current[i]?.focus();
  };

  const meta = [e.period, e.type, e.location].filter((x): x is string => Boolean(x));

  return (
    <SectionShell id="continuing" labelledBy="continuing-title" className="pt-0 sm:pt-0">
      <SectionHeader index="04" eyebrow="Non-degree study" id="continuing-title" title={<>Continuing Education &amp; <em className="text-gold-ink">Professional Development</em></>}>
        Courses, summer programs and continuing studies taken alongside degree programs. None of these is a degree.
      </SectionHeader>

      <Reveal className="mt-12">
        <div className="relative rounded-2xl xl:-mx-6 2xl:-mx-24 border border-line bg-card shadow-[0_1px_2px_rgb(14_23_41/0.04),0_12px_32px_-18px_rgb(14_23_41/0.18)]">
          {/* Deep-link targets for #cont-<id> */}
          {continuing.map((x) => <span key={x.id} id={`cont-${x.id}`} aria-hidden className="absolute top-0 scroll-mt-28" />)}

          <div className="grid grid-cols-1 md:grid-cols-[16rem_1fr] lg:grid-cols-[20rem_1fr] 2xl:grid-cols-[23rem_1fr]">
            {/* Institution tabs */}
            <div className="border-b border-line px-5 pb-4 pt-6 sm:px-8 md:border-b-0 md:border-r md:py-10 md:pl-0 md:pr-6 lg:py-14 2xl:py-16">
              <p className="pl-4 font-mono text-xs uppercase tracking-[0.18em] text-cardinal md:pl-8 lg:pl-12 2xl:pl-14">Education</p>
              <div role="tablist" aria-label="Institutions" aria-orientation="vertical" onKeyDown={onKeyDown}
                className="mt-3 flex flex-col md:mt-8 md:gap-2">
                {continuing.map((x, i) => {
                  const selected = i === active;
                  return (
                    <button key={x.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`cont-tab-${x.id}`}
                      aria-selected={selected} aria-controls="cont-panel" tabIndex={selected ? 0 : -1} onClick={() => setActive(i)}
                      className={cn(
                        "relative py-2 pl-4 pr-2 text-left font-display text-lg leading-snug transition-colors md:py-3 md:pl-8 lg:pl-12 lg:text-xl 2xl:pl-14 2xl:text-2xl",
                        selected ? "text-ink" : "text-slate hover:text-ink",
                      )}>
                      {selected && <m.span layoutId="cont-tab-bar" aria-hidden className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-cardinal md:rounded-l-none" />}
                      {x.institution}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected institution */}
            <div id="cont-panel" role="tabpanel" aria-labelledby={`cont-tab-${e.id}`} tabIndex={0} className="min-w-0 px-5 py-7 focus:outline-none sm:px-8 md:px-10 md:py-10 lg:px-16 lg:py-14 2xl:px-20 2xl:py-16">
              <AnimatePresence mode="wait" initial={false}>
                <m.div key={e.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                  <div className="group relative h-40 overflow-hidden rounded-xl sm:h-52 lg:h-64">
                    <PhotoBackdrop orgId={e.orgId} />
                  </div>
                  <header className="relative -mt-12 flex flex-col items-start gap-4 px-2 sm:-mt-14 sm:flex-row sm:items-end sm:gap-5 sm:px-4">
                    <OrganizationLogo id={e.orgId} size="xl" decorative className={cn("shadow-[0_10px_28px_-10px_rgb(14_23_41/0.55)]", assetsById[e.orgId]?.aspect === "wide" ? "lg:h-28 lg:w-52" : "lg:h-28 lg:w-28")} />
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl lg:text-[2.6rem] 2xl:text-5xl">{e.institution}</h3>
                      <p className="mt-2.5 font-mono text-xs text-muted sm:text-sm lg:text-[0.95rem]">
                        {meta.map((part, k) => <Fragment key={part}>{k > 0 && " · "}<span className="whitespace-nowrap">{part}</span></Fragment>)}
                      </p>
                      <ReviewFlag refs={e.review} className="mt-2" />
                    </div>
                  </header>

                  <hr className="my-7 border-line lg:my-10" />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-cardinal lg:text-sm">Selected Coursework</h4>
                    {hasDelivery && (
                      <ul className="flex gap-4 font-mono text-xs text-muted" aria-label="Legend">
                        {deliveries.map((d) => (
                          <li key={d} className="flex items-center gap-1.5">
                            <span aria-hidden className={cn("h-2 w-2 rounded-full", d === "On campus" ? "bg-cardinal" : "bg-slate")} />{d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <ul style={{ "--rows": Math.ceil(e.courses.length / 2) } as CSSProperties}
                    className="mt-5 grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-flow-col lg:gap-x-16 lg:gap-y-6 sm:grid-cols-2 sm:[grid-template-rows:repeat(var(--rows),auto)]">
                    {e.courses.map((c) => (
                      <li key={c.title} className="flex gap-3.5">
                        <Dot delivery={c.delivery} />
                        <span className="min-w-0">
                          <span className="font-display text-lg leading-snug text-ink lg:text-[1.4rem] 2xl:text-2xl">{c.title}</span>
                          {c.delivery && <span className="sr-only"> ({c.delivery})</span>}
                          <ReviewFlag refs={c.review} className="ml-2" />
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-9 flex justify-end lg:mt-12">
                    <a href={DETAILS_HREF} target="_blank" rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-slate lg:text-base transition-colors hover:text-ink">
                      View course details<span className="sr-only"> in the Academic CV (PDF, opens in a new tab)</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

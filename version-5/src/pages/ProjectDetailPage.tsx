import { useEffect, useRef, type ReactNode } from "react";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, CircleDashed, FlaskConical, GraduationCap, Lock, Target, Wrench } from "lucide-react";
import { Container } from "@/components/Container";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ReviewFlag, REVIEW_MODE } from "@/components/ReviewFlag";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { VideoWalkthrough } from "@/components/projects/VideoWalkthrough";
import { visibleProjects } from "@/data/projects";
import type { ProjectItem } from "@/types/content";
import { projectHref } from "@/utils/router";
import { setPageMeta } from "@/utils/meta";

const list = visibleProjects(REVIEW_MODE);

function Block({ title, children, icon: Icon }: { title: string; children: ReactNode; icon?: typeof Target }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="eyebrow flex items-center gap-2">{Icon && <Icon className="h-4 w-4" aria-hidden />}{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((x) => (
        <li key={x} className="flex gap-3 leading-relaxed text-ink-soft"><span aria-hidden className="mt-[0.7rem] h-px w-4 shrink-0 bg-gold" />{x}</li>
      ))}
    </ul>
  );
}

function NotFound({ slug }: { slug: string }) {
  return (
    <Container className="py-32 text-center">
      <p className="eyebrow">Project not found</p>
      <h1 className="mt-4 font-display text-5xl text-ink">No project called “{slug}”.</h1>
      <a href="#projects" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper"><ArrowLeft className="h-4 w-4" aria-hidden />All projects</a>
    </Container>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const idx = list.findIndex((p) => p.slug === slug);
  const p: ProjectItem | undefined = list[idx];
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (p) {
      setPageMeta(`${p.name} | Siddharth Manchanda`, `${p.type}: ${p.tagline}. ${p.summary}`.slice(0, 158));
      headingRef.current?.focus({ preventScroll: true });
    } else {
      setPageMeta("Project not found | Siddharth Manchanda", "This project page does not exist.");
    }
  }, [p]);

  if (!p) return <NotFound slug={slug} />;
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  const x = p.extra;

  return (
    <article aria-labelledby="project-title">
      {/* Header */}
      <header className="border-b border-line bg-paper-2/50 pb-12 pt-8 sm:pt-12">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li><a href="#top" className="link-underline hover:text-ink">Home</a></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><a href="#projects" className="link-underline hover:text-ink">Innovation &amp; Projects</a></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-ink">{p.name}</li>
            </ol>
          </nav>

          <m.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.5 }} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper">{p.type}</span>
                {p.flagship && <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-ink">Flagship</span>}
                {p.reviewOnly && <span className="rounded-full border border-dashed border-amber-500 px-3 py-1 text-xs text-amber-700 dark:text-amber-300">Review only — hidden in public build</span>}
                <ReviewFlag refs={p.review} />
              </div>
              {p.logoId && <OrganizationLogo id={p.logoId} size="lg" decorative eager className="mt-6" bare={p.logoId === "fixloop"} />}
              <h1 id="project-title" ref={headingRef} tabIndex={-1} className="mt-5 font-display text-4xl leading-[1.05] text-ink outline-none sm:text-6xl">{p.name}</h1>
              <p className="mt-3 font-display text-2xl italic text-gold-ink">{p.tagline}</p>
              <h2 className="eyebrow mt-8">Executive summary</h2>
              <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ink-soft">{p.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
                {p.categories.map((c) => <li key={c} className="chip">{c}</li>)}
              </ul>
            </div>
            <aside className="lg:col-span-5" aria-label="Project facts">
              <div className="card p-6 sm:p-7"><dl className="grid grid-cols-1 gap-5">
                <div><dt className="eyebrow">Status</dt><dd className="mt-1 text-ink">{p.status}</dd></div>
                <div><dt className="eyebrow">Period</dt><dd className="mt-1 text-ink">{p.period}</dd></div>
                <div><dt className="eyebrow">Project type</dt><dd className="mt-1 text-ink">{p.type}</dd></div>
                {p.links.length > 0 && (
                  <div><dt className="eyebrow">Live demonstrations</dt><dd className="mt-3"><ProjectLinks links={p.links} checked={p.linksChecked} /></dd></div>
                )}
              </dl>
                {p.confidentiality && (
                  <p className="mt-5 flex gap-2 rounded-xl bg-paper-2 p-4 text-sm text-muted"><Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{p.confidentiality}</p>
                )}
              </div>
            </aside>
          </m.div>
        </Container>
      </header>

      <Container className="py-14">
        {p.screenshots.length > 0 && <div className="mb-14"><Gallery shots={p.screenshots} label={p.name} /></div>}
        {p.video && <div className="card mb-14 p-6 sm:p-9"><VideoWalkthrough video={p.video} id="project-video-title" /></div>}

        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
          <Block title="Problem statement"><p className="leading-relaxed text-ink-soft">{p.problem}</p></Block>
          <Block title="Proposed solution"><p className="leading-relaxed text-ink-soft">{p.solution}</p></Block>
          {p.objectives.length > 0 && <Block title="Objectives" icon={Target}><Bullets items={p.objectives} /></Block>}
          {p.methodology.length > 0 && <Block title="Methodology"><Bullets items={p.methodology} /></Block>}
          <Block title="Individual contribution"><Bullets items={p.contribution} /></Block>
        </div>

        {/* FixLoop-style rich sections */}
        {x?.sustainability && (
          <div className="mt-14 rounded-2xl border border-teal/30 bg-teal/5 p-7 sm:p-9">
            <h2 className="eyebrow">Sustainability objective</h2>
            <p className="mt-3 font-display text-xl leading-snug text-ink sm:text-2xl">{x.sustainability}</p>
          </div>
        )}
        {x?.customers && (
          <div className="mt-10"><Block title="Target customers">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {x.customers.map((c) => <li key={c.name} className="card p-5"><p className="font-medium text-ink">{c.name}</p><p className="mt-1 text-sm leading-relaxed text-muted">{c.body}</p></li>)}
            </ul>
          </Block></div>
        )}
        {x?.journey && (
          <div className="mt-10"><Block title="Customer journey">
            <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {x.journey.map((j, k) => (
                <li key={j.step} className="relative card p-5">
                  <p className="font-mono text-xs text-gold-ink">Step {k + 1}</p>
                  <p className="mt-2 font-display text-xl text-ink">{j.step}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{j.body}</p>
                </li>
              ))}
            </ol>
          </Block></div>
        )}
        {x?.businessModel && (
          <div className="mt-10"><Block title="Business model (proposed)">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {x.businessModel.map((b) => <li key={b.name} className="card p-5"><p className="font-medium text-ink">{b.name}</p><p className="mt-1 text-sm text-muted">{b.body}</p></li>)}
            </ul>
            <p className="mt-3 text-xs text-muted">Revenue streams are proposals from the project’s business model; no revenue has been generated.</p>
          </Block></div>
        )}
        {(x?.working || x?.proposed) && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {x?.working && (
              <section className="card p-7">
                <h2 className="flex items-center gap-2 font-display text-2xl text-ink"><CheckCircle2 className="h-5 w-5 text-teal" aria-hidden />Working in the prototypes</h2>
                <div className="mt-5 space-y-5">
                  {x.working.map((w) => (
                    <div key={w.name}><p className="eyebrow">{w.name}</p><ul className="mt-2 flex flex-wrap gap-2">{w.items.map((i) => <li key={i} className="chip">{i}</li>)}</ul></div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-muted">Prototypes run on sample or simulated data.</p>
              </section>
            )}
            {x?.proposed && (
              <section className="card border-dashed p-7">
                <h2 className="flex items-center gap-2 font-display text-2xl text-ink"><CircleDashed className="h-5 w-5 text-gold-ink" aria-hidden />Proposed — not yet built</h2>
                <div className="mt-5"><Bullets items={x.proposed} /></div>
              </section>
            )}
          </div>
        )}
        {x?.coursework && (
          <div className="mt-10 flex gap-4 rounded-2xl bg-paper-2 p-7">
            <OrganizationLogo id="stanford" size="md" decorative />
            <div><h2 className="eyebrow flex items-center gap-2"><GraduationCap className="h-4 w-4" aria-hidden />Coursework</h2><p className="mt-2 leading-relaxed text-ink-soft">{x.coursework}</p></div>
          </div>
        )}

        {/* Techsoft-style analytics sections */}
        {(x?.decisions || x?.constraints) && (
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {x?.decisions && <section className="card p-7"><h2 className="font-display text-2xl text-ink">Decisions analysed</h2><div className="mt-4"><Bullets items={x.decisions} /></div></section>}
            {x?.constraints && <section className="card p-7"><h2 className="font-display text-2xl text-ink">Business constraints</h2><div className="mt-4"><Bullets items={x.constraints} /></div></section>}
          </div>
        )}
        {x?.verifiedFigures && (
          <div className="mt-10"><Block title="Figures from the case data" icon={FlaskConical}>
            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {x.verifiedFigures.map((f) => <div key={f.label} className="card p-5"><dt className="sr-only">{f.label}</dt><dd><span className="block font-display text-3xl text-ink">{f.value}</span><span className="mt-1 block text-xs text-muted">{f.label}</span></dd></div>)}
            </dl>
            <p className="mt-3 text-xs text-muted">Computed directly from the course case data. No savings estimate is shown because the team’s documents give different figures.</p>
          </Block></div>
        )}

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
          <Block title="Tools & technologies" icon={Wrench}><ul className="flex flex-wrap gap-2">{p.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul></Block>
          {p.outcomes.length > 0 && (
            <Block title={p.type === "Professional case study" || p.type === "Professional work" ? "Verified results" : "Results & prototype outcomes"} icon={CheckCircle2}>
              <Bullets items={p.outcomes} />
            </Block>
          )}
        </div>

        {/* Prev / next */}
        <nav aria-label="More projects" className="mt-20 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <a href={projectHref(prev.slug)} className="card group flex items-center gap-4 p-5 hover:border-gold">
            <ArrowLeft className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-x-1" aria-hidden />
            <span><span className="eyebrow block">Previous project</span><span className="mt-1 block font-display text-xl text-ink">{prev.name}</span></span>
          </a>
          <a href={projectHref(next.slug)} className="card group flex items-center justify-end gap-4 p-5 text-right hover:border-gold">
            <span><span className="eyebrow block">Next project</span><span className="mt-1 block font-display text-xl text-ink">{next.name}</span></span>
            <ArrowRight className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
        </nav>
        <p className="mt-8 text-center"><a href="#projects" className="link-underline text-sm font-medium text-teal">Back to all projects</a></p>
      </Container>
    </article>
  );
}

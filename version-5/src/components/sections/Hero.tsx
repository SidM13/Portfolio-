import { m } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { Container } from "@/components/Container";
import { DownloadButtons } from "@/components/DownloadButtons";

const ease = [0.22, 1, 0.36, 1] as const;
// Slide-in only (no fade from invisible), so hero text counts as painted immediately (LCP).
const rise = (delay: number) => ({
  initial: { y: 18 },
  animate: { y: 0 },
  transition: { duration: 0.8, ease, delay },
});

/**
 * Typography-led hero. There is deliberately no photograph: identity is carried
 * by the name, the credentials and the institutions (see CLAUDE.md §7).
 */
export function Hero() {
  const degrees = education;
  const agile = certifications.filter((c) => c.kind === "agile");

  return (
    <section aria-labelledby="hero-name" className="relative overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24">
      {/* Decorative oversized monogram — CSS pseudo-element (not an LCP candidate, not read by AT) */}
      <span aria-hidden className="hero-monogram pointer-events-none absolute -right-4 top-6 hidden select-none font-display text-[30rem] leading-none text-gold/[0.07] lg:block" />

      <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <m.p {...rise(0)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{profile.status}</span>
            <span aria-hidden className="h-px w-6 bg-gold" />
            <span>NYIT Vancouver</span>
            <span aria-hidden className="h-px w-6 bg-gold" />
            <span>Canada · USA · India</span>
          </m.p>

          <m.h1 {...rise(0.08)} id="hero-name" className="mt-6 font-display text-[3.4rem] leading-[0.92] tracking-tight text-ink sm:text-[5.5rem] lg:text-[6.6rem]">
            {profile.firstName}{" "}
            <br />
            <span className="italic text-gold-ink">{profile.lastName}</span>
          </m.h1>

          <m.p {...rise(0.16)} className="mt-8 flex flex-col gap-y-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 text-sm font-medium uppercase tracking-[0.14em] text-ink-soft sm:text-[0.95rem]">
            {profile.headline.map((h, i) => (
              <span key={h} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="hidden h-4 w-px bg-gold sm:block" />}
                {h}
              </span>
            ))}
          </m.p>

          <m.p {...rise(0.24)} className="mt-8 max-w-2xl font-display text-2xl leading-snug text-ink sm:text-3xl">
            {profile.statement}
          </m.p>

          <m.p {...rise(0.3)} className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </m.p>

          <m.div {...rise(0.38)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5">
              Explore projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href="#research" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-gold">
              Research &amp; publications
            </a>
            <a href="#contact" className="link-underline px-2 py-3 text-sm font-medium text-teal">Get in touch</a>
          </m.div>
          <m.div {...rise(0.44)} className="mt-4">
            <DownloadButtons tone="subtle" />
          </m.div>
        </div>

        {/* Credentials dossier */}
        <m.aside {...rise(0.3)} aria-label="Credentials at a glance" className="lg:col-span-5 lg:pt-6">
          <div className="card relative p-6 shadow-[0_30px_60px_-30px_rgb(14_23_41/0.25)] sm:p-8">
            <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="eyebrow">Academic credentials</p>
            <ul className="mt-5 space-y-4">
              {degrees.map((d) => (
                <li key={d.id} className="flex items-center gap-4">
                  <OrganizationLogo id={d.orgId} size="sm" decorative eager />
                  <div className="min-w-0">
                    <p className="font-medium leading-snug text-ink">{d.credential}{d.status ? <span className="ml-2 text-xs font-normal text-gold-ink">· {d.status}</span> : null}</p>
                    <p className="text-sm text-muted">{d.institution}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="hairline my-7" />

            <p className="eyebrow">Key achievements</p>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
              {profile.achievements.map((a) => (
                <div key={a.label}>
                  <dt className="sr-only">{a.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl leading-none text-ink">{a.value}</span>
                    <span className="mt-2 block text-xs leading-snug text-muted">{a.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="hairline my-7" />

            <p className="eyebrow">Professional certifications</p>
            <ul className="mt-5 flex flex-wrap items-center gap-5">
              {agile.map((c) => (
                <li key={c.id} className="flex items-center gap-3">
                  <OrganizationLogo id={c.badgeId!} size="md" eager alt={`${c.name} badge`} />
                  <span className="text-xs leading-tight text-ink-soft">{c.short}<br /><span className="text-muted">{c.issuer.replace(", Inc.", "")}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </m.aside>
      </Container>

      <Container className="relative mt-16 hidden lg:block">
        <a href="#affiliations" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted hover:text-ink">
          <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden /> Scroll
        </a>
      </Container>
    </section>
  );
}

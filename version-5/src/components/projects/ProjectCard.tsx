import { ArrowRight, Star } from "lucide-react";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { photoFor } from "@/data/photoManifest";
import type { ProjectItem } from "@/types/content";
import { projectHref } from "@/utils/router";

/**
 * Project card with a full-bleed background image: the project's own screenshot,
 * or — for professional case studies without one — the workplace photo of that employer.
 * The image fades into the card colour so the text stays legible.
 */
export function ProjectCard({ p }: { p: ProjectItem }) {
  const shot = p.screenshots[0];
  const place = !shot && p.logoId ? photoFor(p.logoId) : undefined;
  const bg = shot ? (shot.thumb ?? shot.src) : place?.src;
  return (
    <article className="card group relative isolate flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.6)]">
      {bg && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <img
            src={bg}
            srcSet={shot?.thumb ? `${shot.thumb} 480w, ${shot.src} 1440w` : undefined}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            width={480}
            height={300}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: shot ? "top" : (place?.position ?? "center") }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-card/5 via-card/95 via-[50%] to-card" />
        </div>
      )}

      {/* Image window */}
      <div className="relative flex aspect-[16/9] items-end p-5">
        {!shot && p.logoId && <OrganizationLogo id={p.logoId} size="lg" decorative className="shadow-[0_10px_28px_-10px_rgb(0_0_0/0.6)]" />}
        {!bg && !p.logoId && <span className="font-display text-4xl text-ink/80">{p.name}</span>}
      </div>
      {p.featured && (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          <Star className="h-3 w-3" aria-hidden />Featured
        </span>
      )}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
        <p className="eyebrow">{p.type}</p>
        <h3 className="mt-2 font-display text-2xl leading-tight text-ink">
          <a href={projectHref(p.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {p.name}
          </a>
        </h3>
        <p className="mt-1 text-sm italic text-gold-ink">{p.tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Categories">
          {p.categories.map((c) => <li key={c} className="chip text-[0.7rem]">{c}</li>)}
        </ul>
        <p className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-teal">
          View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </p>
      </div>
    </article>
  );
}

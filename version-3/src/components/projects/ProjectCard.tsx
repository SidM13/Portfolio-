import { ArrowRight, Star } from "lucide-react";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import type { ProjectItem } from "@/types/content";
import { projectHref } from "@/utils/router";

export function ProjectCard({ p }: { p: ProjectItem }) {
  const shot = p.screenshots[0];
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_24px_48px_-28px_rgb(14_23_41/0.35)]">
      {shot ? (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-paper-2">
          <img src={shot.thumb ?? shot.src} srcSet={shot.thumb ? `${shot.thumb} 480w, ${shot.src} 1440w` : undefined} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" width={480} height={300} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="relative flex aspect-[16/9] items-center justify-center border-b border-line bg-paper-2">
          {p.logoId ? <OrganizationLogo id={p.logoId} size="xl" decorative /> : <span className="font-display text-4xl text-ink/80">{p.name}</span>}
        </div>
      )}
      {p.featured && (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-paper backdrop-blur">
          <Star className="h-3 w-3" aria-hidden />Featured
        </span>
      )}
      <div className="flex flex-1 flex-col p-6">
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

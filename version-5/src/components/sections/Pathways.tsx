import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

const paths = [
  {
    icon: Briefcase,
    audience: "Recruiters, hiring managers & consulting firms",
    title: "The professional pathway",
    body: "Project delivery, premium auditing, marketing and AI-enabled business work across three countries.",
    links: [
      { href: "#experience", label: "Career timeline" },
      { href: "#projects", label: "Featured projects & case studies" },
      { href: "#certifications", label: "Professional certifications" },
      { href: "#skills", label: "Skills & competencies" },
    ],
  },
  {
    icon: GraduationCap,
    audience: "Professors, research collaborators & admissions committees",
    title: "The academic pathway",
    body: "Graduate study in project management and business administration, continuing education at Stanford, and co-authored writing on applied AI.",
    links: [
      { href: "#education", label: "Formal education" },
      { href: "#continuing", label: "Continuing education" },
      { href: "#research", label: "Research interests" },
      { href: "#publications", label: "Publication library" },
    ],
  },
];

export function Pathways() {
  return (
    <SectionShell id="pathways" labelledBy="pathways-title">
      <SectionHeader index="01" eyebrow="Overview" id="pathways-title" title={<>Two ways to <em className="text-gold-ink">explore</em> this portfolio.</>}>
        A multidisciplinary profile reads differently depending on why you are here. Choose the route that fits your purpose.
      </SectionHeader>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {paths.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="card group relative h-full overflow-hidden p-7 sm:p-9">
              <span aria-hidden className="absolute -right-6 -top-10 hidden font-display sm:block text-[10rem] leading-none text-gold/10">{i + 1}</span>
              <p.icon className="h-7 w-7 text-gold-ink" aria-hidden />
              <p className="eyebrow mt-6">{p.audience}</p>
              <h3 className="mt-3 font-display text-3xl text-ink">{p.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="group/link flex items-center justify-between py-3 text-ink transition-colors hover:text-teal">
                      <span>{l.label}</span>
                      <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover/link:translate-x-1 group-hover/link:text-teal" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

import { Briefcase, Calculator, KanbanSquare, Megaphone, Sparkles, Wrench } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types/content";

const icons: Record<SkillGroup["icon"], typeof Briefcase> = {
  briefcase: Briefcase, kanban: KanbanSquare, calculator: Calculator, sparkles: Sparkles, megaphone: Megaphone, wrench: Wrench,
};

/** Categorized skills — deliberately no proficiency bars or percentages. */
export function Skills() {
  return (
    <SectionShell id="skills" labelledBy="skills-title">
      <SectionHeader index="09" eyebrow="Skills & Competencies" id="skills-title" title={<>A multidisciplinary <em className="text-gold-ink">toolkit.</em></>}>
        Capabilities drawn from roles, coursework and projects shown elsewhere on this page.
      </SectionHeader>

      <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <Reveal as="li" key={g.title} delay={(i % 3) * 0.06} className="card flex flex-col p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="font-display text-2xl text-ink">{g.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((s) => <li key={s.name} className="chip text-[0.8rem]">{s.name}</li>)}
              </ul>
            </Reveal>
          );
        })}
      </ul>
    </SectionShell>
  );
}

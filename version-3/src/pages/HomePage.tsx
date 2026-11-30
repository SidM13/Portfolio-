import { Hero } from "@/components/sections/Hero";
import { Affiliations } from "@/components/sections/Affiliations";
import { Pathways } from "@/components/sections/Pathways";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FormalEducation } from "@/components/sections/FormalEducation";
import { ContinuingEducation } from "@/components/sections/ContinuingEducation";
import { InnovationProjects } from "@/components/sections/InnovationProjects";
import { ResearchInterests } from "@/components/sections/ResearchInterests";
import { PublicationLibrary } from "@/components/sections/PublicationLibrary";
import { Certifications } from "@/components/sections/Certifications";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

/** Section order: professional pathway first, then academic, then credentials & contact. */
export function HomePage() {
  return (
    <>
      <Hero />
      <Affiliations />
      <Pathways />
      <ExperienceTimeline />
      <FormalEducation />
      <ContinuingEducation />
      <InnovationProjects />
      <ResearchInterests />
      <PublicationLibrary />
      <Certifications />
      <Skills />
      <Contact />
    </>
  );
}

import { OrganizationLogo } from "@/components/OrganizationLogo";
import { Container } from "@/components/Container";
import { assetsById } from "@/data/assetManifest";

/** Each logo links to the entry it represents further down the page. */
const universities = [
  { id: "nyit", target: "edu-nyit-mba", what: "MBA" },
  { id: "northeastern", target: "edu-neu-msp", what: "M.S. Project Management" },
  { id: "northcap", target: "edu-ncu-bba", what: "BBA" },
  { id: "stanford", target: "cont-stanford", what: "continuing studies" },
  { id: "berkeley", target: "cont-berkeley", what: "summer program" },
  { id: "sjsu", target: "cont-sjsu", what: "non-degree program" },
];
const employers = [
  { id: "nex3", target: "role-nex3", what: "AI Marketing and Sales Intern" },
  { id: "exl", target: "role-exl", what: "Premium Auditor" },
  { id: "northeastern-employer", target: "role-neu-proctor", what: "Student Proctor" },
  { id: "ongc", target: "role-ongc", what: "Project Management Intern" },
  { id: "aitmc", target: "role-aitmc", what: "Social Media Marketing Intern" },
  { id: "toshiba", target: "role-toshiba", what: "Project Management Intern" },
];

function Row({ label, items }: { label: string; items: { id: string; target: string; what: string }[] }) {
  return (
    <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
      <p className="eyebrow md:col-span-2">{label}</p>
      <ul className="flex flex-wrap items-center gap-3 sm:gap-4 md:col-span-10">
        {items.map(({ id, target, what }) => {
          const org = assetsById[id]?.organization ?? id;
          return (
            <li key={id}>
              <a href={`#${target}`} title={`${org} — ${what}`} aria-label={`${org} logo — go to ${what}`} className="block rounded-xl transition-transform hover:-translate-y-0.5">
                <OrganizationLogo id={id} size="lg" decorative />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Prominent band of every mandatory university and employer logo. */
export function Affiliations() {
  return (
    <section id="affiliations" aria-label="Academic and professional affiliations" className="border-y border-line bg-paper-2/60 py-10">
      <Container className="space-y-8">
        <Row label="Studied at" items={universities} />
        <Row label="Worked at" items={employers} />
      </Container>
    </section>
  );
}

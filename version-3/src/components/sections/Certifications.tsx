import { ShieldCheck } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { ExternalLink } from "@/components/ExternalLink";
import { ReviewFlag } from "@/components/ReviewFlag";
import { certifications } from "@/data/certifications";
import { publicUrl } from "@/utils/publicUrl";

export function Certifications() {
  const agile = certifications.filter((c) => c.kind === "agile");
  const more = certifications.filter((c) => c.kind !== "agile");

  return (
    <SectionShell id="certifications" labelledBy="certifications-title" className="bg-paper-2/50">
      <SectionHeader index="08" eyebrow="Professional Certifications" id="certifications-title" title={<>Certified in <em className="text-gold-ink">agile delivery.</em></>}>
        Three agile certifications from Scrum Alliance and Scaled Agile, plus further credentials in applied AI and music.
      </SectionHeader>

      <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {agile.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.08} className="card group relative flex flex-col items-center overflow-hidden px-7 pb-8 pt-10 text-center">
            <span aria-hidden className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgb(176_138_64/0.22),transparent_70%)]" />
            <OrganizationLogo id={c.badgeId!} size="xl" alt={`${c.name} (${c.short}) badge`} className="relative h-36 w-36 p-3 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]" />
            <p className="relative mt-7 font-mono text-xs uppercase tracking-[0.2em] text-gold-ink">{c.short}</p>
            <h3 className="relative mt-2 font-display text-[1.6rem] leading-tight text-ink">{c.name}</h3>
            <p className="relative mt-2 inline-flex items-center gap-1.5 text-sm text-muted"><ShieldCheck className="h-4 w-4" aria-hidden />Issued by {c.issuer}</p>
            <div className="relative mt-6 flex flex-col items-center gap-2 border-t border-line pt-5 text-sm">
              {c.verifyUrl && <ExternalLink href={c.verifyUrl}>Verify credential</ExternalLink>}
              {c.aboutUrl && <ExternalLink href={c.aboutUrl}>About this certification</ExternalLink>}
              <ReviewFlag refs={c.review} />
            </div>
          </Reveal>
        ))}
      </ul>

      <h3 className="eyebrow mt-16">Additional credentials</h3>
      <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {more.map((c, i) => (
          <Reveal as="li" key={c.id} delay={(i % 2) * 0.06} className="card flex items-center gap-5 p-5">
            {c.issuerLogoId && <OrganizationLogo id={c.issuerLogoId} size="sm" decorative />}
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink">{c.name}</p>
              <p className="text-sm text-muted">{c.issuer}{c.issued ? ` · ${c.issued}` : ""}</p>
            </div>
            {c.evidence && <ExternalLink href={publicUrl(c.evidence)} className="shrink-0 text-sm">Certificate</ExternalLink>}
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}

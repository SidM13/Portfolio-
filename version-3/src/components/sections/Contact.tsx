import { ArrowUpRight, FolderGit2, Mail, MapPin, Network } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";
import { DownloadButtons } from "@/components/DownloadButtons";

const intents = [
  { title: "Employment opportunities", body: "Project management, business strategy, consulting and analytics roles.", subject: "Employment opportunity" },
  { title: "Academic collaboration", body: "Course projects, co-authorship and graduate-level study.", subject: "Academic collaboration" },
  { title: "Research opportunities", body: "AI in marketing, consumer response to AI, and AI adoption in organizations.", subject: "Research opportunity" },
  { title: "Consulting & projects", body: "AI prototyping, digital transformation and website projects.", subject: "Consulting / project inquiry" },
  { title: "General inquiries", body: "Networking and anything else.", subject: "General inquiry" },
];

const mailto = (subject: string) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export function Contact() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Network, label: "LinkedIn", value: "linkedin.com/in/siddharthmspm", href: profile.links.linkedin },
    { icon: FolderGit2, label: "GitHub", value: "github.com/sidm13", href: profile.links.github },
  ];

  return (
    <SectionShell id="contact" labelledBy="contact-title" className="bg-paper-2/50">
      <SectionHeader index="10" eyebrow="Contact" id="contact-title" title={<>Let’s start a <em className="text-gold-ink">conversation.</em></>}>
        Whether you are hiring, researching or building something new, I would be glad to hear from you. Choose a topic and your email app opens with the subject filled in — this site does not send or store messages.
      </SectionHeader>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <ul className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {intents.map((x, i) => (
            <Reveal as="li" key={x.title} delay={(i % 2) * 0.06} className={i === intents.length - 1 ? "sm:col-span-2" : undefined}>
              <a href={mailto(x.subject)} className="card group flex h-full flex-col p-6 transition-colors hover:border-gold">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-xl leading-tight text-ink">{x.title}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-ink" aria-hidden />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{x.body}</span>
                <span className="sr-only">: opens an email to {profile.email} with the subject “{x.subject}”</span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal className="min-w-0 lg:col-span-5">
          <div className="card p-7 sm:p-8">
            <p className="eyebrow">Direct channels</p>
            <ul className="mt-5 divide-y divide-line">
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-gold-ink"><c.icon className="h-4.5 w-4.5" aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-widest text-muted">{c.label}</span>
                      <span className="link-underline block truncate text-ink group-hover:text-teal">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-gold-ink"><MapPin className="h-4.5 w-4.5" aria-hidden /></span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-muted">Location</span>
                  <span className="block text-ink">{profile.location}</span>
                </span>
              </li>
            </ul>
            <p className="eyebrow mt-6">Documents</p>
            <DownloadButtons className="mt-3" />
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

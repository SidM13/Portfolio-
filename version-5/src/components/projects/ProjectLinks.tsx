import { AlertTriangle, ArrowUpRight, Code2, MonitorPlay, Smartphone } from "lucide-react";
import type { ProjectLink } from "@/types/content";
import { cn } from "@/utils/cn";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function iconFor(l: ProjectLink) {
  if (l.kind === "repo") return Code2;
  if (/mobile|app/i.test(l.label)) return Smartphone;
  return MonitorPlay;
}

/**
 * External demonstration buttons. Availability comes from the recorded URL
 * check: live links are primary buttons, "limited" links carry a note, and
 * unavailable links are shown as disabled with the reason — never as working.
 */
export function ProjectLinks({ links, checked, compact = false }: { links: ProjectLink[]; checked?: string; compact?: boolean }) {
  if (!links.length) return null;
  const usable = links.filter((l) => l.availability !== "unavailable");
  const down = links.filter((l) => l.availability === "unavailable");

  return (
    <div className="space-y-4">
      <ul className="flex flex-wrap gap-3">
        {usable.map((l, i) => {
          const Icon = iconFor(l);
          const primary = i === 0 && l.kind !== "repo";
          return (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5",
                  primary ? "bg-ink text-paper" : "border border-line-strong text-ink hover:border-gold",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {l.label}
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {l.note && !compact && <p className="mt-1.5 max-w-[16rem] pl-2 text-xs text-muted">{l.note}</p>}
            </li>
          );
        })}
      </ul>
      {down.length > 0 && !compact && (
        <ul className="space-y-2">
          {down.map((l) => (
            <li key={l.href} className="flex items-start gap-2 text-sm text-muted">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
              <span>
                <span className="font-medium text-ink-soft">{l.label}: currently unavailable.</span> {l.note}
              </span>
            </li>
          ))}
        </ul>
      )}
      {checked && !compact && <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">Links checked {fmt.format(new Date(checked))}</p>}
    </div>
  );
}

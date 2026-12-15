import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeader({ index, eyebrow, title, id, children }: { index: string; eyebrow: string; title: ReactNode; id: string; children?: ReactNode }) {
  return (
    <Reveal>
      <div className="grid grid-cols-1 gap-6 border-t border-line pt-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="eyebrow"><span aria-hidden="true">§ {index} — </span>{eyebrow}</p>
        </div>
        <div className="md:col-span-9">
          <h2 id={id} className="font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">{title}</h2>
          {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</div>}
        </div>
      </div>
    </Reveal>
  );
}

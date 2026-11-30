import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("group inline-flex items-center gap-1 font-medium text-teal", className)}>
      <span className="link-underline">{children}</span>
      <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

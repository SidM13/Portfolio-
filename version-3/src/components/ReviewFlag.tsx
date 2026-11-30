import type { ReviewRef } from "@/types/content";

/** True in `npm run dev`, or in a build made with VITE_REVIEW_MODE=true. Never in the normal production build. */
export const REVIEW_MODE = import.meta.env.DEV || import.meta.env.VITE_REVIEW_MODE === "true";

/**
 * Shows open CONTENT_REVIEW.md items next to content that still needs
 * verification — only in review mode, so conflicts are never silently resolved
 * and never leak into the public build.
 */
export function ReviewFlag({ refs, className = "" }: { refs?: ReviewRef[]; className?: string }) {
  if (!REVIEW_MODE || !refs?.length) return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded border border-dashed border-amber-500/70 bg-amber-100/70 px-1.5 py-0.5 font-mono text-[0.65rem] text-amber-900 dark:bg-amber-400/10 dark:text-amber-200 ${className}`} title="Open item in CONTENT_REVIEW.md">
      verify: {refs.join(" · ")}
    </span>
  );
}

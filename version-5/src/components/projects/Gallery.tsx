import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Screenshot } from "@/types/content";
import { cn } from "@/utils/cn";

/** Accessible screenshot gallery with thumbnails, arrow-key navigation and a full-screen viewer. */
export function Gallery({ shots, label }: { shots: Screenshot[]; label: string }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const n = shots.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; triggerRef.current?.focus(); };
  }, [open, go]);

  if (!n) return null;
  const s = shots[Math.min(i, n - 1)];

  return (
    <section aria-label={`${label} screenshots`} className="space-y-3">
      <div
        className="relative overflow-hidden rounded-2xl border border-line bg-navy"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.img
            key={s.src}
            src={s.src}
            srcSet={s.thumb ? `${s.thumb} 480w, ${s.src} 1440w` : undefined}
            sizes="(min-width: 1280px) 1200px, 100vw"
            alt={s.alt}
            fetchPriority={i === 0 ? "high" : "auto"}
            width={1440}
            height={810}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="aspect-[16/9] w-full object-contain"
          />
        </AnimatePresence>
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75"><ChevronLeft className="h-5 w-5" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75"><ChevronRight className="h-5 w-5" aria-hidden /></button>
          </>
        )}
        <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-label="View screenshot full screen" className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75"><Expand className="h-4 w-4" aria-hidden /></button>
      </div>
      <p className="text-sm text-ink-soft" aria-live="polite">
        <span className="font-medium">{s.caption}</span>
        {s.source && <span className="text-muted"> — {s.source}</span>}
        {n > 1 && <span className="ml-2 font-mono text-xs text-muted">{i + 1} / {n}</span>}
      </p>
      {n > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Choose screenshot">
          {shots.map((t, k) => (
            <li key={t.src} className="shrink-0">
              <button type="button" onClick={() => setI(k)} aria-label={`Show screenshot ${k + 1}: ${t.caption}`} aria-current={k === i ? "true" : undefined}
                className={cn("block overflow-hidden rounded-lg border-2 transition-all", k === i ? "border-gold" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={t.thumb ?? t.src} alt="" width={112} height={64} loading="lazy" decoding="async" className="h-14 w-24 object-cover object-top sm:h-16 sm:w-28" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={`${s.caption} — full screen`} className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-4 sm:p-8" onClick={() => setOpen(false)}>
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm">{s.caption} <span className="opacity-60">({i + 1}/{n})</span></p>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close full screen view" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X className="h-5 w-5" aria-hidden /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img src={s.src} alt={s.alt} className="max-h-full max-w-full rounded-lg object-contain" />
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-0 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronLeft className="h-6 w-6" aria-hidden /></button>
                <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-0 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronRight className="h-6 w-6" aria-hidden /></button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Check, Copy, Search, X } from "lucide-react";
import { SectionShell } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ReviewFlag } from "@/components/ReviewFlag";
import { apaCitation, publicationCategories, publications } from "@/data/publications";
import { publicationCovers } from "@/data/publicationCovers";
import type { PublicationItem } from "@/types/content";
import { cn } from "@/utils/cn";

const fmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function PublicationCard({ p, onCopied }: { p: PublicationItem; onCopied: (msg: string) => void }) {
  const [copied, setCopied] = useState(false);
  const cover = publicationCovers[p.id];
  const copy = async () => {
    const ok = await copyText(apaCitation(p));
    setCopied(ok);
    onCopied(ok ? `APA citation for “${p.title}” copied to clipboard.` : "Copy failed — please select the citation manually.");
    if (ok) setTimeout(() => setCopied(false), 2200);
  };

  return (
    <article className="card group relative isolate flex h-full flex-col overflow-hidden p-6 sm:p-7">
      {cover && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <img src={cover.src} alt="" width={960} height={600} loading="lazy" decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-card/15 via-card/90 via-[48%] to-card" />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-card/85 px-3 py-1 text-xs font-medium text-gold-ink ring-1 ring-gold/30 backdrop-blur-sm">{p.category}</span>
        <time dateTime={p.date} className="rounded-full bg-card/85 px-3 py-1 font-mono text-xs text-ink-soft backdrop-blur-sm">{fmt.format(new Date(p.date))}</time>
      </div>
      {cover && <div aria-hidden className="h-28 sm:h-32" />}
      <h3 className="mt-4 font-display text-[1.55rem] leading-snug text-ink">{p.title}</h3>
      <p className="mt-2 text-sm text-ink-soft">{p.authors}</p>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{p.description}</p>
      <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="font-display text-base italic text-ink">{p.venue}</span>
        <span aria-hidden>·</span>
        <span>{p.format ?? "Co-authored industry article"}</span>
        <ReviewFlag refs={p.review} />
      </p>
      <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-5">
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5">
          Read Article <ArrowUpRight className="h-4 w-4" aria-hidden />
          <span className="sr-only">: “{p.title}” on {p.venue} (opens in a new tab)</span>
        </a>
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-gold">
          {copied ? <Check className="h-4 w-4 text-teal" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          {copied ? "Copied" : "Copy APA Citation"}
          <span className="sr-only"> for “{p.title}”</span>
        </button>
      </div>
    </article>
  );
}

/** Searchable, filterable, sortable library of co-authored articles (Medium and NEX3 Studio). */
export function PublicationLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [order, setOrder] = useState<"newest" | "oldest">("newest");
  const [announce, setAnnounce] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((p) => category === "All" || p.category === category)
      .filter((p) => !q || [p.title, p.description, p.category, p.authors].some((f) => f.toLowerCase().includes(q)))
      .sort((a, b) => (order === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [query, category, order]);

  return (
    <SectionShell id="publications" labelledBy="publications-title" className="dark bg-paper text-ink">
      <SectionHeader index="07" eyebrow="Publications & Thought Leadership" id="publications-title" title={<>Writing on <em className="text-gold-ink">practical AI.</em></>}>
        Co-authored industry articles and thought-leadership pieces written with Prof. Mostafa Purmehdi (NYIT) in 2026: eight published on Medium, plus an interactive article on NEX3 Studio.{" "}
        <strong className="font-medium text-ink">These are not peer-reviewed academic journal papers.</strong>
      </SectionHeader>

      {/* Controls */}
      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label htmlFor="pub-search" className="eyebrow">Search</label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id="pub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, topics, descriptions…"
              className="w-full rounded-full border border-line-strong bg-card py-3 pl-11 pr-11 text-ink placeholder:text-muted focus:border-gold focus:outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-ink">
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow" id="pub-topic-label">Topic</p>
          <div role="group" aria-labelledby="pub-topic-label" className="mt-2 flex flex-wrap gap-2">
            {["All", ...publicationCategories].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
                className={cn("rounded-full border px-3.5 py-2 text-sm transition-colors", category === c ? "border-ink bg-ink text-paper" : "border-line-strong text-ink-soft hover:border-gold")}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="pub-sort" className="eyebrow">Sort</label>
          <select id="pub-sort" value={order} onChange={(e) => setOrder(e.target.value as "newest" | "oldest")}
            className="mt-2 w-full rounded-full border border-line-strong bg-card px-4 py-3 text-ink focus:border-gold focus:outline-none">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {results.length} of {publications.length} articles
      </p>
      <p className="sr-only" aria-live="assertive">{announce}</p>

      {results.length ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((p) => (
              <m.li key={p.id} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }}>
                <PublicationCard p={p} onCopied={setAnnounce} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="card mt-6 p-10 text-center">
          <p className="font-display text-2xl text-ink">No articles match.</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("All"); }} className="link-underline mt-3 text-teal">Reset filters</button>
        </div>
      )}
    </SectionShell>
  );
}

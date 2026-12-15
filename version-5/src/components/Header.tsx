import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { assetsById } from "@/data/assetManifest";
import { navigation, profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { Container } from "./Container";
import { cn } from "@/utils/cn";

function useActiveSection(ids: readonly string[], routeKey: string) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    if (!els.length) setActive(routeKey.startsWith("p:") ? "projects" : null);
    return () => obs.disconnect();
  }, [ids, routeKey]);
  return active;
}

const ids = navigation.map((n) => n.id);

export function Header({ routeKey }: { routeKey: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids, routeKey);
  const mono = assetsById["sm-monogram"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent")}>
      <Container className="flex h-16 items-center gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
          {mono?.src && <img src={mono.src} alt="" className="h-9 w-auto rounded-md ring-1 ring-gold/40" />}
          <span className="hidden font-display text-lg leading-none text-ink sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "location" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm transition-colors",
                    active === n.id ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {n.label}
                  <span aria-hidden className={cn("mx-auto mt-0.5 block h-px bg-gold transition-all", active === n.id ? "w-full" : "w-0")} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </Container>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <Container>
          <ul className="grid grid-cols-2 gap-1 py-4 sm:grid-cols-3">
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base text-ink hover:bg-paper-2">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}

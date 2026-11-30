import { navigation, profile } from "@/data/profile";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl text-ink">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{profile.statement}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navigation.map((n) => (
              <li key={n.id}><a className="link-underline text-muted hover:text-ink" href={`#${n.id}`}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-muted md:col-span-3 md:text-right">
          <p>{profile.location}</p>
          <p className="mt-2">© {new Date().getFullYear()} {profile.name}</p>
          <p className="mt-2"><a className="link-underline hover:text-ink" href="https://sidm13.github.io/">Portfolio V1 archive</a></p>
        </div>
      </Container>
    </footer>
  );
}

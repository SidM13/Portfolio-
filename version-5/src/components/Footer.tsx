import { navigation, profile } from "@/data/profile";
import { Container } from "./Container";
import { placePhotos } from "@/data/photoManifest";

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
        <p className="text-xs leading-relaxed text-muted md:col-span-12">
          Campus and location photos via Wikimedia Commons:{" "}
          {placePhotos.filter((ph) => ph.license).map((ph, i, arr) => (
            <span key={ph.id}>
              {ph.subject} — {ph.author},{" "}
              <a className="link-underline hover:text-ink" href={ph.licenseUrl} target="_blank" rel="noopener noreferrer">{ph.license}</a>
              {i < arr.length - 1 ? " · " : "."}
            </span>
          ))}{" "}
          Photos cropped and tinted. Article images are the articles’ own cover images.
        </p>
      </Container>
    </footer>
  );
}

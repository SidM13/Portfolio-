import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { ProjectVideo } from "@/types/content";
import { cn } from "@/utils/cn";

/** Converts a share URL into a privacy-friendly embed URL, or null for direct video files. */
function embedUrl(src: string): string | null {
  try {
    const u = new URL(src, window.location.href);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?rel=0`;
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
    }
    if (host === "vimeo.com") return `https://player.vimeo.com/video/${u.pathname.split("/").filter(Boolean)[0]}`;
    if (host === "player.vimeo.com") return src;
    if (host === "drive.google.com") {
      const id = u.pathname.match(/\/d\/([^/]+)/)?.[1] ?? u.searchParams.get("id");
      return id ? `https://drive.google.com/file/d/${id}/preview` : null;
    }
  } catch { /* fall through to <video> */ }
  return null;
}

/** Name of the hosting service, for the "Watch on …" fallback link. */
function providerName(src: string): string | null {
  try {
    const host = new URL(src, window.location.href).hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be" || host.endsWith("youtube.com") || host === "youtube-nocookie.com") return "YouTube";
    if (host.endsWith("vimeo.com")) return "Vimeo";
    if (host === "drive.google.com") return "Google Drive";
  } catch { /* ignore */ }
  return null;
}

/**
 * Responsive video walkthrough box. Playback controls and full-screen are
 * native; autoplay is never enabled.
 */
export function VideoWalkthrough({ video, id, className, onDark = false }: { video: ProjectVideo; id: string; className?: string; onDark?: boolean }) {
  const embed = embedUrl(video.src);
  const provider = embed ? providerName(video.src) : null;
  return (
    <section aria-labelledby={id} className={cn("grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center", className)}>
      <div className="lg:col-span-4">
        <p className={cn("eyebrow flex items-center gap-2", onDark && "text-gold")}><PlayCircle className="h-4 w-4" aria-hidden />Video walkthrough</p>
        <h3 id={id} className={cn("mt-3 font-display text-2xl leading-tight sm:text-3xl", onDark ? "text-white" : "text-ink")}>{video.title}</h3>
        <p className={cn("mt-3 leading-relaxed", onDark ? "text-white/75" : "text-ink-soft")}>{video.description}</p>
        {provider && (
          <a href={video.src} target="_blank" rel="noopener noreferrer"
            className={cn("group mt-5 inline-flex items-center gap-1.5 text-sm font-medium link-underline", onDark ? "text-gold" : "text-teal")}>
            Watch on {provider}<span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        )}
      </div>
      <div className="lg:col-span-8">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black shadow-2xl ring-1 ring-white/10">
          {embed ? (
            <iframe
              src={embed}
              title={video.title}
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <video controls playsInline preload="metadata" poster={video.poster} className="absolute inset-0 h-full w-full" aria-label={video.title}>
              <source src={video.src} />
              Your browser cannot play this video. <a href={video.src}>Download it instead.</a>
            </video>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Article cover images, used as card backgrounds in the Publications library.
 * Each is the cover image of the article itself, taken from the author's Medium
 * RSS feed (https://medium.com/feed/@Purmehdi) or, for p9, the hero image of the
 * NEX3 Studio article. Collected 2026-12-14 at Siddharth's request.
 * WebP derivatives (≤960px, q78).
 */
import p1 from "@/assets/covers/p1.webp";
import p2 from "@/assets/covers/p2.webp";
import p3 from "@/assets/covers/p3.webp";
import p4 from "@/assets/covers/p4.webp";
import p5 from "@/assets/covers/p5.webp";
import p6 from "@/assets/covers/p6.webp";
import p7 from "@/assets/covers/p7.webp";
import p8 from "@/assets/covers/p8.webp";
import p9 from "@/assets/covers/p9.webp";

export interface PublicationCover {
  src: string;
  source: string;
  localPath: string;
}

const MEDIUM = "Article cover image, Medium (cdn-images-1.medium.com)";

export const publicationCovers: Record<string, PublicationCover> = {
  p1: { src: p1, source: MEDIUM, localPath: "src/assets/covers/p1.webp" },
  p2: { src: p2, source: MEDIUM, localPath: "src/assets/covers/p2.webp" },
  p3: { src: p3, source: MEDIUM, localPath: "src/assets/covers/p3.webp" },
  p4: { src: p4, source: MEDIUM, localPath: "src/assets/covers/p4.webp" },
  p5: { src: p5, source: MEDIUM, localPath: "src/assets/covers/p5.webp" },
  p6: { src: p6, source: MEDIUM, localPath: "src/assets/covers/p6.webp" },
  p7: { src: p7, source: MEDIUM, localPath: "src/assets/covers/p7.webp" },
  p8: { src: p8, source: MEDIUM, localPath: "src/assets/covers/p8.webp" },
  p9: { src: p9, source: "Article hero image, NEX3 Studio (https://nex3.xyz/images/blog/collaboration-orbit.png)", localPath: "src/assets/covers/p9.webp" },
};

import { assetsById } from "@/data/assetManifest";
import { cn } from "@/utils/cn";

type Size = "xs" | "sm" | "md" | "lg" | "xl";

const square: Record<Size, string> = { xs: "h-8 w-8", sm: "h-11 w-11", md: "h-14 w-14", lg: "h-20 w-20", xl: "h-24 w-24" };
const wide: Record<Size, string> = { xs: "h-8 w-16", sm: "h-11 w-22", md: "h-14 w-28", lg: "h-20 w-36", xl: "h-24 w-44" };
/** Intrinsic size hints (px) so the browser can reserve space and avoid layout shift. */
const px: Record<Size, number> = { xs: 32, sm: 44, md: 56, lg: 80, xl: 96 };

export interface OrganizationLogoProps {
  /** Asset manifest id, e.g. "nyit", "exl", "badge-csm". */
  id: string;
  size?: Size;
  className?: string;
  alt?: string;
  /** Use alt="" when the organization name is already visible beside the logo. */
  decorative?: boolean;
  /** Render without the tile (transparent badges). */
  bare?: boolean;
  /** Load immediately (above-the-fold usage). */
  eager?: boolean;
}

/**
 * Renders an authentic organization logo or badge from the asset manifest.
 * Preserves original colours and aspect ratio (object-contain, never stretched).
 * Logos sit on a white tile in both themes so brand colours are never altered.
 * If no authentic asset exists it renders NOTHING — never a generic icon,
 * initials or substitute artwork (see CLAUDE.md §2).
 */
export function OrganizationLogo({ id, size = "md", className, alt, decorative = false, bare = false, eager = false }: OrganizationLogoProps) {
  const asset = assetsById[id];

  if (!asset?.src || asset.verification === "missing") {
    if (import.meta.env.DEV) console.warn(`[OrganizationLogo] No authentic asset for "${id}" — nothing rendered.`);
    return null;
  }

  const isWide = asset.aspect === "wide";
  const dims = isWide ? wide[size] : square[size];
  const img = (
    <img
      src={asset.src}
      width={isWide ? px[size] * 2 : px[size]}
      height={px[size]}
      alt={decorative ? "" : (alt ?? `${asset.organization} logo`)}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-contain"
    />
  );

  if (bare) return <span className={cn("inline-block shrink-0", dims, className)}>{img}</span>;

  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center overflow-hidden rounded-xl p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-black/5",
        asset.darkBackground ? "bg-navy" : "bg-tile",
        dims,
        className,
      )}
    >
      {img}
    </span>
  );
}

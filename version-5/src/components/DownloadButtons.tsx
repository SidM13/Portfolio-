import { FileDown } from "lucide-react";
import { profile } from "@/data/profile";
import { publicUrl } from "@/utils/publicUrl";
import { cn } from "@/utils/cn";

/** Resume + Academic CV download links (privacy-reviewed PDFs in public/documents). */
export function DownloadButtons({ className, tone = "outline" }: { className?: string; tone?: "outline" | "subtle" }) {
  const docs = [profile.documents.resume, profile.documents.cv];
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {docs.map((d) => (
        <li key={d.file}>
          <a
            href={publicUrl(d.file)}
            download={d.download}
            type="application/pdf"
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
              tone === "outline" ? "border border-line-strong text-ink hover:border-gold" : "bg-paper-2 text-ink hover:bg-gold/15",
            )}
          >
            <FileDown className="h-4 w-4" aria-hidden />
            {d.label}
            <span className="text-xs text-muted">PDF</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

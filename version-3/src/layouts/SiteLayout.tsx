import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function SiteLayout({ children, routeKey }: { children: ReactNode; routeKey: string }) {
  return (
    <div id="top" className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg">
        Skip to content
      </a>
      <Header routeKey={routeKey} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </div>
  );
}

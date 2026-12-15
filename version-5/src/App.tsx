import { useEffect, useRef } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

// Animation features (incl. layout animations) load asynchronously after first paint.
const loadMotionFeatures = () => import("@/utils/motionFeatures").then((mod) => mod.default);
import { SiteLayout } from "@/layouts/SiteLayout";
import { HomePage } from "@/pages/HomePage";
// Not code-split on purpose: the detail page is ~5 KB gzip, and lazy-loading it added a
// serial network round trip on direct project links (measured: mobile LCP 3.9 s → see QA report).
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { useHashRoute } from "@/utils/router";

import { HOME_DESCRIPTION, HOME_TITLE, setPageMeta } from "@/utils/meta";

export default function App() {
  const route = useHashRoute();
  const prevName = useRef(route.name);

  // Coming back from a detail page to a home anchor: scroll once the section exists.
  useEffect(() => {
    if (route.name === "home") {
      setPageMeta(HOME_TITLE, HOME_DESCRIPTION);
      if (prevName.current === "project") {
        // Jump (no smooth scroll) and re-align once late layout (images, reveals) settles.
        const align = () => {
          const el = route.anchor ? document.getElementById(route.anchor) : null;
          if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
          else window.scrollTo({ top: 0, behavior: "instant" });
        };
        requestAnimationFrame(align);
        const t1 = window.setTimeout(align, 250);
        const t2 = window.setTimeout(align, 700);
        prevName.current = route.name;
        return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
      }
    }
    prevName.current = route.name;
  }, [route]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <SiteLayout routeKey={route.name === "project" ? `p:${route.slug}` : "home"}>
        {route.name === "project" ? (
          <ProjectDetailPage key={route.slug} slug={route.slug} />
        ) : (
          <HomePage />
        )}
      </SiteLayout>
    </MotionConfig>
    </LazyMotion>
  );
}

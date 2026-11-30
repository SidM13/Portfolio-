import { m } from "framer-motion";
import type { ReactNode } from "react";

const tags = { div: m.div, li: m.li, article: m.article } as const;

/** Fade-up on first scroll into view. Honors reduced motion via <MotionConfig>. */
export function Reveal({ children, delay = 0, className, as = "div", id }: { children: ReactNode; delay?: number; className?: string; as?: keyof typeof tags; id?: string }) {
  const Comp = tags[as];
  return (
    <Comp
      id={id}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Comp>
  );
}

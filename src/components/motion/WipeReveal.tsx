"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { easeOut, inView } from "./presets";

/**
 * Uncovers its content from left to right, like a car passing a gate. Used for the big feature
 * photos (Featured Car, Our Story). With reduced motion the content simply fades in.
 * The in-view check sits on an unclipped outer box: a fully clipped element has no visible area,
 * so it would never count as "in view".
 */
export function WipeReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className="relative size-full" initial="hidden" whileInView="show" viewport={inView}>
      <m.div
        className={cn("relative", className)}
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
          show: { clipPath: "inset(0 0% 0 0)", opacity: 1, transition: { duration: 1.1, ease: easeOut, delay } },
        }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

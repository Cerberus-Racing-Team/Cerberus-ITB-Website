"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** How much slower than the page the layer moves: 0.25 means a quarter of the scroll distance. */
  speed?: number;
};

/**
 * Background layer that drifts down as the page scrolls, so it moves slower than the content
 * (light parallax for hero banners). The drift is always less than the scroll distance, so the gap
 * it opens at the top stays above the viewport. Off when the visitor prefers reduced motion.
 */
export function Parallax({ children, className, speed = 0.25 }: ParallaxProps) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => (reduced ? 0 : Math.min(v, 1200) * speed));

  return (
    <m.div aria-hidden="true" className={cn("absolute inset-0 will-change-transform", className)} style={{ y }}>
      {children}
    </m.div>
  );
}

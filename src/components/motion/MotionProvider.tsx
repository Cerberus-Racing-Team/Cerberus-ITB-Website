"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads Motion's DOM animation features once for the whole site (`m.*` components stay small) and
 * follows the visitor's "reduce motion" setting: transforms are skipped, opacity still fades.
 * `strict` makes a stray full `motion.*` component throw, so the bundle stays lazy.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { easeOut, inView } from "./presets";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds before the animation starts. */
  delay?: number;
  /** Rise distance in px; 0 for a pure fade. */
  y?: number;
  /** Horizontal slide distance in px (positive: comes in from the right). */
  x?: number;
  /** Animate on mount (above the fold) instead of when scrolled into view. */
  onMount?: boolean;
  as?: "div" | "section" | "p" | "li" | "span";
};

/** Fades and lifts its content into place once, when it scrolls into view (or on mount). */
export function Reveal({ children, className, delay = 0, y = 28, x = 0, onMount = false, as = "div" }: RevealProps) {
  const Tag = m[as];
  const hidden = { opacity: 0, x, y };
  const shown = { opacity: 1, x: 0, y: 0, transition: { duration: x ? 1 : 0.7, ease: easeOut, delay } };
  return (
    <Tag
      className={className}
      initial={hidden}
      // A sideways slide can start mostly off-screen (the CTA leg on phones shows ~16 px), so any
      // visible pixel counts; vertical reveals wait for a fifth of the element.
      {...(onMount ? { animate: shown } : { whileInView: shown, viewport: x ? { once: true, amount: 0 } : inView })}
    >
      {children}
    </Tag>
  );
}

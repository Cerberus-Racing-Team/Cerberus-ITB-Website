"use client";

import { m } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOut, inView } from "./presets";

type Line = { text: string; className?: string };

type LineRevealProps = {
  lines: Line[];
  /** Seconds before the first line. */
  delay?: number;
  onMount?: boolean;
};

/**
 * Headline lines that slide up from behind a mask, one after another: the "text coming in"
 * effect for page titles. Each line keeps its own colour class. The small vertical padding keeps
 * descenders and accents from being clipped by the mask.
 *
 * The scroll trigger sits on the mask, not on the moving text: while the text waits below the
 * mask it is fully clipped, so the browser reports it as 0% visible and it would never start.
 */
export function LineReveal({ lines, delay = 0, onMount = false }: LineRevealProps) {
  return (
    <>
      {lines.map((line, i) => (
        <m.span
          key={line.text}
          className="-my-[0.08em] block overflow-hidden py-[0.08em]"
          initial="hidden"
          {...(onMount ? { animate: "show" } : { whileInView: "show", viewport: inView })}
        >
          <m.span
            className={cn("block", line.className)}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.9, ease: easeOut, delay: delay + i * 0.12 } },
            }}
          >
            {line.text}
          </m.span>
        </m.span>
      ))}
    </>
  );
}

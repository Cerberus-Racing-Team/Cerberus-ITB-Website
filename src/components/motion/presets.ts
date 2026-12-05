import type { Transition, Variants } from "motion/react";

/** Fast start, long soft landing (an "ease out quint"): reads as confident rather than floaty. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = { duration: 0.7, ease: easeOut };

/** Scroll reveals start when a fifth of the element is visible, and play once. */
export const inView = { once: true, amount: 0.2 } as const;

/** Fade + rise, used by Reveal and StaggerItem. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

/** Parent of staggered children: each child starts `step` seconds after the previous one. */
export function staggerParent(step = 0.08, delay = 0): Variants {
  return { hidden: {}, show: { transition: { staggerChildren: step, delayChildren: delay } } };
}

/**
 * Hover for cards that are not links: a small lift and a warmer border, so the page feels alive
 * without suggesting a click target. Uses the CSS `translate` property, which does not clash with
 * Motion's inline `transform`.
 */
export const cardHover =
  "transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-yellow/45 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]";

/** Hover zoom for photos: put `group` on the frame and this on the image. */
export const photoHover = "transition-transform duration-700 ease-out group-hover:scale-[1.05]";

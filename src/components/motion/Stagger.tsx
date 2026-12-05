"use client";

import { m } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { fadeUp, inView, staggerParent } from "./presets";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
  /** Seconds between children. */
  step?: number;
  delay?: number;
  onMount?: boolean;
  "aria-label"?: string;
};

/**
 * A list whose StaggerItem children rise in one after another when the list scrolls into view.
 * Server-rendered children work: the variant names travel through React context.
 */
export function Stagger({ children, className, as = "div", step, delay, onMount = false, ...rest }: StaggerProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      variants={staggerParent(step, delay)}
      initial="hidden"
      {...(onMount ? { animate: "show" } : { whileInView: "show", viewport: inView })}
      {...rest}
    >
      {children}
    </Tag>
  );
}

type StaggerItemProps = Omit<ComponentProps<typeof m.li>, "variants"> & {
  as?: "div" | "li" | "span" | "p";
};

/** One child of Stagger. Accepts the usual element props (className, key, aria-*). */
export function StaggerItem({ as = "div", children, ...props }: StaggerItemProps) {
  const Tag = m[as] as typeof m.li;
  return (
    <Tag variants={fadeUp} {...props}>
      {children}
    </Tag>
  );
}

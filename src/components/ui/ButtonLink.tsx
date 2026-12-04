import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { ArrowRightIcon } from "./icons";

export type ButtonVariant = "primary" | "outline" | "outline-muted" | "outline-dark";

// Figma component "Button" (33:215): Primary, Outline, Outline Dark, each with a Hover state.
// outline-muted is the navbar's "Contact us" (same shape, 30% white border).
const variants: Record<ButtonVariant, string> = {
  primary: "bg-yellow text-navy hover:bg-amber hover:shadow-[0_6px_9px_rgba(252,216,22,0.35)]",
  outline: "border-[1.5px] border-white/50 text-white hover:border-white hover:bg-white/10",
  "outline-muted": "border-[1.5px] border-white/30 text-white hover:border-white hover:bg-white/10",
  "outline-dark": "border-[1.5px] border-navy text-navy hover:bg-navy hover:text-yellow",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};

/** Pill-shaped link with a trailing arrow. On hover the gap widens, as in the Figma hover state. */
export function ButtonLink({ variant = "primary", className, children, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "type-label inline-flex shrink-0 items-center gap-3.5 rounded-full py-4 pr-6 pl-7 whitespace-nowrap",
        "transition-[background-color,border-color,color,box-shadow,gap] duration-200 hover:gap-[18px]",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRightIcon className="size-4 shrink-0" />
    </Link>
  );
}

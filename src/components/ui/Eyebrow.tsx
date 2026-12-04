import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DashMark } from "./icons";

type EyebrowProps = {
  children: ReactNode;
  /** light: on navy backgrounds. dark: on yellow or white backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

/** Small uppercase label with the red dash in front. Figma component "Eyebrow" (33:224). */
export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "type-eyebrow flex items-center gap-3.5",
        tone === "light" ? "text-white/85" : "text-navy",
        className,
      )}
    >
      <DashMark className="h-1.5 w-11 shrink-0" />
      {children}
    </div>
  );
}

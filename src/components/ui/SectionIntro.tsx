import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionIntroProps = {
  eyebrow: string;
  /** Section title in Figma's "Tussilago Light / H2" style. Use <br /> for Figma's line breaks. */
  title: ReactNode;
  tone?: "light" | "dark";
  /** Heading level; sections under the page's h1 use h2. */
  as?: "h2" | "h3";
  className?: string;
};

/** Eyebrow + light display title that opens most content sections. Both rise in on scroll. */
export function SectionIntro({ eyebrow, title, tone = "light", as: Heading = "h2", className }: SectionIntroProps) {
  return (
    <Stagger step={0.12} className={cn("flex flex-col items-start gap-5 md:gap-6", className)}>
      <StaggerItem>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </StaggerItem>
      <StaggerItem>
        <Heading className={cn("type-accent-h2", tone === "light" ? "text-white" : "text-navy")}>{title}</Heading>
      </StaggerItem>
    </Stagger>
  );
}

import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { inkGlow } from "@/lib/glow";
import { DiagonalTile } from "./DiagonalTile";
import { EdgeFade } from "./EdgeFade";

/**
 * Dark closing band with a question and buttons. Figma: About "CTA" (38:585, mobile 175:1890).
 * The faint diagonal texture is Figma's 140 px tiled fill at 3%.
 */
export function CtaBand({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden py-16 md:py-[100px]" style={{ backgroundImage: inkGlow() }}>
      <DiagonalTile />
      <EdgeFade side="top" color="ink" />
      <div className="page-container relative flex flex-col items-center gap-6 text-center">
        <Reveal as="div">
          <h2 className="type-accent-h2 text-white">{title}</h2>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col items-center gap-4 sm:flex-row">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

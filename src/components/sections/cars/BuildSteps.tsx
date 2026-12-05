import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cardHover } from "@/components/motion/presets";
import { DiagonalTile } from "@/components/ui/DiagonalTile";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { buildSteps } from "@/content/cars";
import { cn } from "@/lib/cn";
import { inkGlow } from "@/lib/glow";

/** Figma: Cars "From CAD to Track" (38:834, mobile 174:2465). */
export function BuildSteps() {
  return (
    <section className="section-y relative overflow-hidden" style={{ backgroundImage: inkGlow(true) }}>
      <DiagonalTile />
      <EdgeFade side="top" color="ink" />
      <div className="page-container relative flex flex-col gap-10 md:gap-12">
        <SectionIntro eyebrow={buildSteps.eyebrow} title={buildSteps.title} />
        <Stagger as="ol" step={0.12} className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {buildSteps.steps.map((s) => (
            <StaggerItem as="li" key={s.number} className={cn("flex flex-col gap-4 rounded-[20px] border border-white/14 px-7 pt-7 pb-8", cardHover)}>
              <span aria-hidden="true" className="type-h2 text-yellow">
                {s.number}
              </span>
              <h3 className="type-h3 text-white">{s.title}</h3>
              <p className="type-small text-white/72">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

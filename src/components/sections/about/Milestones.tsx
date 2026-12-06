import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { milestones } from "@/content/about";
import { cn } from "@/lib/cn";
import { glowBlueRight } from "@/lib/glow";

/** Figma: About "Milestones" (38:542, mobile 175:1845). The current year is a yellow card. */
export function Milestones() {
  return (
    <section className="section-y relative overflow-hidden" style={{ backgroundImage: glowBlueRight }}>
      <BrandPattern
        name="contour-white"
        opacity={0.09}
        className="-top-[138px] -left-[356px] size-[1000px]"
        mask="radial-gradient(500px 500px at 500px 500px, #000, transparent)"
      />
      <EdgeFade side="top" />
      <EdgeFade side="bottom" color="ink" />

      <div className="page-container relative flex flex-col gap-10 md:gap-12">
        <SectionIntro eyebrow={milestones.eyebrow} title={milestones.title} />
        <Stagger as="ol" step={0.1}>
          {milestones.items.map((m) => (
            <StaggerItem
              as="li"
              key={m.year}
              className={cn(
                "flex flex-col gap-4 md:flex-row md:items-start md:gap-14",
                m.current
                  ? "mt-2 rounded-2xl bg-yellow p-5 text-navy md:p-8"
                  : "border-t border-white/12 py-6 md:py-8",
              )}
            >
              <p className={cn("type-h2 md:w-[180px] md:shrink-0", m.current ? "text-navy" : "text-red-light")}>{m.year}</p>
              <div className="flex flex-1 flex-col gap-2.5">
                <h3 className={cn("type-accent-h3", m.current ? "text-navy" : "text-white")}>{m.title}</h3>
                <p className={cn("type-body", m.current ? "text-navy/85" : "text-white/72")}>{m.text}</p>
              </div>
              <span
                className={cn(
                  "type-eyebrow rounded-full px-3.5 py-2 md:shrink-0",
                  m.current ? "bg-red text-white" : "bg-white/8 text-white",
                )}
              >
                {m.tag}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

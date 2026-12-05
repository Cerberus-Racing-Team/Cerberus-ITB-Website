import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cardHover } from "@/components/motion/presets";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { formulaStudent } from "@/content/home";
import { cn } from "@/lib/cn";
import { sectionGlow } from "@/lib/glow";

const glow = sectionGlow({
  maroon: { at: "90% 70%", alpha: 0.32 },
  blue: { at: "12% 40%", alpha: 0.85 },
});

/** Figma: Home "Formula Student" (37:342, mobile 174:1667). The two event groups of the competition. */
export function FormulaStudent() {
  return (
    <section className="relative overflow-hidden pt-20 pb-10 md:pt-[140px]" style={{ backgroundImage: glow }}>
      <BrandPattern
        name="contour-white"
        opacity={0.1}
        className="-top-10 -right-[200px] h-[450px] w-[500px] md:-top-[71px] md:right-auto md:left-[724px] md:h-[900px] md:w-[1000px]"
        mask="radial-gradient(closest-side, #000, transparent)"
      />
      <EdgeFade side="top" color="ink" />
      <EdgeFade side="bottom" />

      <div className="page-container relative flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-20">
        <div className="flex flex-col gap-5 md:gap-6 lg:w-[480px] lg:shrink-0">
          <SectionIntro
            eyebrow={formulaStudent.eyebrow}
            title={
              <>
                {formulaStudent.title[0]}
                <br />
                {formulaStudent.title[1]}
              </>
            }
          />
          <Reveal as="p" delay={0.2} className="type-body text-white/72">
            {formulaStudent.text}
          </Reveal>
        </div>

        <Stagger step={0.15} className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start md:gap-6">
          {formulaStudent.events.map((group) => (
            <StaggerItem
              key={group.title}
              className={cn(
                "flex flex-1 flex-col gap-[15px] rounded-[20px] border border-white/14 bg-navy p-[19px] md:gap-[18px] md:p-8",
                cardHover,
              )}
            >
              <h3 className="type-h3 text-yellow desktop:whitespace-nowrap">{group.title}</h3>
              <ul className="flex flex-col gap-[15px] md:gap-[18px]">
                {group.items.map((item) => (
                  <li key={item} className="type-body flex items-center gap-3 border-b border-white/14 pb-3.5 text-white">
                    <span aria-hidden="true" className="mx-0.5 size-2 shrink-0 rotate-45 bg-red" />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

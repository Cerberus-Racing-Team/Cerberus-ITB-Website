import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cardHover } from "@/components/motion/presets";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { journey } from "@/content/home";
import { cn } from "@/lib/cn";
import { sectionGlow } from "@/lib/glow";

const glow = sectionGlow({
  maroon: { at: "10% 70%", alpha: 0.22 },
  blue: { at: "88% 40%", alpha: 0.65 },
});

/** Figma: Home "Journey" (37:380, mobile 174:1707). Five years as cards; the current one is yellow. */
export function Journey() {
  return (
    <section className="relative overflow-hidden pt-10 pb-[70px] md:pt-20 md:pb-[140px]" style={{ backgroundImage: glow }}>
      <BrandPattern
        name="checker-fade-white"
        opacity={0.06}
        className="top-[184px] -left-[102px] h-[350px] w-[450px] md:top-[306px] md:-left-[378px] md:h-[700px] md:w-[900px]"
        mask="radial-gradient(closest-side, #000, transparent)"
      />
      <EdgeFade side="top" />
      <EdgeFade side="bottom" />

      <div className="page-container relative flex flex-col gap-[34px] md:gap-14">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow={journey.eyebrow}
            title={
              <>
                {journey.title[0]}
                <br />
                {journey.title[1]}
              </>
            }
          />
          <Reveal delay={0.25}>
            <ButtonLink href="/about" variant="outline-muted">
              Read our story
            </ButtonLink>
          </Reveal>
        </div>

        <Stagger as="ol" step={0.1} className="grid gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {journey.steps.map((step) => (
            <StaggerItem
              as="li"
              key={step.year}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border border-transparent px-6 pt-6 pb-[17px] md:gap-3.5 md:pb-7",
                step.current ? "bg-yellow text-navy" : "bg-blue/30 text-white",
                cardHover,
              )}
            >
              <span aria-hidden="true" className={cn("h-1 w-10", step.current ? "bg-navy" : "bg-red")} />
              <p className="type-h2">{step.year}</p>
              <h3 className={cn("type-nav", step.current ? "text-navy" : "text-yellow")}>{step.title}</h3>
              <p className={cn("type-small", step.current ? "text-navy/85" : "text-white/72")}>{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

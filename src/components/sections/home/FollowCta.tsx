import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { followCta } from "@/content/home";

/**
 * Yellow closing band of the Home page. Figma: "Follow CTA" (37:505, mobile 174:1786): checker
 * texture and a red Cerberus-leg shape bleeding off the right edge.
 */
export function FollowCta() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#fcd816_28%,#fbbb30_96%)] py-14 md:min-h-[560px] md:py-[113px]">
      <BrandPattern
        name="checker-navy"
        opacity={0.07}
        className="inset-0 md:inset-auto md:-top-[321px] md:left-[644px] md:h-[1188px] md:w-[1786px]"
      />
      {/* The red leg strides in from the right edge. */}
      <Reveal
        x={160}
        y={0}
        delay={0.2}
        className="pointer-events-none absolute top-[273px] left-[214px] h-[226px] w-[235px] md:top-[110px] md:left-auto md:-right-[120px] md:h-[537px] md:w-[560px] lg:right-auto lg:left-[1000px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector, nothing to optimise */}
        <img src="/images/brand/cerberus-leg.svg" alt="" aria-hidden="true" className="size-full opacity-35 md:opacity-100" />
      </Reveal>

      <div className="page-container relative flex flex-col items-start gap-6 md:gap-7">
        <Reveal y={12}>
          <Eyebrow tone="dark">{followCta.eyebrow}</Eyebrow>
        </Reveal>
        <h2 className="type-h1">
          <LineReveal
            delay={0.1}
            lines={[
              { text: followCta.title[0], className: "text-navy" },
              { text: followCta.title[1], className: "text-red" },
            ]}
          />
        </h2>
        <Reveal as="p" delay={0.35} className="type-lead max-w-[560px] text-navy/85">
          {followCta.lead}
        </Reveal>
        <Reveal delay={0.5} className="flex flex-wrap gap-3 md:gap-4">
          <ButtonLink href="/gallery" variant="outline-dark">
            See the gallery
          </ButtonLink>
          <ButtonLink href="/cars" variant="outline-dark">
            Explore the cars
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

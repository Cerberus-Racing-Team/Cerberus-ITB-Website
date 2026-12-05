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
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector, nothing to optimise */}
      <img
        src="/images/brand/cerberus-leg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[273px] left-[214px] h-[226px] w-[235px] opacity-35 md:top-[110px] md:left-auto md:-right-[120px] md:h-[537px] md:w-[560px] md:opacity-100 lg:right-auto lg:left-[1000px]"
      />

      <div className="page-container relative flex flex-col items-start gap-6 md:gap-7">
        <Eyebrow tone="dark">{followCta.eyebrow}</Eyebrow>
        <h2 className="type-h1">
          <span className="block text-navy">{followCta.title[0]}</span>
          <span className="block text-red">{followCta.title[1]}</span>
        </h2>
        <p className="type-lead max-w-[560px] text-navy/85">{followCta.lead}</p>
        <div className="flex flex-wrap gap-3 md:gap-4">
          <ButtonLink href="/gallery" variant="outline-dark">
            See the gallery
          </ButtonLink>
          <ButtonLink href="/cars" variant="outline-dark">
            Explore the cars
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

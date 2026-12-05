import { Reveal } from "@/components/motion/Reveal";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { socials } from "@/content/site";

const instagram = socials.find((s) => s.id === "instagram")?.href ?? "https://www.instagram.com/cerberusracingitb";

/** Yellow band under every gallery page. Figma: "Instagram CTA" (39:1264, mobile 177:2302). */
export function InstagramCta() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#fcd816_28%,#fbbb30_96%)] py-14 md:min-h-[380px] md:py-[107px]">
      <BrandPattern
        name="checker-navy"
        opacity={0.07}
        className="inset-0 md:inset-auto md:-top-[390px] md:left-[783px] md:h-[1140px] md:w-[1710px]"
      />
      <div className="page-container relative flex flex-col items-start gap-[17px] md:gap-5">
        <Reveal y={12}>
          <Eyebrow tone="dark">Follow the pack</Eyebrow>
        </Reveal>
        <Reveal
          as="p"
          x={-60}
          y={0}
          delay={0.1}
          className="font-display text-[20px] leading-[1.05] font-bold tracking-[-0.01em] break-all text-navy uppercase md:text-[56px]"
        >
          @cerberusracingitb
        </Reveal>
        <Reveal delay={0.3}>
          <ButtonLink href={instagram} target="_blank" rel="noopener noreferrer" variant="outline-dark">
            Follow on Instagram
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

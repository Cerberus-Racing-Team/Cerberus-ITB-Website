import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cardHover } from "@/components/motion/presets";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { values } from "@/content/about";
import { cn } from "@/lib/cn";
import { glowBlueLeft } from "@/lib/glow";

/** Figma: About "Vision Mission Values" (38:522, mobile 175:1823). */
export function Values() {
  return (
    <section className="section-y relative overflow-hidden" style={{ backgroundImage: glowBlueLeft }}>
      <BrandPattern
        name="checker-fade-white"
        opacity={0.09}
        className="-top-[180px] -right-[320px] h-[620px] w-[900px]"
        mask="radial-gradient(540px 372px at 675px 186px, #000, transparent)"
      />
      <Image
        src="/images/brand/logo-white-outline.webp"
        alt=""
        width={240}
        height={264}
        className="pointer-events-none absolute top-[39px] right-[140px] hidden h-[264px] w-[240px] rotate-8 object-contain opacity-5 md:block"
      />
      <EdgeFade side="bottom" />

      <div className="page-container relative flex flex-col gap-10 md:gap-14">
        <SectionIntro eyebrow={values.eyebrow} title={values.title} />
        <Stagger as="ul" step={0.12} className="grid gap-5 md:grid-cols-3 md:gap-6">
          {values.cards.map((card) => (
            <StaggerItem
              as="li"
              key={card.title}
              className={cn(
                "flex flex-col gap-5 rounded-[20px] border border-white/14 bg-blue/30 px-7 pt-8 pb-9 md:px-9 md:pt-9 md:pb-10",
                cardHover,
              )}
            >
              <span aria-hidden="true" className="type-h1 text-red">
                {card.numeral}
              </span>
              <h3 className="type-h3 text-yellow">{card.title}</h3>
              <p className="type-body text-white/72">{card.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

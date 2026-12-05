import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cardHover, photoHover } from "@/components/motion/presets";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { homeValues } from "@/content/home";
import { cn } from "@/lib/cn";
import { glowBlueLeft } from "@/lib/glow";

/** Figma: Home "Values" (36:281, mobile 174:1625). Three photo cards with the value at the bottom. */
export function HomeValues() {
  return (
    <section className="relative overflow-hidden pt-10 pb-[70px] md:pt-12 md:pb-[140px]" style={{ backgroundImage: glowBlueLeft }}>
      <EdgeFade side="top" />

      <div className="page-container relative flex flex-col gap-[34px] md:gap-14">
        <Stagger step={0.1} className="flex flex-col items-start gap-6 md:gap-7">
          <StaggerItem>
            <Eyebrow>{homeValues.eyebrow}</Eyebrow>
          </StaggerItem>
          <StaggerItem>
            <h2 className="type-accent-display text-white">
              {homeValues.title[0]}
              <br />
              {homeValues.title[1]}
            </h2>
          </StaggerItem>
          <StaggerItem as="p" className="type-lead max-w-[780px] text-white/72">
            {homeValues.lead}
          </StaggerItem>
          <StaggerItem>
            <ButtonLink href="/about" variant="outline-muted">
              Discover Cerberus
            </ButtonLink>
          </StaggerItem>
        </Stagger>

        <Stagger as="ul" step={0.12} className="grid gap-4 md:grid-cols-3 md:gap-6">
          {homeValues.cards.map((card) => (
            <StaggerItem
              as="li"
              key={card.title}
              className={cn(
                "group relative flex h-[374px] flex-col justify-end overflow-hidden rounded-[20px] border border-white/14 bg-blue/30 md:h-[520px]",
                cardHover,
              )}
            >
              <Image src={card.photo} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className={cn("object-cover", photoHover)} />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent from-35% to-navy/95" />
              <div className="relative flex flex-col gap-3 px-7 pb-[27px]">
                <h3 className="type-accent-h3 text-white">{card.title}</h3>
                <p className="type-small text-white/85">{card.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

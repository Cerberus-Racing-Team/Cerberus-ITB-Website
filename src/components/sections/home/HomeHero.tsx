import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { homeHero } from "@/content/home";

/**
 * Full-height banner of the Home page. Figma: "Hero" (36:218, 1440×900; mobile 174:1603, 390×648).
 * Same overlay stack as PageHero, but taller, with the display headline and the season facts.
 */
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image src="/images/banners/home.webp" alt="" fill preload sizes="100vw" className="-z-10 object-cover object-bottom" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/35 via-navy/70 via-45% to-navy/92 md:hidden" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/92 via-navy/35 via-40% to-navy/10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-60% to-navy" />
      <Image
        src="/images/brand/contour-white.webp"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-[0.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[156px] bg-linear-to-b from-transparent via-navy/45 to-navy md:h-[260px]"
      />

      <div className="page-container relative flex flex-col gap-8 pt-[120px] pb-16 md:min-h-[900px] md:pt-[324px] md:pb-[120px]">
        <div className="flex flex-col items-start gap-6 md:gap-7">
          <Eyebrow>{homeHero.eyebrow}</Eyebrow>
          <h1 className="type-display">
            <span className="block text-white">{homeHero.title[0]}</span>
            <span className="block text-yellow">{homeHero.title[1]}</span>
          </h1>
          <p className="type-lead max-w-[560px] text-white/72">{homeHero.lead}</p>
          <div className="flex flex-wrap gap-3 md:gap-4">
            <ButtonLink href="/cars">Explore the cars</ButtonLink>
            <ButtonLink href="/team" variant="outline-muted">
              Meet the team
            </ButtonLink>
          </div>
        </div>

        <dl className="flex gap-10 lg:absolute lg:right-10 lg:bottom-[124px] desktop:right-[120px]">
          {homeHero.meta.map((m) => (
            <div key={m.label} className="flex flex-col-reverse gap-[5px]">
              <dt className="type-eyebrow text-white/55">{m.label}</dt>
              <dd className="type-h3 text-white">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

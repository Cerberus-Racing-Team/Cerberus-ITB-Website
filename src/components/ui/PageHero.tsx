import Image from "next/image";
import type { ReactNode } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "./Eyebrow";

type PageHeroProps = {
  /** Banner in public/images/banners/. */
  image: string;
  /** Usually a <Breadcrumb>; shown after the red dash. */
  eyebrow: ReactNode;
  /** First line in white, second line in yellow, as in every Figma page hero. */
  title: [string, string];
  lead?: string;
  /** Buttons under the lead. */
  children?: ReactNode;
};

/**
 * Banner hero at the top of each page. Figma: About "Hero" (38:437, 1440×640) and its mobile
 * version (175:1784, 390×445). The navbar sits on top of it.
 */
export function PageHero({ image, eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Parallax className="-z-10">
        <Image src={image} alt="" fill preload sizes="100vw" className="object-cover" />
      </Parallax>
      {/* Overlays, back to front, as layered in Figma. The first one only exists on mobile. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/35 via-navy/70 via-45% to-navy/92 md:hidden" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/40 via-40% to-navy/20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-55% to-navy" />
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

      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-5 px-5 pt-[120px] pb-16 md:min-h-[640px] md:gap-6 md:px-10 md:pt-[233px] md:pb-24 desktop:px-[120px]">
        <Reveal onMount y={12} delay={0.05}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <h1 className="type-h1">
          <LineReveal
            onMount
            delay={0.15}
            lines={[
              { text: title[0], className: "text-white" },
              { text: title[1], className: "text-yellow" },
            ]}
          />
        </h1>
        {lead && (
          <Reveal onMount as="p" delay={0.45} className="type-lead max-w-[600px] text-white/72">
            {lead}
          </Reveal>
        )}
        {children && (
          <Reveal onMount delay={0.6} className="flex flex-wrap gap-4 pt-2">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}

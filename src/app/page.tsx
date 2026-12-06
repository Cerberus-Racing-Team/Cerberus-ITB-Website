import type { Metadata } from "next";
import { FeaturedCar } from "@/components/sections/home/FeaturedCar";
import { FollowCta } from "@/components/sections/home/FollowCta";
import { FormulaStudent } from "@/components/sections/home/FormulaStudent";
import { GalleryTeaser } from "@/components/sections/home/GalleryTeaser";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomeValues } from "@/components/sections/home/HomeValues";
import { Journey } from "@/components/sections/home/Journey";
import { Partners } from "@/components/sections/home/Partners";
import { StatList } from "@/components/ui/StatList";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { homeStats } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

/** Figma: Home (desktop 36:217, mobile 174:1602). */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeValues />
      <StatList stats={homeStats} label="Cerberus in numbers" padding="py-14 md:py-[106px]" />
      <FeaturedCar />
      {/* Overlaps Featured Car's bottom edge and Formula Student's top, as in Figma (desktop y 3190, mobile y 3673). */}
      <TapeDivider className="z-10 -mt-[82px] -mb-[28px] md:-mt-[65px] md:-mb-[65px]" />
      <FormulaStudent />
      <Journey />
      <GalleryTeaser />
      <Partners />
      <FollowCta />
    </>
  );
}

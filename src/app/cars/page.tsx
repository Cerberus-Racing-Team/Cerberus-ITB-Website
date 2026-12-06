import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BuildSteps } from "@/components/sections/cars/BuildSteps";
import { CarShowcase } from "@/components/sections/cars/CarShowcase";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/PageHero";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { cars, carsHero } from "@/content/cars";

export const metadata: Metadata = pageMetadata({ title: "Cars", description: carsHero.lead, path: "/cars" });

/** Figma: Cars (desktop 38:639, mobile 174:2307). */
export default function CarsPage() {
  const [current, previous] = cars;
  return (
    <>
      <PageHero
        image="/images/banners/cars.webp"
        eyebrow={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Cars", href: "/cars" },
            ]}
          />
        }
        title={carsHero.title}
        lead={carsHero.lead}
      />
      {/* Tape at y 575 of a 640 hero (mobile: 342 of 391). */}
      <TapeDivider className="z-10 -mt-[49px] -mb-[61px] md:-mt-[65px] md:-mb-[65px]" />
      <CarShowcase car={current} />
      {/* Tape between the cars, overlapping the second car's top padding. */}
      <TapeDivider className="z-10 -mt-[35px] -mb-[75px] md:-mt-[35px] md:-mb-[95px]" />
      <CarShowcase car={previous} strongGlow className="pt-28 md:pt-[160px]" />
      <BuildSteps />
    </>
  );
}

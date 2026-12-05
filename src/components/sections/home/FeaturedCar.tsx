import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DiagonalTile } from "@/components/ui/DiagonalTile";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SlashesMark } from "@/components/ui/icons";
import { getCar } from "@/content/cars";
import { featuredCar } from "@/content/home";
import { inkGlow } from "@/lib/glow";

/** Figma: Home "Featured Car" (37:305, mobile 174:1643). Newest car, four specs and a photo. */
export function FeaturedCar() {
  const car = getCar("crt-02");
  const specs = featuredCar.specLabels.map((label) => {
    const spec = car.specs.find((s) => s.label === label);
    if (!spec) throw new Error(`CRT-02 has no "${label}" spec`);
    return spec;
  });

  return (
    <section
      aria-labelledby="featured-car-name"
      className="relative overflow-hidden py-[70px] md:py-[140px]"
      style={{ backgroundImage: inkGlow(true) }}
    >
      <DiagonalTile />
      <EdgeFade side="bottom" color="ink" />

      <div className="page-container relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
        <Stagger step={0.09} className="flex flex-1 flex-col items-start gap-5 md:gap-6">
          <StaggerItem>
            <Eyebrow>{featuredCar.eyebrow}</Eyebrow>
          </StaggerItem>
          <StaggerItem>
            <h2 id="featured-car-name" className="type-display text-white">
              {car.name}
            </h2>
          </StaggerItem>
          <StaggerItem as="p" className="type-accent-h3 text-yellow">
            {car.tagline}
          </StaggerItem>
          <StaggerItem as="p" className="type-body text-white/72">
            {car.description}
          </StaggerItem>
          <StaggerItem className="w-full">
            <dl className="grid w-full gap-4 sm:grid-cols-2 sm:gap-x-6 md:gap-y-5">
              {specs.map((s) => (
                <div key={s.label} className="flex flex-col gap-1.5 border-l-[3px] border-red py-1 pl-[18px]">
                  <dt className="type-eyebrow text-white/55">{s.label}</dt>
                  <dd className="type-h3 text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
          <StaggerItem>
            <ButtonLink href="/cars">View all cars</ButtonLink>
          </StaggerItem>
        </Stagger>

        <div className="relative h-[316px] lg:h-[560px] lg:w-[620px] lg:shrink-0">
          <WipeReveal className="group size-full overflow-hidden">
            <Image
              src={featuredCar.photo}
              alt={featuredCar.photoAlt}
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </WipeReveal>
          <Reveal delay={0.7} y={0} className="pointer-events-none absolute inset-0">
            <span aria-hidden="true" className="absolute -top-4 -left-4 size-7 border-t-2 border-l-2 border-yellow" />
            <span aria-hidden="true" className="absolute -right-4 -bottom-4 size-7 border-r-2 border-b-2 border-yellow" />
            <SlashesMark className="absolute -top-[34px] -right-1 h-6 w-[70px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { photoHover } from "@/components/motion/presets";
import { CarViewerLazy } from "@/components/three/CarViewerLazy";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RotateIcon, SlashesMark } from "@/components/ui/icons";
import type { Car } from "@/content/cars";
import { cn } from "@/lib/cn";
import { sectionGlow } from "@/lib/glow";

// Radial blue "studio" behind the model, as in Figma's "3D model viewer" frame.
const viewerBackground =
  "radial-gradient(ellipse 50% 60% at 50% 45%, rgb(53,103,201), rgba(29,74,163,0.7) 55%, rgba(18,58,140,0)), linear-gradient(rgb(18,58,140), rgb(18,58,140))";

/** Yellow-bordered card with the interactive model. Figma: "3D model viewer" (38:693). */
function ViewerCard({ car }: { car: Car }) {
  return (
    <div
      className="relative h-[260px] overflow-hidden rounded-[28px] border-2 border-yellow/90 shadow-[0_0_60px_rgba(46,91,208,0.35)] md:h-[560px]"
      style={{ backgroundImage: viewerBackground }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 -bottom-3 font-display text-[96px] leading-none font-bold tracking-[-0.01em] text-transparent [-webkit-text-stroke:1.5px_rgba(252,216,22,0.45)] md:right-[42px] md:-bottom-7 md:text-[180px]"
      >
        {car.number}
      </span>

      <div className="absolute inset-0">
        <CarViewerLazy car={car} className="size-full" />
      </div>

      {/* Decorations sit above the canvas but let drags through. */}
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute top-4 left-4 size-7 border-t-2 border-l-2 border-yellow" />
        <span className="absolute right-5 bottom-5 size-7 border-r-2 border-b-2 border-yellow" />
        <p className="type-eyebrow absolute top-[26px] left-[26px] px-4 py-2.5 text-yellow">{car.season}</p>
        <SlashesMark className="absolute top-[26px] right-[26px] h-6 w-[70px] md:top-auto md:right-auto md:bottom-8 md:left-7" />
        <p className="type-small absolute bottom-[26px] left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-navy/70 py-2.5 pr-[18px] pl-4 whitespace-nowrap text-white/85">
          <RotateIcon className="size-[18px]" />
          Drag to rotate
        </p>
      </div>
    </div>
  );
}

function SpecList({ car }: { car: Car }) {
  return (
    <Stagger as="dl" step={0.07} className="grid flex-1 gap-y-5 md:grid-cols-2 md:gap-x-8 md:gap-y-7">
      {car.specs.map((s) => (
        <StaggerItem key={s.label} className="flex flex-col gap-1.5 border-l-[3px] border-red py-1 pl-[18px]">
          <dt className="type-eyebrow text-white/55">{s.label}</dt>
          <dd className="type-h3 text-white">{s.value}</dd>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Three close-up photos. Figma: "CRT-02 Details" (38:750, mobile 174:2370). */
function DetailShots({ car }: { car: Car }) {
  return (
    <Stagger as="ul" step={0.12} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
      {car.details.map((d, i) => (
        <StaggerItem
          as="li"
          key={d.src}
          className={cn(
            "group relative overflow-hidden rounded-[20px] md:h-[300px]",
            i === 0 ? "col-span-2 h-[275px] md:col-span-1" : "h-[130px]",
          )}
        >
          <Image
            src={d.src}
            alt={d.alt}
            fill
            sizes="(min-width: 768px) 400px, 100vw"
            className={cn("object-cover", photoHover)}
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-navy/92" />
          <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 md:bottom-[22px] md:left-[22px]">
            <span className="type-eyebrow text-yellow">Detail {String(i + 1).padStart(2, "0")}</span>
            <span className="type-body text-white">{d.label}</span>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

type CarShowcaseProps = {
  car: Car;
  /** Extra top padding when a tape divider overlaps the section's top edge. */
  className?: string;
  /** Stronger glows for the second car, as in Figma. */
  strongGlow?: boolean;
};

/**
 * One car: viewer card, name, tagline, tags, description and specs, then three detail photos.
 * Figma: "Car / CRT-02" (38:687) + "CRT-02 Details" (38:750), and the same for CRT-01.
 */
export function CarShowcase({ car, className, strongGlow }: CarShowcaseProps) {
  const glow = sectionGlow({
    maroon: { at: "90% 70%", alpha: strongGlow ? 0.32 : 0.22 },
    blue: { at: "12% 40%", alpha: strongGlow ? 0.85 : 0.65 },
  });
  const detailsGlow = sectionGlow({
    maroon: { at: "10% 70%", alpha: 0.22 },
    blue: { at: "88% 40%", alpha: 0.65 },
  });

  return (
    <>
      <section
        aria-labelledby={`${car.id}-name`}
        className={cn("relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16", className)}
        style={{ backgroundImage: glow }}
      >
        <EdgeFade side="top" />
        <EdgeFade side="bottom" />
        <div className="page-container relative flex flex-col gap-10 md:gap-12">
          <Reveal>
            <ViewerCard car={car} />
          </Reveal>
          <div className="flex flex-col gap-10 md:flex-row md:gap-20">
            <Stagger step={0.09} className="flex flex-col items-start gap-5 md:w-[460px] md:shrink-0">
              <StaggerItem>
                <Eyebrow>{car.eyebrow}</Eyebrow>
              </StaggerItem>
              <StaggerItem>
                <h2 id={`${car.id}-name`} className="type-h1 text-white">
                  {car.name}
                </h2>
              </StaggerItem>
              <StaggerItem as="p" className="type-accent-h3 text-yellow">
                {car.tagline}
              </StaggerItem>
              <StaggerItem>
                <ul className="flex flex-wrap gap-2.5">
                  {car.tags.map((t) => (
                    <li key={t} className="type-eyebrow rounded-full border border-white/30 px-4 py-[9px] text-white">
                      {t}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
              <StaggerItem as="p" className="type-body text-white/72">
                {car.description}
              </StaggerItem>
            </Stagger>
            <SpecList car={car} />
          </div>
        </div>
      </section>

      <section aria-label={`${car.name} details`} className="relative overflow-hidden pb-16 md:pb-[100px]" style={{ backgroundImage: detailsGlow }}>
        <EdgeFade side="top" />
        <EdgeFade side="bottom" />
        <div className="page-container relative">
          <DetailShots car={car} />
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { photoHover } from "@/components/motion/presets";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { galleryTeaser } from "@/content/home";
import { cn } from "@/lib/cn";
import { glowBlueLeft } from "@/lib/glow";

/** Figma: Home "Gallery Teaser" (37:418, mobile 174:1744). One large photo and a 2×2 grid. */
export function GalleryTeaser() {
  const [large, ...small] = galleryTeaser.photos;

  return (
    <section className="relative overflow-hidden pt-10 pb-[70px] md:pt-0 md:pb-[140px]" style={{ backgroundImage: glowBlueLeft }}>
      <EdgeFade side="top" />
      <EdgeFade side="bottom" />

      <div className="page-container relative flex flex-col gap-[34px] md:gap-14">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionIntro eyebrow={galleryTeaser.eyebrow} title={galleryTeaser.title} />
          <Reveal delay={0.25}>
            <ButtonLink href="/gallery" variant="outline-muted">
              Open gallery
            </ButtonLink>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:h-[520px] lg:flex-row lg:gap-5">
          <Reveal className="group relative h-[284px] overflow-hidden rounded-[20px] md:h-[440px] lg:h-auto lg:w-[640px] lg:shrink-0">
            <Image src={large.src} alt={large.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className={cn("object-cover", photoHover)} />
          </Reveal>
          <Stagger as="ul" step={0.1} delay={0.15} className="grid flex-1 grid-cols-2 grid-rows-2 gap-3 md:gap-5">
            {small.map((photo) => (
              <StaggerItem as="li" key={photo.src} className="group relative h-[162px] overflow-hidden rounded-[20px] md:h-[260px] lg:h-auto">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 270px, 50vw" className={cn("object-cover", photoHover)} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { CornerBracket } from "@/components/ui/icons";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { story } from "@/content/about";
import { glowBlueLeft } from "@/lib/glow";

/** Figma: About "Our Story" (38:484, mobile 175:1796). */
export function OurStory() {
  return (
    <section className="section-y relative overflow-hidden" style={{ backgroundImage: glowBlueLeft }}>
      <BrandPattern
        name="diagonal-white"
        opacity={0.08}
        className="top-[480px] -left-[260px] h-[560px] w-[1000px]"
        mask="radial-gradient(600px 336px at 300px 392px, #000, transparent)"
      />
      {/* Checker tile and yellow corner bracket, top right. */}
      <div
        aria-hidden="true"
        className="absolute top-[104px] -right-5 h-[220px] w-[260px] rounded-[20px] bg-[url(/images/brand/checker-white.webp)] bg-[length:1379px_917px] bg-[position:-22px_-18px] opacity-10"
      />
      <CornerBracket className="absolute top-[104px] right-5 size-14" />
      <EdgeFade side="top" />

      <div className="page-container relative flex flex-col gap-12 md:flex-row md:items-center md:gap-20">
        <div className="flex flex-1 flex-col gap-6">
          <SectionIntro
            eyebrow={story.eyebrow}
            title={
              <>
                {story.title[0]}
                <br />
                {story.title[1]}
              </>
            }
          />
          {story.paragraphs.map((p) => (
            <p key={p} className="type-body text-white/72">
              {p}
            </p>
          ))}
        </div>

        <div className="relative shrink-0 md:w-[560px]">
          <div className="relative aspect-[350/360] overflow-hidden rounded-3xl md:aspect-auto md:h-[640px]">
            <Image
              src={story.photo}
              alt={story.photoAlt}
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-3 left-3 flex flex-col gap-1 rounded-2xl bg-[radial-gradient(ellipse_at_center,#fcd816_28%,#fbbb30_96%)] px-7 py-[22px] text-navy uppercase md:bottom-10 md:-left-10">
            <span className="type-h2">{story.badge.value}</span>
            <span className="type-eyebrow">{story.badge.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

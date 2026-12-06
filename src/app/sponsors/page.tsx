import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { PageHero } from "@/components/ui/PageHero";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { SponsorGrid } from "@/components/ui/SponsorGrid";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { sponsorsHero } from "@/content/sponsors";
import { glowBlueLeft } from "@/lib/glow";

export const metadata: Metadata = pageMetadata({ title: "Sponsors", description: sponsorsHero.lead, path: "/sponsors" });

/**
 * Figma: Sponsors (desktop 40:1108, mobile 176:2205). The "Why Partner" section in the desktop
 * frame is hidden in Figma and absent on mobile, so it is not built.
 */
export default function SponsorsPage() {
  return (
    <>
      <PageHero
        image="/images/banners/sponsors.webp"
        eyebrow={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Sponsors", href: "/sponsors" },
            ]}
          />
        }
        title={sponsorsHero.title}
        lead={sponsorsHero.lead}
      />
      <TapeDivider className="z-10 -mt-[49px] -mb-[61px] md:-mt-[65px] md:-mb-[65px]" />

      {/* Figma "Current Partners" (40:1156). */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-24 md:pb-[120px]" style={{ backgroundImage: glowBlueLeft }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[305px] -right-[378px] h-[800px] w-[900px] bg-[url(/images/brand/diagonal-white.webp)] bg-[length:50px_50px] opacity-5 [mask-image:radial-gradient(540px_480px_at_450px_400px,#000,transparent)]"
        />
        <EdgeFade side="top" />
        <div className="page-container relative flex flex-col gap-10 md:gap-12">
          <SectionIntro eyebrow="Current partners" title="Our beloved sponsors." />
          <SponsorGrid />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Milestones } from "@/components/sections/about/Milestones";
import { OurStory } from "@/components/sections/about/OurStory";
import { Values } from "@/components/sections/about/Values";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { StatList } from "@/components/ui/StatList";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { achievements, aboutHero } from "@/content/about";

export const metadata: Metadata = pageMetadata({ title: "About", description: aboutHero.lead, path: "/about" });

/** Figma: About (desktop 38:436, mobile 175:1783). */
export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/banners/about.webp"
        eyebrow={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
            ]}
          />
        }
        title={aboutHero.title}
        lead={aboutHero.lead}
      />
      {/* Overlaps the hero's bottom edge and the next section's top, as in Figma (tape at y 597 of a 640 hero). */}
      <TapeDivider className="z-10 -mt-[49px] -mb-[61px] md:-mt-[43px] md:-mb-[87px]" />
      <OurStory />
      <StatList stats={achievements} label="Achievements" />
      <Values />
      <Milestones />
      <CtaBand title="Want to know more about us?">
        <ButtonLink href="/team">Meet the team</ButtonLink>
        <ButtonLink href="/contact" variant="outline-muted">
          Contact us
        </ButtonLink>
      </CtaBand>
    </>
  );
}

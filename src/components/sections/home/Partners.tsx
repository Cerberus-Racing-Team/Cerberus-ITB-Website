import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { SponsorGrid } from "@/components/ui/SponsorGrid";
import { glowBlueRight } from "@/lib/glow";

/** Figma: Home "Partners" (37:474, mobile 174:1766). */
export function Partners() {
  return (
    <section className="relative overflow-hidden py-[50px] md:py-[100px]" style={{ backgroundImage: glowBlueRight }}>
      <EdgeFade side="top" />

      <div className="page-container relative flex flex-col gap-[29px] md:gap-12">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            eyebrow="Our partners"
            title={
              <>
                Powered by people
                <br />
                who believe in us.
              </>
            }
          />
          <Reveal delay={0.25}>
            <ButtonLink href="/sponsors" variant="outline-muted">
              All sponsors
            </ButtonLink>
          </Reveal>
        </div>
        <SponsorGrid compact />
      </div>
    </section>
  );
}

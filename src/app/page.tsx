import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { site } from "@/content/site";

// Placeholder until the Home page from Figma (36:217) is built in Fase 2.
export default function Home() {
  return (
    <>
      <PageHero
        image="/images/banners/home.webp"
        eyebrow="Website in progress"
        title={["Strength, Resilience,", "and Unity."]}
        lead={site.description}
      >
        <ButtonLink href="/cars">Explore the cars</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact us
        </ButtonLink>
      </PageHero>
      <TapeDivider className="-mt-[49px] md:-mt-[43px]" />
    </>
  );
}

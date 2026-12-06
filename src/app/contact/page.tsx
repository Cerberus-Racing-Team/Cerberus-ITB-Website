import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Faq, ReachUs, Visit } from "@/components/sections/contact/ContactSections";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/PageHero";
import { TapeDivider } from "@/components/ui/TapeDivider";
import { contactHero } from "@/content/contact";

export const metadata: Metadata = pageMetadata({ title: "Contact", description: contactHero.lead, path: "/contact" });

/** Figma: Contact (desktop 40:1328, mobile 176:2405). */
export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/banners/contact.webp"
        eyebrow={
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Contact", href: "/contact" },
            ]}
          />
        }
        title={contactHero.title}
        lead={contactHero.lead}
      />
      <TapeDivider className="z-10 -mt-[49px] -mb-[61px] md:-mt-[65px] md:-mb-[65px]" />
      <ReachUs form={<ContactForm />} />
      <Visit />
      <Faq />
    </>
  );
}

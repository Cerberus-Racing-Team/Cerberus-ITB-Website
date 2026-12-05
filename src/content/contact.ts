// Copy from the Figma Contact page (desktop 40:1328, mobile 176:2405).
import { site, socials } from "./site";

export const contactHero = {
  title: ["Run with", "the hounds."] as [string, string],
  lead: "Students, media, fellow teams or curious fans: whatever brings you here, drop us a line and we'll get back to you.",
};

export type Channel = { label: string; value: string; href: string | null };

const socialHref = (id: string) => socials.find((s) => s.id === id)?.href ?? null;

/** "How to reach us" cards. LinkedIn and YouTube have no URL in Figma yet, so they are not links. */
export const channels: Channel[] = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Instagram", value: "@cerberusracingitb", href: socialHref("instagram") },
  { label: "LinkedIn", value: "Cerberus Racing Team ITB FSAE", href: socialHref("linkedin") },
  { label: "TikTok", value: "@cerberusracingitb", href: socialHref("tiktok") },
  { label: "YouTube", value: "Cerberus Racing Team ITB", href: socialHref("youtube") },
];

export const visit = {
  eyebrow: "Pay us a visit",
  title: "The garage.",
  place: "Kampus ITB Ganesha",
  text: "Our garage sits on Ganesha campus, tucked behind the Mechanical Engineering workshop. Drop in during visiting hours to see the cars up close.",
  // The team's own pin (user, 2026-12-05). It resolves to the "Institut Teknologi Bandung" place
  // at -6.8903617, 107.6101912; the embed uses those coordinates so it shows that one pin only,
  // not a search with several results.
  mapsUrl: "https://maps.app.goo.gl/VP18k3skXtEfqTY58",
  embedUrl: "https://www.google.com/maps?q=-6.8903617,107.6101912&z=17&output=embed",
};

export const faq = {
  eyebrow: "FAQ",
  title: "Quick answers.",
  items: [
    {
      question: "What does Cerberus do?",
      answer:
        "We design, build and race Formula Student cars at ITB, from the first CAD sketch to competition day.",
    },
    {
      // Placeholder answer: Figma shows this item collapsed, without text.
      question: "Where can I follow the team?",
      answer: "On Instagram and TikTok at @cerberusracingitb, where we post builds, test days and competitions.",
    },
    {
      // Placeholder answer, based on the "Pay us a visit" copy.
      question: "Can I visit the workshop?",
      answer:
        "Yes. Our garage is on Ganesha campus, behind the Mechanical Engineering workshop. Drop in during visiting hours, or email us first to make sure someone is there.",
    },
  ],
};

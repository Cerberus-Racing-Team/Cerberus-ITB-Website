// Copy taken from the Figma design (desktop page 22:202, mobile page 167:1451). Keep wording in sync with Figma.

export const site = {
  name: "Cerberus Racing Team ITB",
  shortName: "Cerberus",
  tagline: "Strength, Resilience, and Unity.",
  description:
    "Cerberus Racing Team ITB is a student-led Formula SAE team from Institut Teknologi Bandung. Endless Innovation since 2020.",
  email: "cerberusracingitb@gmail.com",
  address: ["Kampus ITB Ganesha, Bandung", "Jawa Barat, Indonesia"],
  copyright: "© 2026 Cerberus Racing Team ITB",
  motto: "Endless · Innovation",
} as const;

export type NavItem = { label: string; href: string };

export const contactLink: NavItem = { label: "Contact", href: "/contact" };

/** Desktop navbar links. Contact is the navbar's call-to-action button instead. */
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Cars", href: "/cars" },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Sponsors", href: "/sponsors" },
];

/** Footer "Explore" column and the mobile menu: every page, Contact included. */
export const allPages: NavItem[] = [...nav, contactLink];

export type SocialLink = {
  id: "tiktok" | "linkedin" | "youtube" | "instagram";
  label: string;
  /** null until the team has the account; such links are not rendered. */
  href: string | null;
};

export const socials: SocialLink[] = [
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@cerberusracingitb" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/cerberusracingitb/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@cerberusracingteamitb2419" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/cerberusracingitb" },
];

/** True for the current page and for pages nested under a section (e.g. /gallery/ohu under /gallery). */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

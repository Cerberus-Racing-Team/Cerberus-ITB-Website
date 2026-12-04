// Copy taken from the Figma design (desktop page 22:202). Keep wording in sync with Figma.

export const site = {
  name: "Cerberus Racing Team ITB",
  shortName: "Cerberus",
  tagline: "Strength, Resilience, and Unity.",
  description:
    "Cerberus Racing Team ITB is a student-led Formula SAE team from Institut Teknologi Bandung. Endless Innovation since 2020.",
  email: "cerberusracingitb@gmail.com",
  address: ["Kampus ITB Ganesha, Bandung", "Jawa Barat, Indonesia"],
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Cars", href: "/cars" },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Contact", href: "/contact" },
];

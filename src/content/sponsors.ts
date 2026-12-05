// Copy and logos from the Figma Sponsors page (desktop 40:1108, mobile 176:2205).
// Logos: public/images/sponsors/ (from assets/sponsors/, exported from the Figma grid 40:1163).

/**
 * `url`: the sponsor's own website, opened in a new tab from the logo tile. Checked 2026-12-05 by
 * loading each site. null when no official site could be confirmed; that tile is not a link.
 */
export type Sponsor = { name: string; logo: string; url: string | null };

export const sponsors: Sponsor[] = [
  // pge.pertamina.com now redirects here.
  { name: "Pertamina Geothermal Energy", logo: "/images/sponsors/pertamina-geothermal-energy.webp", url: "https://pertaminapge.com/" },
  { name: "Hutama Karya", logo: "/images/sponsors/hutama-karya.webp", url: "https://www.hutamakarya.com/" },
  { name: "Raharja Energi Cepu", logo: "/images/sponsors/raharja-energi-cepu.webp", url: "https://rec.co.id/" },
  { name: "Asian Bearindo", logo: "/images/sponsors/asian-bearindo.webp", url: "https://asianbearindo.com/" },
  { name: "Hasston", logo: "/images/sponsors/hasston.webp", url: "https://www.hasston.com/" },
  { name: "ISTW", logo: "/images/sponsors/istw.webp", url: "https://www.istw.co.id/" },
  // Wiring-harness design software that sponsors Formula Student teams.
  { name: "Rapid Harness", logo: "/images/sponsors/rapid-harness.webp", url: "https://rapidharness.com/" },
  // Not linked yet: ruangcipta.co.id (interior studio) and ruangcipta.id (bootcamp) do not match
  // the logo's tagline "Crafting Excellence, Connecting Possibilities". Waiting for the team's URL.
  { name: "Ruang Cipta", logo: "/images/sponsors/ruang-cipta.webp", url: null },
  { name: "Warna Agung", logo: "/images/sponsors/warna-agung.webp", url: "https://warna-agung.com/" },
];

export const sponsorsHero = {
  title: ["Partners", "in speed."] as [string, string],
  lead: "Cerberus runs on the trust of companies who believe the next generation of Indonesian engineers is worth betting on. These are the partners behind every season.",
};

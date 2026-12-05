// Copy and logos from the Figma Sponsors page (desktop 40:1108, mobile 176:2205).
// Logos: public/images/sponsors/ (from assets/sponsors/, exported from the Figma grid 40:1163).

export type Sponsor = { name: string; logo: string };

export const sponsors: Sponsor[] = [
  { name: "Pertamina Geothermal Energy", logo: "/images/sponsors/pertamina-geothermal-energy.webp" },
  { name: "Hutama Karya", logo: "/images/sponsors/hutama-karya.webp" },
  { name: "Raharja Energi Cepu", logo: "/images/sponsors/raharja-energi-cepu.webp" },
  { name: "Asian Bearindo", logo: "/images/sponsors/asian-bearindo.webp" },
  { name: "Hasston", logo: "/images/sponsors/hasston.webp" },
  { name: "ISTW", logo: "/images/sponsors/istw.webp" },
  { name: "Rapid Harness", logo: "/images/sponsors/rapid-harness.webp" },
  { name: "Ruang Cipta", logo: "/images/sponsors/ruang-cipta.webp" },
  { name: "Warna Agung", logo: "/images/sponsors/warna-agung.webp" },
];

export const sponsorsHero = {
  title: ["Partners", "in speed."] as [string, string],
  lead: "Cerberus runs on the trust of companies who believe the next generation of Indonesian engineers is worth betting on. These are the partners behind every season.",
};

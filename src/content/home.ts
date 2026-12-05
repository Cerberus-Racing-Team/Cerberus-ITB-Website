// Copy from the Figma Home page (desktop 36:217, mobile 174:1602).
import type { Stat } from "./about";

export const homeHero = {
  eyebrow: "Formula SAE · ITB · Season 2026/2027",
  title: ["Endless", "Innovation."] as [string, string],
  lead: "A student-led Formula SAE team from Institut Teknologi Bandung, designing, engineering and building formula-style race cars for the international stage.",
  meta: [
    { value: "CRT-02", label: "Current machine" },
    { value: "2026", label: "Season" },
  ],
};

export const homeValues = {
  eyebrow: "Our values",
  title: ["Strength, resilience", "and unity on every lap."] as [string, string],
  lead: "Inspired by the three-headed guardian of Greek mythology, Cerberus brings aero, body, powertrain, electrical, vehicle dynamics, finance, media and public relations under one roof, all pointed at the same lap time.",
  // Figma photo library curated/9 and /26; Unity uses the JDMFest night team photo (user choice, 2026-12-05).
  cards: [
    {
      title: "Strength",
      text: "Every bolt, weld and line of code is designed and built in-house by students who refuse to settle.",
      photo: "/images/gallery/crt-02/grand-launch/pda09218.webp",
    },
    {
      title: "Resilience",
      text: "A failed SES, a late night, a broken part: every setback becomes a better car for the next season.",
      photo: "/images/gallery/crt-02/jdmfest/shl00028.webp",
    },
    {
      title: "Unity",
      text: "Nine divisions, one goal: put the fastest student-built formula car from ITB on the grid.",
      photo: "/images/gallery/crt-02/jdmfest/shl00174.webp",
    },
  ],
};

/** "XX+" is the placeholder Figma shows until the member count is known. */
export const homeStats: Stat[] = [
  { value: "2022", label: "Year founded" },
  { value: "XX+", label: "Active members" },
  { value: "09", label: "Divisions" },
  { value: "02", label: "Cars built" },
];

export const featuredCar = {
  eyebrow: "Latest machine · N°02",
  /** Spec labels from the car data, in the order Figma shows them. */
  specLabels: ["Engine", "Chassis", "Body", "ECU"],
  // Figma photo library curated/22.
  photo: "/images/gallery/crt-02/jdmfest/jpg06.webp",
  photoAlt: "CRT-02 in the paddock at JDMFest, a driver in the cockpit and the team around it",
};

export const formulaStudent = {
  eyebrow: "What we compete in",
  title: ["What is", "Formula Student?"] as [string, string],
  text: "An international engineering competition where university teams conceive, design, fabricate and race a formula-style car, judged on speed, endurance, design, cost and business case.",
  events: [
    { title: "Static events", items: ["Design", "Cost & Manufacturing", "Business Presentation"] },
    { title: "Dynamic events", items: ["Acceleration", "Skidpad", "Autocross", "Endurance", "Efficiency"] },
  ],
};

export const journey = {
  eyebrow: "Our journey",
  title: ["Five years,", "lots of history."] as [string, string],
  steps: [
    { year: "2022", title: "Where it all began", text: "Cerberus Racing Team ITB is founded inside Institut Teknologi Bandung." },
    { year: "2023", title: "Official recognition", text: "Inaugurated under Ditmawa ITB; first FSAE car concept defined." },
    { year: "2024", title: "Digital to physical", text: "First full CAD and CFD, then the first chassis fabricated with PT. ISTW." },
    { year: "2025", title: "Taking the field", text: "International debut at Japan Formula SAE." },
    { year: "2026", title: "CRT-02 unveiled", text: "The second-generation car, built on every lesson learned.", current: true },
  ],
};

/** Figma photo library curated/12 (large), then /14, /19, /29 and /32. */
export const galleryTeaser = {
  eyebrow: "Gallery",
  title: "Life in the garage.",
  photos: [
    { src: "/images/gallery/crt-02/grand-launch/pda09257.webp", alt: "CRT-02 on display at its Grand Launch" },
    { src: "/images/gallery/crt-02/grand-launch/pda09309.webp", alt: "Team members and guests around CRT-02 at the Grand Launch" },
    { src: "/images/gallery/crt-02/jdmfest/img-0326.webp", alt: "CRT-02 cockpit and steering wheel" },
    { src: "/images/gallery/crt-02/jdmfest/shl00174.webp", alt: "The team gathered around CRT-02 at night during JDMFest" },
    { src: "/images/gallery/crt-02/ohu/img-6310.webp", alt: "Visitors trying the CRT-02 cockpit at the open house" },
  ],
};

export const followCta = {
  eyebrow: "Follow the journey",
  title: ["The pack", "keeps racing."] as [string, string],
  lead: "Follow CRT-02 from the workshop to the grid: every launch, event and lap, captured in our gallery.",
};

// Copy from the Figma About page (desktop 38:436, mobile 175:1783).

export const aboutHero = {
  title: ["Things", "about us."] as [string, string],
  lead: "We're Cerberus: a cross-disciplinary crew of engineers, designers and strategists from ITB, tuning every bolt, line of code and lap time in pursuit of the fastest student-built formula car.",
};

export const story = {
  eyebrow: "Our story",
  title: ["Founded in 2022,", "built to race."],
  paragraphs: [
    "Cerberus Racing Team ITB is a student-led motorsport unit from Institut Teknologi Bandung, fostering innovation in the automotive and motorsports industry, particularly in Formula Student and Karting.",
    "Inspired by Cerberus, the three-headed guardian in Greek mythology, our name stands for strength, resilience and unity. Every head pulls in the same direction: aero, body, powertrain, electrical, vehicle dynamics, finance, media, public relations and the secretariat.",
    "We give ITB students a real arena, where every idea gets built, every calculation gets tested, and every failure becomes a better car.",
  ],
  // Figma photo library "curated/3" = Grand Launch DSCF9693.
  photo: "/images/gallery/crt-02/grand-launch/dscf9693.webp",
  photoAlt: "Cerberus CRT-02 formula car on display at its grand launch",
  badge: { value: "2022", label: "Endless innovation since" },
};

export type Stat = { value: string; label: string };

export const achievements: Stat[] = [
  { value: "16", label: "UNV podium finishes" },
  { value: "04", label: "Shifter 150 podiums" },
  { value: "2023", label: "Inaugurated, Ditmawa ITB" },
  { value: "2025", label: "International debut" },
];

export const values = {
  eyebrow: "What we stand for",
  title: "Built on three things.",
  cards: [
    {
      numeral: "I",
      title: "Vision",
      text: "ITB students who are able to contribute to the development of global automotive technology and industry.",
    },
    {
      numeral: "II",
      title: "Mission",
      text: "Accommodate and facilitate the interests and talents of ITB students in motorsports. Develop technology and create vehicles to compete in international student competitions.",
    },
    {
      numeral: "III",
      title: "Main values",
      text: "A place to apply and grow engineering knowledge, and to represent ITB in international student automotive competitions.",
    },
  ],
};

export type Milestone = { year: string; title: string; text: string; tag: string; current?: boolean };

export const milestones = {
  eyebrow: "Milestones",
  title: "Five years, lots of history.",
  items: [
    {
      year: "2022",
      title: "Where it all began",
      text: "Cerberus Racing Team ITB was established: a bold vision born inside Institut Teknologi Bandung to bring student-built formula racing to the world stage.",
      tag: "Founded",
    },
    {
      year: "2023",
      title: "Official recognition and first blueprint",
      text: "Inaugurated under Ditmawa ITB. The team conceptualised its first FSAE car: tubular chassis, 13-inch wheels and a CRF450 engine.",
      tag: "Inaugurated",
    },
    {
      year: "2024",
      title: "From digital to physical",
      text: "First full 3D CAD model and CFD on body panels and wings. With support from PT. ISTW, the first physical chassis was fabricated.",
      tag: "Fabrication",
    },
    {
      year: "2025",
      title: "Taking the field",
      text: "International debut at Japan Formula SAE, putting Cerberus on the global FSAE map for the first time.",
      tag: "Competition",
    },
    {
      year: "2026",
      title: "CRT-02 unveiled",
      text: "The second-generation car, embodying every lesson learned, every failed weld and every late night spent chasing a faster lap.",
      tag: "Current",
      current: true,
    },
  ] satisfies Milestone[],
};

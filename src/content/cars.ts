// Copy from the Figma Cars page (desktop 38:639, mobile 174:2307).

export type Spec = { label: string; value: string };
export type DetailShot = { src: string; label: string; alt: string };

export type Car = {
  id: "crt-01" | "crt-02";
  name: string;
  /** Big outlined number in the viewer card. */
  number: string;
  /** "N° 02 / 2026" eyebrow. */
  eyebrow: string;
  /** Yellow label in the viewer card's top-left corner. */
  season: string;
  tagline: string;
  tags: string[];
  description: string;
  specs: Spec[];
  details: DetailShot[];
  /** glTF binary in public/models, already optimized (meshopt + WebP textures). */
  model: string;
  /** Shown instead of the 3D model when the browser has no WebGL2. */
  poster: string;
};

const sharedSpecs: Spec[] = [
  { label: "Chassis", value: "Tubular spaceframe" },
  { label: "Body", value: "Carbon fibre composite" },
  { label: "Engine", value: "Suzuki GSX-R600" },
  { label: "Brakes", value: "Dual piston" },
  { label: "Suspension", value: "Inboard push-rod" },
];

/** Newest first, the order of the Cars page. */
export const cars: Car[] = [
  {
    id: "crt-02",
    name: "CRT-02",
    number: "02",
    eyebrow: "N° 02 / 2026",
    season: "CRT-02 · 2026 season",
    tagline: "Same philosophy, rebuilt for a full season.",
    tags: ["2026", "600 cc", "Carbon fibre"],
    description:
      "The 2026 evolution. The spaceframe and composite bodywork carry over, but the wiring loom was rebuilt around automotive-grade connectors so it survives a season of testing rather than a single event.",
    specs: [
      ...sharedSpecs,
      { label: "Wiring harness", value: "Automotive-grade connectors" },
      { label: "ECU", value: "Speeduino, student-built" },
      { label: "Aero devices", value: "Carbon fibre" },
    ],
    // Figma photo library curated/19, /26 and /0.
    details: [
      {
        src: "/images/gallery/crt-02/jdmfest/img-0326.webp",
        label: "Cockpit & steering wheel",
        alt: "CRT-02 cockpit with its carbon steering wheel and dashboard",
      },
      {
        src: "/images/gallery/crt-02/jdmfest/shl00028.webp",
        label: "Driver harness",
        alt: "Yellow driver harness straps over the CRT-02 seat",
      },
      {
        src: "/images/gallery/crt-02/grand-launch/dscf9561.webp",
        label: "Sidepod livery",
        alt: "Cerberus livery on the CRT-02 sidepod",
      },
    ],
    model: "/models/crt-02.glb",
    poster: "/images/banners/cars.webp",
  },
  {
    id: "crt-01",
    name: "CRT-01",
    number: "01",
    eyebrow: "N° 01 / 2025",
    season: "CRT-01 · 2025 season",
    tagline: "The first car we ever finished.",
    tags: ["2025", "600 cc", "Carbon fibre"],
    description:
      "A tubular spaceframe wrapped in carbon fibre composite bodywork, running a 600 cc four-cylinder on an ECU the team built and mapped themselves. The push-rod suspension is mounted inboard to keep the dampers out of the airflow.",
    specs: [
      ...sharedSpecs,
      { label: "Wiring harness", value: "Aviation-grade connectors" },
      { label: "ECU", value: "Speeduino, student-built" },
      { label: "Aero devices", value: "Carbon fibre" },
    ],
    // Figma photo library crt01/21, /20 and /08, matched to the FSAE Japan photos by thumbnail.
    details: [
      {
        src: "/images/gallery/crt-01/fsae-japan/dsc-0609.webp",
        label: "Rear wing",
        alt: "CRT-01 rear wing at Formula SAE Japan",
      },
      {
        src: "/images/gallery/crt-01/fsae-japan/dsc-0607.webp",
        label: "Inboard dampers",
        alt: "CRT-01 inboard push-rod dampers",
      },
      {
        src: "/images/gallery/crt-01/fsae-japan/dsc-0169.webp",
        label: "Sidepod & livery",
        alt: "CRT-01 sidepod and livery at Formula SAE Japan",
      },
    ],
    model: "/models/crt-01.glb",
    poster: "/images/gallery/crt-01/fsae-japan/dsc-0013.webp",
  },
];

export function getCar(id: Car["id"]): Car {
  const car = cars.find((c) => c.id === id);
  if (!car) throw new Error(`Unknown car: ${id}`);
  return car;
}

export const carsHero = {
  title: ["The", "fleet."] as [string, string],
  lead: "Two machines. Endless iterations. Every bolt tightened in pursuit of the perfect lap.",
};

export const buildSteps = {
  eyebrow: "How we build",
  title: "From CAD to track.",
  steps: [
    { number: "01", title: "Design", text: "Concept, layout and full 3D CAD in line with FSAE rules." },
    { number: "02", title: "Simulate", text: "CFD on body panels and wings, FEA on the spaceframe." },
    { number: "03", title: "Manufacture", text: "Chassis welding, composite layup and machining with our partners." },
    { number: "04", title: "Test", text: "Shakedown, tuning and driver training before competition." },
  ],
};

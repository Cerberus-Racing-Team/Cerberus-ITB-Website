// Gallery copy from Figma (desktop 39:1065 and event pages, mobile 177:2302). Photos come from the
// generated manifest; this file adds the order, the copy and the photos the design leaves out.
import manifest from "@/data/gallery.generated.json";

export const galleryHero = {
  title: ["Inside", "the garage."] as [string, string],
  lead: "Workshop nights, test days, competitions and the people behind every lap.",
};

export type GalleryPhoto = { src: string; width: number; height: number; alt: string };

export type GalleryEvent = {
  slug: string;
  title: string;
  car: string;
  carLabel: string;
  description: string;
  photos: GalleryPhoto[];
  /** The four photos shown for this event on /gallery. */
  preview: GalleryPhoto[];
};

type EventInfo = {
  description: string;
  /** Photo order as in Figma, by original file name. Without it, file-name order is used. */
  order?: string[];
  /** The four /gallery previews by original file name. Without it, the first four photos. */
  preview?: string[];
};

export type CarSeason = { car: string; carLabel: string; season: string };

/** Figma order: newest car first, then the order of the event pills. */
const eventInfo: Record<string, EventInfo> = {
  "grand-launch": { description: "The official unveiling of CRT-02." },
  jdmfest: { description: "CRT-02 on display at JDMFest." },
  ohu: { description: "Meeting the next generation at OHU." },
  // Temporary copy; the user asked to leave it as is for now.
  "itb-insight": { description: "CRT-02 on display at ITB Insight." },
  "fsae-japan": {
    description: "CRT-01's international debut in Japan.",
    // Figma's grid and lightboxes (117:1488, 199:1845, 119:*) do not follow file order; matched by thumbnail.
    order: [
      "DSC_0005", "DSC_0013", "DSC_9894", "DSC_0070", "DSC_9896", "DSC_0075", "DSC_0076", "DSC_0161",
      "DSC_0169", "DSC_0171", "DSC_0250", "DSC_0260", "DSC_0274", "DSC_9899", "DSC_0306", "DSC_0346",
      "DSC_0420", "DSC_0453", "DSC_0543", "DSC_0570", "DSC_0607", "DSC_0609", "DSC_0615", "DSC_0620",
      "DSC_9868", "DSC_9872", "DSC_9874", "DSC_9889",
    ],
    // Figma "group/FSAE Japan" (117:1592): photos 23, 4, 25 and 11 of that order.
    preview: ["DSC_0615", "DSC_0070", "DSC_9868", "DSC_0250"],
  },
};

export const carSeasons: CarSeason[] = [
  { car: "crt-02", carLabel: "CRT-02", season: "2026 season" },
  { car: "crt-01", carLabel: "CRT-01", season: "2025 season" },
];

/**
 * Originals the design does not show (matched on the exact source path): two Grand Launch shots
 * and a duplicate of JDMFest SHL00023. The kept copy of SHL00023 is `shl00023-2.webp`.
 */
export const hiddenSources = new Set([
  "CRT-02/Grand Launch/PDA09218.JPG",
  "CRT-02/Grand Launch/PDA09234.JPG",
  "CRT-02/JDMFest/Copy of SHL00023.JPG",
]);

/** "CRT-01/FSAE Japan/DSC_0005.JPG" → "DSC_0005". */
const fileName = (source: string) => source.split("/").pop()!.replace(/\.[^.]+$/, "");

function pick<T extends { source: string }>(photos: T[], names: string[], slug: string): T[] {
  return names.map((name) => {
    const photo = photos.find((p) => fileName(p.source) === name);
    if (!photo) throw new Error(`Gallery event "${slug}": no photo named ${name}`);
    return photo;
  });
}

function buildEvents(): GalleryEvent[] {
  for (const e of manifest.events) {
    if (!eventInfo[e.slug]) throw new Error(`Gallery event "${e.slug}" has no entry in src/content/gallery.ts`);
  }
  return Object.entries(eventInfo).map(([slug, info]) => {
    const e = manifest.events.find((m) => m.slug === slug);
    if (!e) throw new Error(`Gallery event "${slug}" is missing from the generated manifest`);
    const visible = e.photos.filter((p) => !hiddenSources.has(p.source));
    if (info.order && info.order.length !== visible.length) {
      throw new Error(`Gallery event "${slug}": order lists ${info.order.length} photos, the manifest has ${visible.length}`);
    }
    const ordered = info.order ? pick(visible, info.order, slug) : visible;
    const photos = ordered.map((p, i) => ({
      src: p.src,
      width: p.width,
      height: p.height,
      alt: `${e.carLabel} at ${e.title}, photo ${i + 1}`,
    }));
    const preview = info.preview
      ? pick(visible, info.preview, slug).map((p) => photos.find((q) => q.src === p.src)!)
      : photos.slice(0, 4);
    return { slug, title: e.title, car: e.car, carLabel: e.carLabel, description: info.description, photos, preview };
  });
}

/** All events in Figma order, each with only the photos the design shows. */
export const galleryEvents: GalleryEvent[] = buildEvents();

export function getGalleryEvent(slug: string): GalleryEvent | undefined {
  return galleryEvents.find((e) => e.slug === slug);
}

/** Page sizes from Figma: photos on an event page, and event groups on /gallery. */
export const perPage = {
  photos: { mobile: 6, desktop: 20 },
  groups: { mobile: 3, desktop: 5 },
};

/**
 * The event pills: the first three events, with the third swapped for the current event when it
 * is not among them (Figma's ITB Insight and FSAE Japan pages).
 */
export function pillEvents(activeSlug?: string): GalleryEvent[] {
  const pills = galleryEvents.slice(0, 3);
  const active = activeSlug ? getGalleryEvent(activeSlug) : undefined;
  if (active && !pills.includes(active)) pills[2] = active;
  return pills;
}

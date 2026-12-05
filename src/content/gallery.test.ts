import { describe, expect, it } from "vitest";
import { galleryEvents, getGalleryEvent, pillEvents } from "./gallery";

describe("galleryEvents", () => {
  it("follows the Figma order", () => {
    expect(galleryEvents.map((e) => e.slug)).toEqual(["grand-launch", "jdmfest", "ohu", "itb-insight", "fsae-japan"]);
  });

  it("hides the photos the design leaves out (counts match the Figma lightboxes)", () => {
    expect(Object.fromEntries(galleryEvents.map((e) => [e.slug, e.photos.length]))).toEqual({
      "grand-launch": 14,
      jdmfest: 14,
      ohu: 6,
      "itb-insight": 5,
      "fsae-japan": 28,
    });
  });

  it("keeps the original SHL00023 and drops its copy", () => {
    const srcs = getGalleryEvent("jdmfest")!.photos.map((p) => p.src);
    expect(srcs).toContain("/images/gallery/crt-02/jdmfest/shl00023-2.webp");
    expect(srcs).not.toContain("/images/gallery/crt-02/jdmfest/shl00023.webp");
  });
});

describe("FSAE Japan", () => {
  const fsae = getGalleryEvent("fsae-japan")!;

  it("uses the Figma photo order", () => {
    expect(fsae.photos.slice(0, 5).map((p) => p.src.split("/").pop())).toEqual([
      "dsc-0005.webp",
      "dsc-0013.webp",
      "dsc-9894.webp",
      "dsc-0070.webp",
      "dsc-9896.webp",
    ]);
    expect(new Set(fsae.photos.map((p) => p.src)).size).toBe(28);
  });

  it("uses the Figma previews, which are photos 23, 4, 25 and 11", () => {
    expect(fsae.preview.map((p) => fsae.photos.indexOf(p) + 1)).toEqual([23, 4, 25, 11]);
  });
});

describe("pillEvents", () => {
  it("shows the first three events by default", () => {
    expect(pillEvents().map((e) => e.slug)).toEqual(["grand-launch", "jdmfest", "ohu"]);
    expect(pillEvents("jdmfest").map((e) => e.slug)).toEqual(["grand-launch", "jdmfest", "ohu"]);
  });

  it("swaps the third pill for an event outside the first three", () => {
    expect(pillEvents("fsae-japan").map((e) => e.slug)).toEqual(["grand-launch", "jdmfest", "fsae-japan"]);
  });
});

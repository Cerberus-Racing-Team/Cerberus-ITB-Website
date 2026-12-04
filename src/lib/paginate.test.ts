import { describe, expect, it } from "vitest";
import { isActivePath } from "@/content/site";
import { paginate, parsePageParam } from "./paginate";

const photos = Array.from({ length: 28 }, (_, i) => i + 1);

describe("paginate", () => {
  it("splits FSAE Japan's 28 photos into 20 + 8 on desktop", () => {
    const first = paginate(photos, 1, 20);
    expect(first).toEqual({
      items: photos.slice(0, 20),
      page: 1,
      totalPages: 2,
      hasPrevious: false,
      hasNext: true,
    });
    const second = paginate(photos, 2, 20);
    expect(second?.items).toEqual([21, 22, 23, 24, 25, 26, 27, 28]);
    expect(second?.hasPrevious).toBe(true);
    expect(second?.hasNext).toBe(false);
  });

  it("splits 14 photos into 6 + 6 + 2 on mobile", () => {
    const sizes = [1, 2, 3].map((p) => paginate(photos.slice(0, 14), p, 6)?.items.length);
    expect(sizes).toEqual([6, 6, 2]);
  });

  it("returns null for a page outside the range", () => {
    expect(paginate(photos, 0, 20)).toBeNull();
    expect(paginate(photos, 3, 20)).toBeNull();
    expect(paginate(photos, -1, 20)).toBeNull();
    expect(paginate(photos, 1.5, 20)).toBeNull();
  });

  it("gives an empty list one empty page", () => {
    expect(paginate([], 1, 20)).toEqual({
      items: [],
      page: 1,
      totalPages: 1,
      hasPrevious: false,
      hasNext: false,
    });
    expect(paginate([], 2, 20)).toBeNull();
  });

  it("rejects a page size that is not a positive integer", () => {
    expect(() => paginate(photos, 1, 0)).toThrow(RangeError);
    expect(() => paginate(photos, 1, 2.5)).toThrow(RangeError);
  });
});

describe("parsePageParam", () => {
  it("reads ?page=N", () => {
    expect(parsePageParam("2")).toBe(2);
  });

  it("defaults to page 1 when the param is missing or empty", () => {
    expect(parsePageParam(undefined)).toBe(1);
    expect(parsePageParam("")).toBe(1);
  });

  it("returns null for values that are not a whole page number", () => {
    for (const bad of ["0", "-1", "2.5", "abc", "1e2", " 2", "02x"]) {
      expect(parsePageParam(bad), bad).toBeNull();
    }
  });

  it("uses the first value when the param repeats", () => {
    expect(parsePageParam(["3", "4"])).toBe(3);
  });
});

describe("isActivePath", () => {
  it("marks Home only on the home page", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/about", "/")).toBe(false);
  });

  it("marks a section on its own page and on pages under it", () => {
    expect(isActivePath("/gallery", "/gallery")).toBe(true);
    expect(isActivePath("/gallery/ohu", "/gallery")).toBe(true);
    expect(isActivePath("/gallery-old", "/gallery")).toBe(false);
  });
});

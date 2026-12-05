import { describe, expect, it } from "vitest";
import { pageFromParam, responsivePages, visibilityClass } from "./responsivePages";

const sizes = { mobile: 6, desktop: 20 };

describe("responsivePages", () => {
  it("counts pages per breakpoint (Grand Launch: 14 photos)", () => {
    expect(responsivePages(14, sizes, 1)).toEqual({
      mobile: { page: 1, totalPages: 3 },
      desktop: { page: 1, totalPages: 1 },
    });
  });

  it("falls back to page 1 where the requested page does not exist", () => {
    const pages = responsivePages(14, sizes, 3);
    expect(pages.mobile.page).toBe(3);
    expect(pages.desktop.page).toBe(1);
    expect(responsivePages(14, sizes, 9).mobile.page).toBe(1);
  });
});

describe("visibilityClass", () => {
  it("shows each item on its own page per breakpoint", () => {
    const pages = responsivePages(28, sizes, 2);
    expect(visibilityClass(0, sizes, pages)).toBe("hidden");
    expect(visibilityClass(6, sizes, pages)).toBe("md:hidden");
    expect(visibilityClass(20, sizes, pages)).toBe("hidden md:block");
    expect(visibilityClass(19, sizes, responsivePages(28, sizes, 1))).toBe("hidden md:block");
    expect(visibilityClass(2, sizes, responsivePages(28, sizes, 1))).toBeUndefined();
  });
});

describe("pageFromParam", () => {
  it("accepts positive whole numbers only", () => {
    expect(pageFromParam(null)).toBe(1);
    expect(pageFromParam("2")).toBe(2);
    expect(pageFromParam("0")).toBe(1);
    expect(pageFromParam("2.5")).toBe(1);
    expect(pageFromParam("abc")).toBe(1);
  });
});

import { cn } from "@/lib/cn";

export type PageSizes = { mobile: number; desktop: number };

export type ResponsivePages = {
  mobile: { page: number; totalPages: number };
  desktop: { page: number; totalPages: number };
};

/** A requested page outside 1..total falls back to page 1 rather than an empty page or a 404. */
function clamp(requested: number, total: number): number {
  return Number.isInteger(requested) && requested >= 1 && requested <= total ? requested : 1;
}

/**
 * Figma pages photos differently per breakpoint (6 per page on mobile, 20 on desktop), and the
 * server cannot know the screen size. So one `?page=N` is read per breakpoint and every item is
 * rendered; CSS shows the items of the mobile page below md and of the desktop page from md.
 * This keeps the HTML static and avoids a layout jump after hydration.
 */
export function responsivePages(count: number, sizes: PageSizes, requested: number): ResponsivePages {
  const mobileTotal = Math.max(1, Math.ceil(count / sizes.mobile));
  const desktopTotal = Math.max(1, Math.ceil(count / sizes.desktop));
  return {
    mobile: { page: clamp(requested, mobileTotal), totalPages: mobileTotal },
    desktop: { page: clamp(requested, desktopTotal), totalPages: desktopTotal },
  };
}

/** Classes that show item `index` only on the pages chosen by responsivePages(). */
export function visibilityClass(index: number, sizes: PageSizes, pages: ResponsivePages): string | undefined {
  const onMobile = Math.floor(index / sizes.mobile) + 1 === pages.mobile.page;
  const onDesktop = Math.floor(index / sizes.desktop) + 1 === pages.desktop.page;
  if (onMobile && onDesktop) return undefined;
  if (onMobile) return "md:hidden";
  if (onDesktop) return cn("hidden", "md:block");
  return "hidden";
}

/** Reads `?page=` as a positive whole number; anything else is page 1. */
export function pageFromParam(value: string | null): number {
  return value && /^[1-9]\d*$/.test(value) ? Number(value) : 1;
}

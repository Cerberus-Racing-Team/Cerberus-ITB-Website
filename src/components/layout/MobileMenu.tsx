"use client";

import { m } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { allPages, isActivePath } from "@/content/site";
import { cn } from "@/lib/cn";
import { BrandLink } from "./BrandLink";
import { RacingStripe } from "./RacingStripe";

// Figma's fade: centre (455, 301) in the 700×602 box, radii 420×361. The image starts 244 px
// left of that box, so the centre is at x = 455 + 244 = 699 in the image's own coordinates.
const menuTextureMask = "radial-gradient(420px 361px at 699px 301px, #000, transparent)";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

/**
 * Full-screen menu for small screens. Figma: "Menu / Mobile" (169:1451).
 * A modal <dialog> gives focus trapping, Esc to close and an inert page behind it for free.
 * It is not hidden at lg: if the window grows while it is open, it stays usable and closable
 * instead of leaving an invisible modal that blocks the page.
 */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal() focuses the first link (the logo) and Chrome then draws its focus ring even
      // after a tap. Focus the dialog itself instead: no ring, and Tab still starts at the logo.
      dialog.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menu"
      tabIndex={-1}
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy p-0 text-white outline-none backdrop:bg-navy"
    >
      {/*
        Figma "texture/contour" (169:1452): a 700×602 box at (-120, 420), 6% opacity, showing the
        contour image object-cover (so drawn 1188×602, centred) through a radial fade. Figma's
        390 px frame hides the box's right edge; on wider screens that edge would show as a hard
        line. So the image is drawn at its full 1188×602 instead, with the fade in the same place
        on screen; the fade reaches zero before every edge of the image. The outer layer clips it
        to the menu so it never adds scroll height.
      */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-[420px] -left-[364px] h-[602px] w-[1188px] opacity-[0.06]"
          style={{ maskImage: menuTextureMask, WebkitMaskImage: menuTextureMask }}
        >
          <Image src="/images/brand/contour-white.webp" alt="" fill sizes="1188px" className="object-cover" />
        </div>
      </div>

      <div className="relative flex h-16 items-center justify-between pr-3 pl-5">
        <BrandLink onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="relative size-11 focus-visible:outline-2 focus-visible:outline-yellow"
        >
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-0.5 w-[22px] -translate-1/2 rotate-45 rounded-[1px] bg-white" />
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-0.5 w-[22px] -translate-1/2 -rotate-45 rounded-[1px] bg-white" />
        </button>
      </div>

      <RacingStripe />

      <nav aria-label="Main" className="relative px-5 pt-6">
        <ul>
          {allPages.map((item, i) => {
            const active = isActivePath(pathname, item.href);
            return (
              <m.li
                key={item.href}
                className="border-b border-white/10"
                initial={false}
                animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: open ? 0.05 + i * 0.05 : 0 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="group flex items-center gap-4 py-3.5 uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                >
                  <span className="type-eyebrow text-yellow">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={cn(
                      "flex-1 font-display text-[26px] leading-[1.1] font-bold",
                      active ? "text-yellow" : "text-white",
                    )}
                  >
                    {item.label}
                  </span>
                  <ArrowRightIcon className="size-[18px] text-white/40 transition-transform group-hover:translate-x-1" />
                </Link>
              </m.li>
            );
          })}
        </ul>
      </nav>

      <div className="relative flex flex-col gap-5 px-5 pt-7 pb-10">
        <p className="type-eyebrow text-white/55">Strength · Resilience · Unity</p>
        <SocialLinks />
      </div>
    </dialog>
  );
}

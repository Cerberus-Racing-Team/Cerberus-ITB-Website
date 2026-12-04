"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { allPages, isActivePath } from "@/content/site";
import { cn } from "@/lib/cn";
import { BrandLink } from "./BrandLink";
import { RacingStripe } from "./RacingStripe";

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
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menu"
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy p-0 text-white backdrop:bg-navy"
    >
      <Image
        src="/images/brand/contour-white.webp"
        alt=""
        width={700}
        height={602}
        className="pointer-events-none absolute top-[420px] -left-[120px] h-[602px] w-[700px] max-w-none object-cover opacity-[0.06]"
      />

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
              <li key={item.href} className="border-b border-white/10">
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
              </li>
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

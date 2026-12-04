"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contactLink, isActivePath, nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { BrandLink } from "./BrandLink";
import { MobileMenu } from "./MobileMenu";

/**
 * Fixed glass navbar. Figma: "Nav" (34:214, 1440×84) and "Nav / Mobile" (168:1454, 390×64).
 * Below lg the links move into the full-screen mobile menu.
 */
export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "flex h-16 items-center justify-between border-b border-white/14 pr-3 pl-5 backdrop-blur-[10px] lg:h-[84px] lg:px-10 desktop:px-[120px]",
          "bg-[linear-gradient(rgba(255,255,255,0.04),rgba(255,255,255,0.04)),linear-gradient(rgba(14,31,61,0.55),rgba(14,31,61,0.55))]",
          "shadow-[0_10px_15px_rgba(5,13,31,0.35)]",
        )}
      >
        <BrandLink />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 desktop:gap-11">
            {nav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group type-nav flex flex-col items-center gap-2 pt-[11px] transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow",
                      active ? "text-white" : "text-white/72 hover:text-white",
                    )}
                  >
                    {item.label}
                    {/* Figma Nav Link states: hidden bar, 45% yellow on hover, solid yellow when active. */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-[3px] w-[18px] rounded-[2px] transition-colors",
                        active ? "bg-yellow" : "bg-yellow/0 group-hover:bg-yellow/45",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Wrapped: `hidden` on the link itself would fight the button's own inline-flex. */}
        <div className="hidden lg:block">
          <ButtonLink href={contactLink.href} variant="outline-muted">
            Contact us
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex size-11 flex-col items-end justify-center gap-1.5 pr-2 focus-visible:outline-2 focus-visible:outline-yellow lg:hidden"
        >
          <span aria-hidden="true" className="h-0.5 w-6 rounded-[1px] bg-white" />
          <span aria-hidden="true" className="h-0.5 w-4 rounded-[1px] bg-yellow" />
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}

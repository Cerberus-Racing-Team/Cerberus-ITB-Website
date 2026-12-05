import { forwardRef, type ReactNode } from "react";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { cn } from "@/lib/cn";
import { glowBlueLeft } from "@/lib/glow";

/** Dark band that holds the filters, photos and pagination. Figma "Grid" (39:1113, 81:914). */
export const GallerySection = forwardRef<HTMLElement, { children: ReactNode; className?: string; label: string }>(
  function GallerySection({ children, className, label }, ref) {
    return (
      <section
        ref={ref}
        aria-label={label}
        className={cn("relative scroll-mt-16 overflow-hidden pb-[60px] md:scroll-mt-20 md:pt-24 md:pb-[120px]", className)}
        style={{ backgroundImage: glowBlueLeft }}
      >
        <EdgeFade side="top" />
        <EdgeFade side="bottom" />
        <div className="page-container relative flex flex-col gap-[43px] md:gap-[72px]">{children}</div>
      </section>
    );
  },
);

"use client";

import { m } from "motion/react";
import Image from "next/image";
import { easeOut } from "@/components/motion/presets";
import type { GalleryPhoto } from "@/content/gallery";
import { cn } from "@/lib/cn";

type PhotoTileProps = {
  photo: GalleryPhoto;
  onOpen: () => void;
  className?: string;
  /** Position in the grid; tiles in a row fade in a beat apart. */
  index?: number;
};

/**
 * A 4:3 photo that opens the lightbox. Figma "photo/N": 288×216 on desktop, 170×128 on mobile,
 * radius 16. Fades up the first time it scrolls into view; tiles hidden on another page never
 * intersect, so they animate when their page is shown.
 */
export function PhotoTile({ photo, onOpen, className, index = 0 }: PhotoTileProps) {
  return (
    <m.li
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut, delay: (index % 4) * 0.07 } }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${photo.alt}`}
        className={cn(
          "group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-blue/30",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
        )}
      >
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="(min-width: 1440px) 288px, (min-width: 768px) 25vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </button>
    </m.li>
  );
}

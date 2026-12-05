import Image from "next/image";
import type { GalleryPhoto } from "@/content/gallery";
import { cn } from "@/lib/cn";

/** A 4:3 photo that opens the lightbox. Figma "photo/N": 288×216 on desktop, 170×128 on mobile, radius 16. */
export function PhotoTile({ photo, onOpen, className }: { photo: GalleryPhoto; onOpen: () => void; className?: string }) {
  return (
    <li className={className}>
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
    </li>
  );
}

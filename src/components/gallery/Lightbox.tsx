"use client";

import { m } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { GalleryEvent } from "@/content/gallery";
import { cn } from "@/lib/cn";
import { CloseButton } from "./CloseButton";
import { useModalDialog } from "./useModalDialog";

type LightboxProps = {
  event: GalleryEvent;
  /** Index into event.photos, or null when closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

function ArrowButton({ direction, onClick, className }: { direction: "prev" | "next"; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous photo" : "Next photo"}
      className={cn(
        "flex size-[52px] shrink-0 items-center justify-center rounded-full border border-white/30 bg-navy/65 text-white transition-colors hover:bg-navy",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
        className,
      )}
    >
      <ArrowRightIcon className={cn("size-4", direction === "prev" && "rotate-180")} />
    </button>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-screen photo viewer for one event. Figma: "Lightbox / Grand Launch / 01" (94:1598) and
 * "Lightbox Mobile / …" (182:2404). Arrows wrap around; ← → keys and horizontal swipes also browse.
 * The photo keeps its own shape (portrait photos get a narrower frame, as in JDMFest 01).
 */
export function Lightbox({ event, index, onIndexChange, onClose }: LightboxProps) {
  const ref = useModalDialog(index !== null);
  const swipeStart = useRef<number | null>(null);
  const count = event.photos.length;
  const current = index ?? 0;
  const photo = event.photos[current];

  const go = (step: number) => onIndexChange((current + step + count) % count);

  function onKeyDown(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  }

  function onPointerDown(e: PointerEvent) {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  }

  function onPointerUp(e: PointerEvent) {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={ref}
      aria-label={`${event.carLabel} · ${event.title} photos`}
      tabIndex={-1}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className={cn(
        // Mobile: the full-screen dialog itself carries Figma's 97% fill. Desktop: a 90% blurred backdrop.
        "m-0 h-dvh max-h-none w-full max-w-none bg-[rgba(5,11,23,0.97)] p-0 text-white outline-none md:bg-transparent",
        "transition-[opacity,display,overlay] transition-discrete duration-300 ease-out starting:open:opacity-0",
        "backdrop:bg-transparent md:backdrop:bg-[rgba(5,13,31,0.9)] md:backdrop:backdrop-blur-md",
      )}
    >
      {index !== null && (
        <div className="mx-auto flex h-full max-w-[1200px] flex-col px-5 pt-[46px] pb-14 md:px-10 md:py-[82px] desktop:px-0">
          <div className="flex items-start justify-between gap-4 md:items-center">
            <div className="flex flex-col gap-3.5 md:flex-row md:items-baseline md:gap-3">
              <p className="type-eyebrow text-white/75 md:font-sans md:text-[15px] md:font-medium md:tracking-normal md:normal-case md:text-white/85">
                {event.carLabel} · {event.title}
              </p>
              <span aria-hidden="true" className="h-[3px] w-7 bg-yellow md:hidden" />
              <p className="hidden text-[15px] font-medium text-white/85 md:block" aria-live="polite">
                {current + 1} / {count}
              </p>
            </div>
            <CloseButton onClick={onClose} label="Close photo viewer" />
          </div>

          <div
            className="relative -mx-5 mt-4 flex min-h-0 flex-1 items-center justify-center md:mx-0"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            {/*
              The frame takes the photo's shape: as wide as fits, but never taller than the space
              left by the bar and the controls (Figma's stage is 676 px tall in a 900 px window).
            */}
            {/* Keyed by photo, so each new photo fades and settles in. */}
            <m.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
              className="relative w-[min(100%,calc((100dvh-300px)*var(--ratio)))] touch-pan-y md:w-[min(100%,calc((100dvh-224px)*var(--ratio)))]"
              style={{ "--ratio": photo.width / photo.height } as CSSProperties}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 768px) 1200px, 100vw"
                loading="eager"
                draggable={false}
                className="h-auto w-full select-none md:rounded-2xl"
              />
              <ArrowButton direction="prev" onClick={() => go(-1)} className="absolute top-1/2 left-5 hidden -translate-y-1/2 md:flex" />
              <ArrowButton direction="next" onClick={() => go(1)} className="absolute top-1/2 right-5 hidden -translate-y-1/2 md:flex" />
            </m.div>
          </div>

          <div className="flex flex-col items-center gap-3.5 md:hidden">
            <p className="type-small text-white/60">Tap the arrows to browse</p>
            <div className="flex w-full items-center justify-between">
              <ArrowButton direction="prev" onClick={() => go(-1)} />
              <p className="font-display text-xs font-bold" aria-live="polite">
                {pad(current + 1)} / {pad(count)}
              </p>
              <ArrowButton direction="next" onClick={() => go(1)} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

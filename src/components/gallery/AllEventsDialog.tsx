"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { carSeasons, galleryEvents } from "@/content/gallery";
import { cn } from "@/lib/cn";
import { CloseButton } from "./CloseButton";
import { useModalDialog } from "./useModalDialog";

/** Red "CRT-02" pill used on event headers and in this dialog. */
export function CarTag({ label }: { label: string }) {
  return <span className="type-eyebrow w-fit rounded-full bg-red px-3 py-1.5 text-white">{label}</span>;
}

/**
 * "More events +" pill and the list of every event it opens, grouped by car. Figma: "chip/more"
 * (199:1786) and "Gallery — All events" (199:1727, mobile 200:3267, full screen on mobile).
 */
export function AllEventsButton({ active = false }: { active?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useModalDialog(open);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={cn(
          "type-label rounded-full border border-dashed border-yellow/80 px-5 py-3 whitespace-pre transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
          active ? "bg-yellow text-navy" : "text-yellow hover:bg-yellow/10",
        )}
      >
        More events  +
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        tabIndex={-1}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className={cn(
          "m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy p-0 text-white outline-none backdrop:bg-black/70",
          // Opens with a short rise and fade (CSS @starting-style, no JavaScript).
          "transition-[opacity,translate,display,overlay] transition-discrete duration-300 ease-out starting:open:translate-y-4 starting:open:opacity-0",
          "md:m-auto md:h-fit md:max-h-[calc(100dvh-48px)] md:w-[760px] md:rounded-3xl md:border md:border-white/12",
        )}
      >
        <div className="flex flex-col gap-6 px-5 pt-11 pb-8 md:gap-5 md:px-10 md:pt-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2.5">
              <Eyebrow>Gallery</Eyebrow>
              <h2 id={titleId} className="type-accent-h2 text-white">
                All events.
              </h2>
            </div>
            <CloseButton onClick={() => setOpen(false)} label="Close" className="md:mt-4" />
          </div>

          {carSeasons.map((season) => {
            const events = galleryEvents.filter((e) => e.car === season.car);
            if (events.length === 0) return null;
            return (
              <section key={season.car} aria-label={season.carLabel} className="flex flex-col gap-3 md:gap-2.5">
                <div className="flex items-center gap-3">
                  <CarTag label={season.carLabel} />
                  <p className="type-eyebrow text-white/60">
                    {season.season} · {events.length} {events.length === 1 ? "event" : "events"}
                  </p>
                </div>
                <ul className="flex flex-col gap-3 md:gap-2.5">
                  {events.map((e) => (
                    <li key={e.slug}>
                      <Link
                        href={`/gallery/${e.slug}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/4 p-2.5 transition-colors hover:border-yellow/60 md:gap-5 md:px-3 md:py-2",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
                        )}
                      >
                        <span className="relative h-[72px] w-24 shrink-0 overflow-hidden rounded-[10px] md:w-28">
                          <Image src={e.photos[0].src} alt="" fill sizes="112px" className="object-cover" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                          <span className="type-h3 text-yellow max-md:text-[17px]">{e.title}</span>
                          <span className="type-small text-white/72">{e.description}</span>
                        </span>
                        <span aria-hidden="true" className="font-display text-lg text-white/50 transition-transform group-hover:translate-x-1 md:text-[22px]">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </dialog>
    </>
  );
}

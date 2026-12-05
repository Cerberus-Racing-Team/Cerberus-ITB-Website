"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { carSeasons, pillEvents } from "@/content/gallery";
import { cn } from "@/lib/cn";
import { AllEventsButton } from "./AllEventsDialog";

const pillClass = (active: boolean) =>
  cn(
    "type-label rounded-full px-5 py-3 whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
    active ? "bg-yellow text-navy" : "border border-white/30 text-white hover:border-white hover:bg-white/10",
  );

const carOptions = [{ value: "all", label: "All cars" }, ...carSeasons.map((s) => ({ value: s.car, label: s.carLabel }))];

/** "Car: All cars" pill with a small menu. Each option opens /gallery filtered to that car. */
function CarMenu({ car }: { car: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const valueId = useId();
  const current = carOptions.find((o) => o.value === car) ?? carOptions[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative flex items-center gap-2.5">
      <span id={labelId} className="type-eyebrow text-white/55">
        Car
      </span>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => setOpen((v) => !v)}
        className={pillClass(false)}
      >
        <span id={valueId}>{current.label}</span>
      </button>
      {open && (
        <ul className="absolute top-full left-[42px] z-20 mt-2 flex min-w-40 flex-col rounded-2xl border border-white/14 bg-navy p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)] md:right-0 md:left-auto">
          {carOptions.map((o) => (
            <li key={o.value}>
              <Link
                href={o.value === "all" ? "/gallery" : `/gallery?car=${o.value}`}
                scroll={false}
                aria-current={o.value === current.value ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "type-label block rounded-xl px-4 py-3 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-yellow",
                  o.value === current.value ? "text-yellow" : "text-white",
                )}
              >
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Event pills, "More events +" and the car menu. Figma "filters" (70:915, mobile 177:2302).
 * `active` is the current event slug, or undefined on /gallery ("All events").
 */
export function GalleryFilters({ active, car = "all" }: { active?: string; car?: string }) {
  const pills = pillEvents(active);
  const activeInPills = !active || pills.some((p) => p.slug === active);

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <nav aria-label="Gallery events" className="flex flex-wrap gap-2.5">
        <Link href="/gallery" aria-current={!active ? "page" : undefined} className={pillClass(!active)}>
          All events
        </Link>
        {pills.map((e) => (
          <Link
            key={e.slug}
            href={`/gallery/${e.slug}`}
            aria-current={e.slug === active ? "page" : undefined}
            className={pillClass(e.slug === active)}
          >
            {e.title}
          </Link>
        ))}
        <AllEventsButton active={!activeInPills} />
      </nav>
      <CarMenu car={car} />
    </div>
  );
}

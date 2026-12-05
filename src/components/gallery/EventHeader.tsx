import Link from "next/link";
import type { ReactNode } from "react";
import type { GalleryEvent } from "@/content/gallery";
import { CarTag } from "./AllEventsDialog";

type EventHeaderProps = {
  event: GalleryEvent;
  /** "← Back to all events" above the tag, on event pages. */
  backLink?: boolean;
  /** The "See all photos" button, on /gallery. */
  action?: ReactNode;
};

/** Tag, title and description over a hairline. Figma "header" (70:930 on /gallery, 81:932 on event pages). */
export function EventHeader({ event, backLink, action }: EventHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-white/12 pb-[18px] md:flex-row md:items-end md:justify-between md:gap-6">
      <div className="flex flex-col items-start gap-[9px] md:gap-2.5">
        {backLink && (
          <Link
            href="/gallery"
            className="type-small text-yellow underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
          >
            ← Back to all events
          </Link>
        )}
        <CarTag label={event.carLabel} />
        <h2 className="type-h2 text-yellow">{event.title}</h2>
        <p className="type-body text-white/70">{event.description}</p>
      </div>
      {action}
    </div>
  );
}

import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { sponsors, type Sponsor } from "@/content/sponsors";
import { cn } from "@/lib/cn";

/** Figma insets the logo 24% top/bottom and 14.5% left/right. */
function Logo({ sponsor }: { sponsor: Sponsor }) {
  return (
    <div className="absolute inset-y-[24%] inset-x-[14.5%]">
      <Image src={sponsor.logo} alt={sponsor.name} fill sizes="(min-width: 768px) 280px, 45vw" className="object-contain" />
    </div>
  );
}

/**
 * White tiles with each partner's logo, three per row on desktop and two per row on mobile with
 * the last one centred. Figma: Sponsors "logo-grid" (40:1163); `compact` is the shorter Home
 * "Partners" grid (66:1004, mobile tiles 169×61). A tile with a sponsor URL links to that site.
 */
export function SponsorGrid({ compact = false }: { compact?: boolean }) {
  return (
    <Stagger as="ul" step={0.06} className={cn("flex flex-wrap justify-center gap-3", compact ? "md:gap-5" : "md:gap-6")}>
      {sponsors.map((s) => (
        <StaggerItem
          as="li"
          key={s.name}
          className={cn(
            // No overflow-hidden: it would clip the link's focus outline.
            "relative rounded-2xl bg-white",
            s.url &&
              "transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.35)]",
            compact
              ? "h-[61px] w-[calc(50%-6px)] md:h-[140px] md:w-[calc((100%-40px)/3)]"
              : "h-20 w-[calc(50%-6px)] md:h-[184px] md:w-[calc((100%-48px)/3)]",
          )}
        >
          {s.url ? (
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.name} (opens their website in a new tab)`}
              className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-yellow"
            >
              <Logo sponsor={s} />
            </a>
          ) : (
            <Logo sponsor={s} />
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

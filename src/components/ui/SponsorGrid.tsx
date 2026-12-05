import Image from "next/image";
import { sponsors } from "@/content/sponsors";
import { cn } from "@/lib/cn";

/**
 * White tiles with each partner's logo, three per row on desktop and two per row on mobile with
 * the last one centred. Figma: Sponsors "logo-grid" (40:1163); `compact` is the shorter Home
 * "Partners" grid (66:1004, mobile tiles 169×61).
 */
export function SponsorGrid({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-3", compact ? "md:gap-5" : "md:gap-6")}>
      {sponsors.map((s) => (
        <li
          key={s.name}
          className={cn(
            "relative overflow-hidden rounded-2xl bg-white",
            compact
              ? "h-[61px] w-[calc(50%-6px)] md:h-[140px] md:w-[calc((100%-40px)/3)]"
              : "h-20 w-[calc(50%-6px)] md:h-[184px] md:w-[calc((100%-48px)/3)]",
          )}
        >
          {/* Figma insets the logo 24% top/bottom and 14.5% left/right. */}
          <div className="absolute inset-y-[24%] inset-x-[14.5%]">
            <Image src={s.logo} alt={s.name} fill sizes="(min-width: 768px) 280px, 45vw" className="object-contain" />
          </div>
        </li>
      ))}
    </ul>
  );
}

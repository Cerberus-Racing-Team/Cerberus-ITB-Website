import { BrandPattern } from "@/components/ui/BrandPattern";
import type { Stat } from "@/content/about";
import { cn } from "@/lib/cn";

/**
 * Yellow band of big numbers. Figma: About "Achievements" (38:507) and Home "Stats" (36:330):
 * yellow-to-amber radial fill with a faint navy checker fade.
 */
type StatListProps = {
  stats: Stat[];
  label: string;
  /** Vertical padding: About uses 115 px on desktop, Home 106 px (bands of 320 and 300 px). */
  padding?: string;
};

export function StatList({ stats, label, padding = "py-14 md:py-[115px]" }: StatListProps) {
  return (
    <section
      aria-label={label}
      className={cn("relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#fcd816_28%,#fbbb30_96%)]", padding)}
    >
      <BrandPattern name="checker-fade-navy" opacity={0.07} className="-top-[430px] -left-[177px] h-[1140px] w-[1710px]" />
      <dl className="page-container relative grid grid-cols-2 gap-x-3 gap-y-6 md:flex md:justify-between">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-2 text-navy">
            <dt className="type-eyebrow">{s.label}</dt>
            <dd className="type-stat">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

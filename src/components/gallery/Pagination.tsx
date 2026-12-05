import Link from "next/link";
import { cn } from "@/lib/cn";

type PaginationProps = {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  className?: string;
};

const cell =
  "type-label flex size-10 items-center justify-center rounded-full md:size-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow";
const idle = "border border-white/25 bg-white/4 text-white";

/** Round page buttons with prev/next. Figma "pagination" (199:1824, mobile 200:3334). */
export function Pagination({ page, totalPages, hrefFor, className }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const step = (target: number, label: string, glyph: string) =>
    target < 1 || target > totalPages ? (
      <span aria-hidden="true" className={cn(cell, idle, "opacity-35")}>
        {glyph}
      </span>
    ) : (
      <Link href={hrefFor(target)} scroll={false} aria-label={label} className={cn(cell, idle, "hover:border-white")}>
        {glyph}
      </Link>
    );

  return (
    <nav aria-label="Pages" className={cn("items-center justify-center gap-1.5 pt-4 md:gap-2", className)}>
      {step(page - 1, "Previous page", "←")}
      {pages.map((p) =>
        p === page ? (
          <span key={p} aria-current="page" className={cn(cell, "bg-yellow text-navy")}>
            {p}
          </span>
        ) : (
          <Link key={p} href={hrefFor(p)} scroll={false} aria-label={`Page ${p}`} className={cn(cell, idle, "hover:border-white")}>
            {p}
          </Link>
        ),
      )}
      {step(page + 1, "Next page", "→")}
    </nav>
  );
}

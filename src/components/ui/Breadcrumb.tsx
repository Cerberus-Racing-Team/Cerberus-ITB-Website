import Link from "next/link";
import { Fragment } from "react";
import type { NavItem } from "@/content/site";

/** "Home → About" trail shown in page heroes. The last item is the current page and is not a link. */
export function Breadcrumb({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, i) => {
          const isCurrent = i === items.length - 1;
          return (
            <Fragment key={item.href}>
              {i > 0 && (
                <li aria-hidden="true" className="text-white/60">
                  →
                </li>
              )}
              <li>
                {isCurrent ? (
                  <span aria-current="page">{item.label}</span>
                ) : (
                  <Link
                    href={item.href}
                    className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Page links use `scroll={false}` so Next does not jump to the hero; instead the grid's own top
 * comes into view when the page changes (not on first render).
 */
export function useScrollOnPageChange(page: number) {
  const ref = useRef<HTMLElement>(null);
  const previous = useRef(page);

  useEffect(() => {
    if (previous.current === page) return;
    previous.current = page;
    ref.current?.scrollIntoView({ block: "start" });
  }, [page]);

  return ref;
}

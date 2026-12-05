"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts a stat up to its value the first time it is seen. Only whole numbers animate ("2022",
 * "09"); anything else ("XX+") is shown as is. Years count the last 25 steps instead of from 0.
 * Leading zeros are kept. The final value is in the HTML, so it reads correctly without JavaScript.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduced || !/^\d+$/.test(value)) return;
    const target = Number(value);
    const from = target >= 1900 ? target - 25 : 0;
    const format = (n: number) => String(Math.round(n)).padStart(value.length, "0");
    el.textContent = format(from);
    const controls = animate(from, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = format(n);
      },
    });
    return () => controls.stop();
  }, [seen, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}

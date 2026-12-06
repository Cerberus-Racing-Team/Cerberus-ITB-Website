import type { ReactNode } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/cn";
import { glowBlueLeft } from "@/lib/glow";
import { BrandPattern } from "./BrandPattern";
import { EdgeFade } from "./EdgeFade";
import { Eyebrow } from "./Eyebrow";

type StatementHeroProps = {
  eyebrow: string;
  title: [string, string];
  lead: string;
  /** Big gradient word on the right, e.g. "SOON" or "404". */
  word: string;
  /** Tailwind font-size classes for the word (mobile and desktop). */
  wordSize: string;
  /** Buttons. */
  actions: ReactNode;
  /** Pills under the stripes (Team divisions). */
  chips?: string[];
};

function Chips({ chips, className }: { chips: string[]; className: string }) {
  return (
    <Stagger as="ul" onMount delay={0.7} step={0.05} className={cn("flex flex-wrap gap-2", className)}>
      {chips.map((c) => (
        <StaggerItem
          as="li"
          key={c}
          className="rounded-full border border-white/25 bg-navy/60 px-3.5 py-2 font-display text-[11px] leading-[1.2] font-bold tracking-[0.06em] text-white/80 uppercase"
        >
          {c}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/**
 * Full-height hero with copy on the left and a huge yellow word on the right.
 * Figma: "Team — Revealed Soon" (145:1603, mobile 176:1784) and "404 — Not Found" (115:1156,
 * mobile 178:2050). On mobile the word comes first.
 */
export function StatementHero({ eyebrow, title, lead, word, wordSize, actions, chips }: StatementHeroProps) {
  return (
    <section className="relative overflow-hidden" style={{ backgroundImage: glowBlueLeft }}>
      <BrandPattern
        name="contour-white"
        eager
        opacity={0.06}
        className="top-10 -right-[180px] h-[860px] w-[1000px]"
        mask="radial-gradient(600px 516px at 650px 430px, #000, transparent)"
      />
      <BrandPattern
        name="checker-fade-white"
        opacity={0.07}
        className="top-[520px] -left-[200px] h-[520px] w-[900px]"
        mask="radial-gradient(540px 312px at 270px 364px, #000, transparent)"
      />
      <EdgeFade side="bottom" />

      <div className="page-container relative flex flex-col gap-10 pt-[104px] pb-16 md:min-h-[900px] md:flex-row md:items-center md:justify-between md:gap-5 md:py-[120px]">
        <div className="flex flex-col items-start gap-6 md:w-[640px] md:gap-7">
          <Reveal onMount y={12} delay={0.05}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <h1 className="type-h1">
            <LineReveal
              onMount
              delay={0.15}
              lines={[
                { text: title[0], className: "text-white" },
                { text: title[1], className: "text-yellow" },
              ]}
            />
          </h1>
          <Reveal onMount as="p" delay={0.45} className="type-lead text-white/80">
            {lead}
          </Reveal>
          <Reveal onMount delay={0.6} className="flex flex-col items-start gap-4 sm:flex-row">
            {actions}
          </Reveal>
          {chips && <Chips chips={chips} className="pt-6 md:hidden" />}
        </div>

        <div className="order-first flex flex-col gap-6 md:order-none md:w-[540px] md:shrink-0">
          <div aria-hidden="true" className="flex flex-col gap-3 md:items-end">
            <Reveal onMount y={48} delay={0.25} className={cn("relative font-display leading-none font-bold tracking-[-0.04em]", wordSize)}>
              {/* Offset ghost outline behind the gradient word. */}
              <span className="absolute top-0 left-0 translate-x-3 -translate-y-3 text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.12)] md:translate-x-5 md:-translate-y-5">
                {word}
              </span>
              <span className="relative bg-linear-to-b from-yellow to-amber bg-clip-text text-transparent">{word}</span>
            </Reveal>
            <div className="flex w-full flex-col gap-1.5">
              <span className="h-1.5 w-full origin-left animate-grow-x rounded-[3px] bg-yellow [animation-delay:0.5s] md:origin-right" />
              <span className="h-1.5 w-3/5 origin-left animate-grow-x rounded-[3px] bg-red [animation-delay:0.65s] md:ml-auto md:origin-right" />
            </div>
          </div>
          {chips && <Chips chips={chips} className="hidden justify-end md:flex" />}
        </div>
      </div>
    </section>
  );
}

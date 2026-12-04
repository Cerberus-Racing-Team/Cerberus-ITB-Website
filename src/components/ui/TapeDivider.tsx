import { cn } from "@/lib/cn";
import { SlashesMark } from "./icons";

const RED_TEXT = "DESIGN  /  SIMULATE  /  MANUFACTURE  /  TEST  /  RACE  /  ";
const YELLOW_TEXT = "STRENGTH  •  RESILIENCE  •  UNITY  •  ";

// Seconds per loop. One loop moves the tape by one run (the phrase ×10): about 4,900 px for red
// and 3,200 px for yellow at desktop size, so both drift at roughly 16 px/s.
const RED_LOOP_S = 300;
const YELLOW_LOOP_S = 200;

type TapeProps = { text: string; className: string; loopSeconds: number; reverse?: boolean };

/** One tape: the phrase repeated, twice over, scrolled by half its width so the loop is seamless. */
function Tape({ text, className, loopSeconds, reverse }: TapeProps) {
  const run = text.repeat(10);
  return (
    <div className={cn("absolute -left-1/2 flex w-[200%] items-center overflow-hidden px-6", className)}>
      <div
        className={cn("flex w-max", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        style={{ animationDuration: `${loopSeconds}s` }}
      >
        <span className="type-label whitespace-pre">{run}</span>
        <span className="type-label whitespace-pre">{run}</span>
      </div>
    </div>
  );
}

/**
 * Crossed red and yellow tapes between sections. Figma: "Divider / Tape" (133:1301, 1440×130)
 * and "Divider / Tape / Mobile" (168:1506, 390×110). Decorative, so hidden from screen readers.
 * Pages pull it up over the hero's bottom edge with a negative margin.
 */
export function TapeDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative h-[110px] overflow-hidden md:h-[130px]", className)}>
      <SlashesMark className="absolute top-2 left-6 h-6 w-[72px] md:left-[250px] md:h-10 md:w-[120px]" />
      <Tape
        text={RED_TEXT}
        loopSeconds={RED_LOOP_S}
        className="top-[34px] h-7 -rotate-6 bg-red text-white md:top-[39px] md:h-[34px] md:-rotate-[2.2deg]"
      />
      <Tape
        text={YELLOW_TEXT}
        loopSeconds={YELLOW_LOOP_S}
        reverse
        className="top-[49px] h-[34px] rotate-4 bg-linear-to-r from-yellow to-amber text-navy md:top-[61px] md:h-[42px] md:rotate-[1.3deg]"
      />
    </div>
  );
}

import { cn } from "@/lib/cn";

/** Round 44 px "×" button of the gallery dialogs (Figma "close": 10% white fill, 35% white ring). */
export function CloseButton({ onClick, label, className }: { onClick: () => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "relative size-11 shrink-0 rounded-full border border-white/35 bg-white/10 transition-colors hover:bg-white/20",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow",
        className,
      )}
    >
      <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-0.5 w-[18px] -translate-1/2 rotate-45 rounded-[1px] bg-white" />
      <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-0.5 w-[18px] -translate-1/2 -rotate-45 rounded-[1px] bg-white" />
    </button>
  );
}

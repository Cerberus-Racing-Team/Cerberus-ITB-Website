import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** Logo icon + "CERBERUS RACING TEAM" wordmark, linking home. Desktop size from lg up. */
export function BrandLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Cerberus Racing Team ITB, home"
      className={cn(
        "flex shrink-0 items-center gap-2.5 lg:gap-3.5",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow",
        className,
      )}
    >
      <Image
        src="/images/brand/logo-icon-white.svg"
        alt=""
        width={44}
        height={49}
        loading="eager"
        className="h-[35px] w-auto lg:h-[49px]"
      />
      <Image
        src="/images/brand/wordmark-white.webp"
        alt=""
        width={1062}
        height={193}
        loading="eager"
        className="h-[19.5px] w-auto lg:h-[27px]"
      />
    </Link>
  );
}

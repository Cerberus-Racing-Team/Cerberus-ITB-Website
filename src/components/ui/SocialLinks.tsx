import type { ComponentType, SVGProps } from "react";
import { socials, type SocialLink } from "@/content/site";
import { InstagramIcon, LinkedInIcon, TikTokIcon, YouTubeIcon } from "./icons";

const iconFor: Record<SocialLink["id"], ComponentType<SVGProps<SVGSVGElement>>> = {
  tiktok: TikTokIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
};

/** Round outlined social buttons. Accounts without a URL yet are left out. */
export function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {socials
        .filter((s): s is SocialLink & { href: string } => s.href !== null)
        .map((s) => {
          const Icon = iconFor[s.id];
          return (
            <li key={s.id}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-yellow hover:text-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
              >
                <Icon className="size-[18px]" />
              </a>
            </li>
          );
        })}
    </ul>
  );
}

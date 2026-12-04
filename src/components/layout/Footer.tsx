import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { allPages, site } from "@/content/site";
import { RacingStripe } from "./RacingStripe";

// Maroon glow bottom-left and blue glow right, positioned as in the Figma footer (same ratios on desktop and mobile).
const glow =
  "radial-gradient(ellipse 40% 40% at 10% 70%, rgba(102,23,15,0.25), transparent)," +
  "radial-gradient(ellipse 55% 55% at 88% 40%, rgba(9,43,117,0.7), transparent)";

const linkClass =
  "type-small text-white/72 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow";

/** Figma: "Footer" (34:241, 1440 wide) and "Footer / Mobile" (168:1466, 390 wide). */
export function Footer() {
  return (
    <footer className="bg-navy">
      <RacingStripe />

      <div className="relative overflow-hidden" style={{ backgroundImage: glow }}>
        <Image
          src="/images/brand/contour-white.webp"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.03]"
        />

        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-9 px-5 pt-12 pb-10 md:flex-row md:gap-20 md:px-10 md:pt-[88px] md:pb-16 desktop:px-[120px]">
          <div className="flex flex-col gap-6 md:w-[400px] md:shrink-0">
            <Link
              href="/"
              aria-label="Cerberus Racing Team ITB, home"
              className="w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow"
            >
              <Image
                src="/images/brand/logo-white-outline.webp"
                alt=""
                width={816}
                height={896}
                className="h-[69px] w-auto md:h-[92px]"
              />
            </Link>
            <p className="type-accent-h3 text-white">
              Strength, Resilience,
              <br />
              and Unity.
            </p>
            <p className="type-small text-white/72">{site.description}</p>
          </div>

          <div className="flex gap-7 md:gap-20">
            <nav aria-labelledby="footer-explore" className="flex flex-col gap-3.5 md:gap-4">
              <h2 id="footer-explore" className="type-label text-yellow">
                Explore
              </h2>
              <ul className="flex flex-col gap-3.5 md:gap-4">
                {allPages.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex min-w-0 flex-col gap-3.5 md:gap-4">
              <h2 className="type-label text-yellow">Contact</h2>
              <a href={`mailto:${site.email}`} className={`${linkClass} break-words`}>
                {site.email}
              </a>
              <address className="type-small flex flex-col gap-3.5 text-white/72 not-italic md:gap-4">
                {site.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="type-eyebrow mx-auto flex max-w-[1440px] flex-col gap-1 px-5 pt-5 pb-6 text-white/45 md:flex-row md:justify-between md:px-10 md:pt-6 md:pb-8 desktop:px-[120px]">
          <p>{site.copyright}</p>
          <p>{site.motto}</p>
        </div>
      </div>
    </footer>
  );
}

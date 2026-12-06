import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatementHero } from "@/components/ui/StatementHero";
import { teamSoon } from "@/content/team";

export const metadata: Metadata = pageMetadata({ title: "Team", description: teamSoon.lead, path: "/team" });

/** Figma: "Team — Revealed Soon" (desktop 145:1602, mobile 176:1783). */
export default function TeamPage() {
  return (
    <StatementHero
      eyebrow={teamSoon.eyebrow}
      title={teamSoon.title}
      lead={teamSoon.lead}
      word="SOON"
      wordSize="text-[88px] md:text-[150px]"
      chips={teamSoon.divisions}
      actions={
        <>
          <ButtonLink href="/about">Get to know us</ButtonLink>
          <ButtonLink href="/cars" variant="outline-muted">
            See the cars
          </ButtonLink>
        </>
      }
    />
  );
}

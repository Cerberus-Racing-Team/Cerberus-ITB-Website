import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatementHero } from "@/components/ui/StatementHero";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Figma: "404 — Not Found" (desktop 115:1155, mobile 178:2049). */
export default function NotFound() {
  return (
    <StatementHero
      eyebrow="Error 404 · Page not found"
      title={["Looks like we", "went off track."]}
      lead="The page you're looking for has moved, been renamed, or never made it to the grid. Head back to the pits and pick another lap."
      word="404"
      wordSize="text-[120px] md:text-[210px]"
      actions={
        <>
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/cars" variant="outline-muted">
            See the cars
          </ButtonLink>
        </>
      }
    />
  );
}

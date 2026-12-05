import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BrandPattern } from "@/components/ui/BrandPattern";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EdgeFade } from "@/components/ui/EdgeFade";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { channels, faq, visit, type Channel } from "@/content/contact";
import { glowBlueLeft, glowBlueRight, sectionGlow } from "@/lib/glow";

function ChannelCard({ channel }: { channel: Channel }) {
  const body = (
    <>
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="type-eyebrow text-yellow">{channel.label}</span>
        <span className="type-body break-words text-white">{channel.value}</span>
      </span>
      {channel.href && <ArrowUpRightIcon className="size-[18px] shrink-0 text-white" />}
    </>
  );
  const cardClass =
    "flex items-center justify-between gap-4 rounded-2xl border border-white/14 bg-blue/30 px-6 py-5";
  if (!channel.href) return <div className={cardClass}>{body}</div>;
  const external = channel.href.startsWith("http");
  return (
    <a
      href={channel.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${cardClass} transition-colors hover:border-yellow/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow`}
    >
      {body}
    </a>
  );
}

/** Figma "Reach Us" (40:1376, mobile 176:2418): contact cards and the message form. */
export function ReachUs({ form }: { form: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-24 md:pb-[120px]" style={{ backgroundImage: glowBlueLeft }}>
      <EdgeFade side="top" />
      <EdgeFade side="bottom" />
      <div className="page-container relative flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
        <div className="flex flex-col gap-6 md:w-[520px] md:shrink-0">
          <SectionIntro eyebrow="How to reach us" title="Say hello." />
          <Stagger as="ul" step={0.07} className="flex flex-col gap-3">
            {channels.map((c) => (
              <StaggerItem as="li" key={c.label}>
                <ChannelCard channel={c} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal delay={0.15} className="flex flex-1">
          {form}
        </Reveal>
      </div>
    </section>
  );
}

/** Figma "Visit" (40:1450, mobile 176:2477). The static map screenshot becomes a live embed. */
export function Visit() {
  return (
    <section
      className="relative overflow-hidden pt-6 pb-16 md:pt-10 md:pb-[120px]"
      style={{
        backgroundImage: sectionGlow({
          maroon: { at: "10% 70%", alpha: 0.22 },
          blue: { at: "88% 40%", alpha: 0.65 },
        }),
      }}
    >
      <EdgeFade side="top" />
      <EdgeFade side="bottom" />
      <div className="page-container relative flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
        <Reveal className="w-full md:w-[700px] md:shrink-0">
          <iframe
            title="Map of Institut Teknologi Bandung, Ganesha campus"
            src={visit.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[260px] w-full rounded-3xl border-0 md:h-[440px]"
          />
        </Reveal>
        <Stagger step={0.08} delay={0.1} className="flex flex-col items-start gap-5">
          <StaggerItem>
            <Eyebrow>{visit.eyebrow}</Eyebrow>
          </StaggerItem>
          <StaggerItem>
            <h2 className="type-accent-h2 text-white">{visit.title}</h2>
          </StaggerItem>
          <StaggerItem as="p" className="type-h3 text-yellow">
            {visit.place}
          </StaggerItem>
          <StaggerItem as="p" className="type-body text-white/72">
            {visit.text}
          </StaggerItem>
          <StaggerItem>
            <ButtonLink href={visit.mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline-muted">
              Open in Google Maps
            </ButtonLink>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

/** Figma "FAQ" (40:1465, mobile 176:2488). Native <details>, so it works without JavaScript. */
export function Faq() {
  return (
    <section className="relative overflow-hidden py-20 md:py-[120px]" style={{ backgroundImage: glowBlueRight }}>
      <BrandPattern
        name="contour-white"
        opacity={0.09}
        className="top-6 -right-[306px] h-[800px] w-[900px]"
        mask="radial-gradient(540px 480px at 450px 400px, #000, transparent)"
      />
      <EdgeFade side="top" />
      <div className="page-container relative flex flex-col gap-10 md:gap-12">
        <SectionIntro eyebrow={faq.eyebrow} title={faq.title} />
        <Stagger step={0.08}>
          {faq.items.map((item, i) => (
            <StaggerItem key={item.question}>
              <details open={i === 0} className="group border-t border-white/12 py-6 md:py-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow [&::-webkit-details-marker]:hidden">
                  <h3 className="type-accent-h3 text-white">{item.question}</h3>
                  <span aria-hidden="true" className="type-h3 text-yellow">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">–</span>
                  </span>
                </summary>
                <p className="type-body mt-3.5 max-w-[800px] text-white/72">{item.answer}</p>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

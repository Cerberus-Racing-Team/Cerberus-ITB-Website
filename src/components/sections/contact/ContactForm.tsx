"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { site } from "@/content/site";

const inputClass =
  "type-body w-full rounded-xl border border-white/18 bg-navy/60 px-[18px] py-[15px] text-white placeholder:text-white/40 focus:border-yellow focus:outline-none";
const labelClass = "type-eyebrow text-white/55";

/**
 * "Drop a line" form (Figma 40:1415). Not connected to any service yet (user decision,
 * 2026-12-05): submitting never sends data anywhere and shows where to email instead.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Without this the browser would submit to the current URL and put the answers in it.
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-1 flex-col gap-5 rounded-3xl border border-white/14 bg-blue/30 p-6 md:p-10"
    >
      <h3 className="type-h3 text-white">Drop a line</h3>
      <p className="type-small text-white/72">We answer within 48 hours, usually sooner.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2.5">
          <span className={labelClass}>Name</span>
          <input name="name" autoComplete="name" required placeholder="Your name" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2.5">
          <span className={labelClass}>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="your@email.com"
            className={inputClass}
          />
        </label>
      </div>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>Organisation</span>
        <input
          name="organisation"
          autoComplete="organization"
          placeholder="Company or university (optional)"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us a bit about what you have in mind…"
          className={`${inputClass} h-[140px] resize-y`}
        />
      </label>

      <button
        type="submit"
        className="type-label inline-flex w-fit items-center gap-3.5 rounded-full bg-yellow py-4 pr-6 pl-7 text-navy transition-[background-color,box-shadow,gap] duration-200 hover:gap-[18px] hover:bg-amber hover:shadow-[0_6px_9px_rgba(252,216,22,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow"
      >
        Send message
        <ArrowRightIcon className="size-4" />
      </button>

      <p role="status" className="type-small text-yellow">
        {submitted && (
          <>
            This form isn&apos;t connected yet, so nothing was sent. Please email us at{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

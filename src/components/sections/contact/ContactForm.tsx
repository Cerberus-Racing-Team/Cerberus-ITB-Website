"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";
import { ArrowRightIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { contactLimits, type ContactValues } from "@/lib/contact";

const inputClass =
  "type-body w-full rounded-xl border border-white/18 bg-navy/60 px-[18px] py-[15px] text-white placeholder:text-white/40 focus:border-yellow focus:outline-none aria-invalid:border-red";
const labelClass = "type-eyebrow text-white/55";
const errorClass = "type-small text-[#ff8a7d]";

const initialState: ContactState = { status: "idle" };

/**
 * "Drop a line" form (Figma 40:1415). Sends through the `sendContactMessage` Server Action, which
 * emails the team via Resend. After an invalid or failed submit the typed text is kept (the
 * returned values become the fields' defaults, which React's post-submit form reset restores).
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  // When the page became usable; the server rejects forms sent faster than a person could type.
  // Always the first-load time, so a quick retry after an error is not mistaken for a bot. It is
  // written again after every submit because React clears form fields once the action finishes.
  const loadedAt = useRef(0);
  const startedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!loadedAt.current) loadedAt.current = Date.now();
    if (startedAt.current) startedAt.current.value = String(loadedAt.current);
  }, [state]);

  const values: Partial<ContactValues> = "values" in state ? state.values : {};
  const errors = state.status === "invalid" ? state.errors : {};
  const field = (name: keyof ContactValues) => ({
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const fieldError = (name: keyof ContactValues) =>
    errors[name] && (
      <span id={`contact-${name}-error`} className={errorClass}>
        {errors[name]}
      </span>
    );

  return (
    <form
      action={formAction}
      noValidate
      className="relative flex w-full flex-col gap-5 rounded-3xl border border-white/14 bg-blue/30 p-6 md:p-10"
    >
      <h3 className="type-h3 text-white">Drop a line</h3>
      <p className="type-small text-white/72">We answer within 48 hours, usually sooner.</p>

      {/* Spam traps: a timestamp, and a field hidden from people and screen readers that bots fill in. */}
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2.5">
          <span className={labelClass}>Name</span>
          <input
            {...field("name")}
            autoComplete="name"
            required
            maxLength={contactLimits.name}
            placeholder="Your name"
            className={inputClass}
          />
          {fieldError("name")}
        </label>
        <label className="flex flex-col gap-2.5">
          <span className={labelClass}>Email</span>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            required
            maxLength={contactLimits.email}
            placeholder="your@email.com"
            className={inputClass}
          />
          {fieldError("email")}
        </label>
      </div>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>Organisation</span>
        <input
          {...field("organisation")}
          autoComplete="organization"
          maxLength={contactLimits.organisation}
          placeholder="Company or university (optional)"
          className={inputClass}
        />
        {fieldError("organisation")}
      </label>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>Message</span>
        <textarea
          {...field("message")}
          required
          rows={5}
          maxLength={contactLimits.message}
          placeholder="Tell us a bit about what you have in mind…"
          className={`${inputClass} h-[140px] resize-y`}
        />
        {fieldError("message")}
      </label>

      <button
        type="submit"
        disabled={pending}
        className={cn(
          "type-label inline-flex w-fit items-center gap-3.5 rounded-full bg-yellow py-4 pr-6 pl-7 text-navy transition-[background-color,box-shadow,gap,opacity] duration-200",
          "hover:gap-[18px] hover:bg-amber hover:shadow-[0_6px_9px_rgba(252,216,22,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow",
          "disabled:cursor-wait disabled:opacity-70 disabled:hover:gap-3.5",
        )}
      >
        {pending ? "Sending…" : "Send message"}
        <ArrowRightIcon className="size-4" />
      </button>

      <p role="status" aria-live="polite" className="type-small">
        {state.status === "sent" && (
          <span className="text-yellow">Thanks, your message is on its way. We&apos;ll reply to your email soon.</span>
        )}
        {state.status === "invalid" && <span className={errorClass}>Please check the highlighted fields.</span>}
        {state.status === "limited" && (
          <span className={errorClass}>
            You&apos;ve sent a few messages already. Please try again in a little while, or email us at{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              {site.email}
            </a>
            .
          </span>
        )}
        {state.status === "failed" && (
          <span className={errorClass}>
            Sorry, the message couldn&apos;t be sent. Please email us at{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              {site.email}
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}

"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { site } from "@/content/site";
import { contactEmail, validateContact, type ContactErrors, type ContactValues } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rateLimit";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; values: ContactValues; errors: ContactErrors }
  | { status: "failed"; values: ContactValues }
  | { status: "limited"; values: ContactValues };

/** Forms filled in faster than this (ms after the page loaded) are treated as bots. */
const MIN_FILL_MS = 3000;

const MINUTE = 60_000;
// Counted only for messages that pass validation and are about to be sent (best effort per server
// instance, see createRateLimiter). The total cap keeps a flood from using up the Resend quota.
const perIp = createRateLimiter({ limit: 3, windowMs: 10 * MINUTE });
const perSender = createRateLimiter({ limit: 3, windowMs: 60 * MINUTE });
const total = createRateLimiter({ limit: 30, windowMs: 60 * MINUTE });

/** Client IP as reported by the platform (Vercel sets x-real-ip and x-forwarded-for). */
async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/**
 * Sends the Contact form to the team's inbox through Resend.
 * Config (server-side only, never in git): RESEND_API_KEY, plus optional CONTACT_TO (default: the
 * team Gmail) and CONTACT_FROM (default: Resend's shared test sender, which can only deliver to the
 * address the Resend account was created with, until a domain is verified).
 * The recipient is fixed here, so visitors cannot use the form to email anyone else.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Spam traps: a field humans never see, and a minimum time between page load and submit.
  // Bots get a fake "sent" so they learn nothing.
  // startedAt must be a real timestamp at least MIN_FILL_MS old: empty ("" → 0), missing and future
  // values fail. No upper bound, so a tab left open overnight still sends.
  const startedAt = Number(formData.get("startedAt"));
  const elapsed = Date.now() - startedAt;
  if (formData.get("website") || !(startedAt > 0) || elapsed < MIN_FILL_MS) {
    return { status: "sent" };
  }

  const { values, errors } = validateContact(formData);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  // Checked in this order so a refused IP does not use up the sender's or the site's allowance.
  if (!perIp.take(await clientIp()) || !perSender.take(values.email.toLowerCase()) || !total.take("all")) {
    console.warn("Contact form: rate limit reached, message not sent.");
    return { status: "limited", values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, message not sent.");
    return { status: "failed", values };
  }

  const { subject, text, html } = contactEmail(values);
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM || "Cerberus Website <onboarding@resend.dev>",
    to: process.env.CONTACT_TO || site.email,
    replyTo: values.email,
    subject,
    text,
    html,
  });

  if (error) {
    console.error("Contact form: Resend rejected the message:", error.name, error.message);
    return { status: "failed", values };
  }
  return { status: "sent" };
}

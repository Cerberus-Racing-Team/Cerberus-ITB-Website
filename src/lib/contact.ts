/** Fields of the Contact page form ("Drop a line"). */
export type ContactValues = { name: string; email: string; organisation: string; message: string };

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const contactLimits = { name: 100, email: 200, organisation: 150, messageMin: 10, message: 5000 };

// Deliberately simple: one "@", a dot in the domain, no spaces. The real check is the reply.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: FormDataEntryValue | null) => (typeof value === "string" ? value.trim() : "");

/** Reads and checks the form on the server. Never trust the browser's `required` alone. */
export function validateContact(form: Pick<FormData, "get">): { values: ContactValues; errors: ContactErrors } {
  const values: ContactValues = {
    name: text(form.get("name")),
    email: text(form.get("email")),
    organisation: text(form.get("organisation")),
    message: text(form.get("message")),
  };
  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Please tell us your name.";
  else if (values.name.length > contactLimits.name) errors.name = `Keep it under ${contactLimits.name} characters.`;

  if (!values.email) errors.email = "Please add your email so we can reply.";
  else if (values.email.length > contactLimits.email || !EMAIL.test(values.email))
    errors.email = "That email address doesn't look right.";

  if (values.organisation.length > contactLimits.organisation)
    errors.organisation = `Keep it under ${contactLimits.organisation} characters.`;

  if (values.message.length < contactLimits.messageMin) errors.message = "Please write a little more.";
  else if (values.message.length > contactLimits.message)
    errors.message = `Keep it under ${contactLimits.message} characters.`;

  return { values, errors };
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Plain-text and HTML bodies of the email the team receives. Visitor input is escaped in the HTML. */
export function contactEmail(values: ContactValues): { subject: string; text: string; html: string } {
  const org = values.organisation || "—";
  const subject = `Website message from ${values.name}`.replace(/[\r\n]+/g, " ").slice(0, 150);
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Organisation: ${org}`,
    "",
    values.message,
    "",
    "— Sent from the Contact page of the Cerberus website. Reply to answer the sender directly.",
  ].join("\n");
  const html = `<p><strong>Name:</strong> ${escapeHtml(values.name)}<br><strong>Email:</strong> ${escapeHtml(values.email)}<br><strong>Organisation:</strong> ${escapeHtml(org)}</p><p style="white-space:pre-wrap">${escapeHtml(values.message)}</p><p style="color:#888;font-size:12px">Sent from the Contact page of the Cerberus website. Reply to answer the sender directly.</p>`;
  return { subject, text, html };
}

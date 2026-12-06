import { describe, expect, it } from "vitest";
import { contactEmail, validateContact } from "./contact";

const form = (fields: Record<string, string>) => ({ get: (key: string) => fields[key] ?? null });

describe("validateContact", () => {
  it("accepts a complete message and trims it", () => {
    const { values, errors } = validateContact(
      form({ name: "  Ayu  ", email: "ayu@example.com", organisation: "", message: "Hello, we would like to visit." }),
    );
    expect(errors).toEqual({});
    expect(values.name).toBe("Ayu");
  });

  it("flags missing and malformed fields", () => {
    const { errors } = validateContact(form({ name: "", email: "not-an-email", message: "hi" }));
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects overly long input", () => {
    const { errors } = validateContact(
      form({ name: "x".repeat(101), email: "a@b.co", organisation: "y".repeat(151), message: "z".repeat(5001) }),
    );
    expect(Object.keys(errors).sort()).toEqual(["message", "name", "organisation"]);
  });
});

describe("contactEmail", () => {
  it("escapes HTML and keeps the subject on one line", () => {
    const { subject, html, text } = contactEmail({
      name: "Eve\r\nBcc: x@y.z",
      email: "eve@example.com",
      organisation: "<b>Org</b>",
      message: "<script>alert(1)</script>",
    });
    expect(subject).not.toMatch(/[\r\n]/);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(text).toContain("<script>alert(1)</script>");
  });
});

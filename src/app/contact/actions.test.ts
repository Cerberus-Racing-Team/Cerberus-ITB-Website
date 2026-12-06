import { beforeEach, describe, expect, it, vi } from "vitest";

// No real email is ever sent: Resend and the request headers are mocked.
const send = vi.fn<(payload: unknown) => Promise<{ data: { id: string }; error: null }>>(async () => ({
  data: { id: "test" },
  error: null,
}));
let ip = "203.0.113.1";

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-real-ip": ip }),
}));

async function loadAction() {
  // Fresh module per test, so the in-memory rate limits start empty.
  vi.resetModules();
  return (await import("./actions")).sendContactMessage;
}

function form(fields: Record<string, string>) {
  const fd = new FormData();
  const base = {
    name: "Ayu",
    email: "ayu@example.com",
    organisation: "",
    message: "Hello, we would like to visit the workshop.",
    startedAt: String(Date.now() - 10_000),
    website: "",
  };
  for (const [k, v] of Object.entries({ ...base, ...fields })) fd.set(k, v);
  return fd;
}

const idle = { status: "idle" } as const;

beforeEach(() => {
  send.mockClear();
  ip = "203.0.113.1";
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_TO", "");
  vi.stubEnv("CONTACT_FROM", "");
});

describe("sendContactMessage", () => {
  it("sends a valid message to the team with the visitor as Reply-To", async () => {
    const action = await loadAction();
    expect(await action(idle, form({}))).toEqual({ status: "sent" });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0]).toMatchObject({ to: "cerberusracingitb@gmail.com", replyTo: "ayu@example.com" });
  });

  it("drops bot submissions silently (honeypot or too fast)", async () => {
    const action = await loadAction();
    expect(await action(idle, form({ website: "http://spam.example" }))).toEqual({ status: "sent" });
    expect(await action(idle, form({ startedAt: String(Date.now()) }))).toEqual({ status: "sent" });
    expect(await action(idle, form({ startedAt: "" }))).toEqual({ status: "sent" });
    expect(await action(idle, form({ startedAt: String(Date.now() + 60_000) }))).toEqual({ status: "sent" });
    expect(send).not.toHaveBeenCalled();
  });

  it("limits one IP to 3 messages per 10 minutes", async () => {
    const action = await loadAction();
    for (let i = 0; i < 3; i++) {
      expect((await action(idle, form({ email: `p${i}@example.com` }))).status).toBe("sent");
    }
    expect((await action(idle, form({ email: "p9@example.com" }))).status).toBe("limited");
    expect(send).toHaveBeenCalledTimes(3);
    ip = "203.0.113.2";
    expect((await action(idle, form({ email: "other@example.com" }))).status).toBe("sent");
  });

  it("limits one sender email to 3 messages per hour, across IPs", async () => {
    const action = await loadAction();
    for (let i = 0; i < 3; i++) {
      ip = `198.51.100.${i}`;
      expect((await action(idle, form({}))).status).toBe("sent");
    }
    ip = "198.51.100.99";
    expect((await action(idle, form({ email: "AYU@example.com" }))).status).toBe("limited");
  });

  it("caps the total at 30 messages per hour", async () => {
    const action = await loadAction();
    for (let i = 0; i < 30; i++) {
      ip = `192.0.2.${i}`;
      expect((await action(idle, form({ email: `u${i}@example.com` }))).status).toBe("sent");
    }
    ip = "192.0.2.200";
    expect((await action(idle, form({ email: "late@example.com" }))).status).toBe("limited");
    expect(send).toHaveBeenCalledTimes(30);
  });

  it("does not count invalid submissions against the limit", async () => {
    const action = await loadAction();
    for (let i = 0; i < 5; i++) expect((await action(idle, form({ email: "nope" }))).status).toBe("invalid");
    expect((await action(idle, form({}))).status).toBe("sent");
  });

  it("reports a failure when no API key is configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const action = await loadAction();
    expect((await action(idle, form({}))).status).toBe("failed");
    expect(send).not.toHaveBeenCalled();
  });
});

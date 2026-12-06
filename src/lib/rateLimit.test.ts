import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  it("allows up to the limit inside the window, per key", () => {
    const rl = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(rl.take("a", 0)).toBe(true);
    expect(rl.take("a", 100)).toBe(true);
    expect(rl.take("a", 200)).toBe(false);
    expect(rl.take("b", 200)).toBe(true);
  });

  it("frees a slot once the oldest hit leaves the window", () => {
    const rl = createRateLimiter({ limit: 2, windowMs: 1000 });
    rl.take("a", 0);
    rl.take("a", 500);
    expect(rl.take("a", 999)).toBe(false);
    expect(rl.take("a", 1000)).toBe(true);
  });

  it("does not count refused attempts", () => {
    const rl = createRateLimiter({ limit: 1, windowMs: 1000 });
    rl.take("a", 0);
    for (let t = 1; t < 1000; t += 100) rl.take("a", t);
    expect(rl.take("a", 1000)).toBe(true);
  });
});

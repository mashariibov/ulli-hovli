import { describe, it, expect } from "vitest";
import { calculateQuote } from "./pricing";

const base = { people: 5, services: [], meal: "none", rooms: [], nights: 0, transport: "No transport needed" };

describe("pricing", () => {
  it("5 people entry + 100k meal = 1 000 000", () => {
    expect(calculateQuote({ ...base, services: ["entry"], meal: "standard" }).total).toBe(1_000_000);
  });
  it("blacksmith is per order, not per person", () => {
    expect(calculateQuote({ ...base, services: ["blacksmith"] }).total).toBe(300_000);
  });
  it("guesthouse and transport are excluded from total", () => {
    const q = calculateQuote({ ...base, rooms: [{ guests: 2 }], nights: 1, transport: "Custom route" });
    expect(q.total).toBe(0);
    expect(q.pending.length).toBe(2);
  });
});

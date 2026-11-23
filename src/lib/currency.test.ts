import { describe, it, expect } from "vitest";
import { formatMoney, CURRENCIES } from "./currency";

describe("currency", () => {
  it("offers 14 currencies including new tourist ones", () => {
    expect(CURRENCIES).toHaveLength(14);
    for (const c of ["AED", "SAR", "CNY", "JPY", "KRW", "TRY", "KZT", "TMT", "INR"]) expect(CURRENCIES).toContain(c);
  });
  it("converts 100 000 UZS", () => {
    expect(formatMoney(100_000, "UZS")).toBe("100 000 UZS");
    expect(formatMoney(127_000, "USD")).toBe("$10");
    expect(formatMoney(150_000, "INR")).toBe("₹1,000");
  });
});

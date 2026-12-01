import { describe, it, expect } from "vitest";
import { formatMoney, formatPriceText, CURRENCIES } from "./currency";

describe("currency", () => {
  it("offers exactly eight visitor currencies", () => {
    expect(CURRENCIES).toEqual(["UZS", "USD", "EUR", "RUB", "TRY", "KZT", "TMT", "CNY"]);
  });
  it("converts 100 000 UZS", () => {
    expect(formatMoney(100_000, "UZS")).toBe("100 000 UZS");
    expect(formatMoney(127_000, "USD")).toBe("$10");
    expect(formatMoney(150_000, "KZT")).toBe("6,000 ₸");
  });
  it("formats embedded prices and ranges without changing non-price numbers", () => {
    expect(formatPriceText("1680 · {price:127000}–{price:254000} / person", "USD")).toBe("1680 · $10–$20 / person");
  });
  it("converts existing prices in Uzbek, Russian, Arabic and Chinese prose", () => {
    for (const suffix of ["UZS", "so‘m", "сум", "سوم أوزبكي", "乌兹别克斯坦苏姆"]) {
      expect(formatPriceText(`127 000–254 000 ${suffix}`, "USD")).toBe("$10 – $20");
    }
    expect(formatPriceText("127 000 إلى 254 000 سوم أوزبكي", "USD")).toBe("$10 إلى $20");
  });
});

import { useSyncExternalStore } from "react";

export const CURRENCIES = ["UZS", "USD", "EUR", "RUB", "GBP", "AED", "SAR", "CNY", "JPY", "KRW", "TRY", "KZT", "TMT", "INR"] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Approximate UZS per 1 unit of currency (display estimate only; bookings are in UZS). */
export const RATES: Record<Currency, number> = {
  UZS: 1, USD: 12_700, EUR: 14_700, RUB: 158, GBP: 16_900,
  AED: 3_460, SAR: 3_390, CNY: 1_760, JPY: 84, KRW: 9.2, TRY: 300, KZT: 25, TMT: 3_630, INR: 150,
};
const SYMBOL: Record<Currency, string> = {
  UZS: "UZS", USD: "$", EUR: "€", RUB: "₽", GBP: "£",
  AED: "AED ", SAR: "SAR ", CNY: "CN¥", JPY: "¥", KRW: "₩", TRY: "₺", KZT: "₸", TMT: "TMT ", INR: "₹",
};

export function formatMoney(uzs: number, c: Currency) {
  if (c === "UZS") return `${uzs.toLocaleString("en-US").replace(/,/g, " ")} UZS`;
  const v = uzs / RATES[c];
  const s = v.toLocaleString("en-US", { maximumFractionDigits: v < 100 ? 2 : 0 });
  return c === "RUB" || c === "KZT" ? `${s} ${SYMBOL[c]}` : `${SYMBOL[c]}${s}`;
}

const KEY = "uh-currency";
const listeners = new Set<() => void>();
function read(): Currency {
  if (typeof window === "undefined") return "UZS";
  const v = window.localStorage.getItem(KEY);
  return (CURRENCIES as readonly string[]).includes(v ?? "") ? (v as Currency) : "UZS";
}
export function setCurrency(c: Currency) {
  window.localStorage.setItem(KEY, c);
  listeners.forEach((f) => f());
}
export function useCurrency(): Currency {
  return useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, read, () => "UZS");
}
/** Formatter bound to the visitor's chosen currency. */
export function useMoney() {
  const c = useCurrency();
  return (uzs: number) => formatMoney(uzs, c);
}

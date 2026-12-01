import { useSyncExternalStore } from "react";

export const CURRENCIES = ["UZS", "USD", "EUR", "RUB", "TRY", "KZT", "TMT", "CNY"] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Approximate UZS per 1 unit of currency (display estimate only; bookings are in UZS). */
export const RATES: Record<Currency, number> = {
  UZS: 1, USD: 12_700, EUR: 14_700, RUB: 158,
  CNY: 1_760, TRY: 300, KZT: 25, TMT: 3_630,
};
const SYMBOL: Record<Currency, string> = {
  UZS: "UZS", USD: "$", EUR: "€", RUB: "₽",
  CNY: "CN¥", TRY: "₺", KZT: "₸", TMT: "TMT ",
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

/** Explicit price placeholders keep monetary values separate from translated prose. */
export function formatPriceText(text: string, currency: Currency): string {
  const amount = "(\\d{1,3}(?:[ \\u00a0\\u202f,.]\\d{3})+|\\d+)";
  const sourceCurrency = "(?:UZS|so[‘'’ʻʼ]m|сум|сўм|سوم أوزبكي|سوم|乌兹别克斯坦苏姆|苏姆)";
  const prices = new RegExp(`${amount}(?:\\s*(–|—|-|to|إلى|至)\\s*${amount})?\\s*${sourceCurrency}`, "gi");
  const legacy = text.replace(prices, (_, first: string, separator: string | undefined, last: string | undefined) => {
    const money = (n: string) => formatMoney(Number(n.replace(/[\s,.]/g, "")), currency);
    return last ? `${money(first)} ${separator ?? "–"} ${money(last)}` : money(first);
  });
  return legacy.replace(/\{price:(\d+)\}/g, (_, value: string) => formatMoney(Number(value), currency));
}

/** Preserve the dictionary shape while formatting every explicit price placeholder. */
export function formatContentPrices<T>(value: T, currency: Currency): T {
  if (typeof value === "string") return formatPriceText(value, currency) as T;
  if (Array.isArray(value)) return value.map((item: unknown) => formatContentPrices(item, currency)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, formatContentPrices(item, currency)])) as T;
  return value;
}

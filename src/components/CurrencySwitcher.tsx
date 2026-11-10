import { CURRENCIES, setCurrency, useCurrency, type Currency } from "@/lib/currency";

export function CurrencySwitcher() {
  const c = useCurrency();
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Currency</span>
      <select
        value={c}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="cursor-pointer appearance-none rounded-full border border-foreground/20 bg-background/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground hover:border-primary focus:outline-none"
      >
        {CURRENCIES.map((x) => <option key={x} value={x}>{x}</option>)}
      </select>
    </label>
  );
}

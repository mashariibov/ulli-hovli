import { LANGS, DICTS } from "@/i18n";
import { setLang, useSiteLang } from "@/i18n/store";

export function LangSwitcher() {
  const lang = useSiteLang();
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Language</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as (typeof LANGS)[number])}
        className="cursor-pointer appearance-none rounded-full border border-foreground/20 bg-background/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground hover:border-primary focus:outline-none"
      >
        {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()} · {DICTS[l].langName}</option>)}
      </select>
    </label>
  );
}

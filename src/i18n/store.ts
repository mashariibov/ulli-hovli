import { useSyncExternalStore } from "react";
import { useMemo } from "react";
import { useCurrency, formatContentPrices } from "@/lib/currency";
import { LANGS, RTL_LANGS, type Lang } from "./index";

const KEY = "uh-lang";
const listeners = new Set<() => void>();

function read(): Lang {
  if (typeof window === "undefined") return "en";
  const v = window.localStorage.getItem(KEY);
  return (LANGS as readonly string[]).includes(v ?? "") ? (v as Lang) : "en";
}

export function setLang(l: Lang) {
  window.localStorage.setItem(KEY, l);
  document.documentElement.lang = l;
  document.documentElement.dir = RTL_LANGS.includes(l) ? "rtl" : "ltr";
  listeners.forEach((f) => f());
}

/** Chosen site language; English by default and during server rendering. */
export function useSiteLang(): Lang {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    read,
    () => "en",
  );
}

import { DICTS } from "./index";
import { PAGE_UI, BOOKING_SERVICE_NAMES } from "./ui";
/** Dictionary for the chosen site language. */
export function useSiteT() {
  const lang = useSiteLang();
  const currency = useCurrency();
  return useMemo(() => formatContentPrices(localizeKnownCopy({ ...DICTS[lang], services: { ...DICTS[lang].services, ...BOOKING_SERVICE_NAMES[lang] } }, PAGE_UI[lang], DICTS[lang].ui.person, DICTS[lang].ui.order), currency), [lang, currency]);
}

/** Translate editorial text not covered by the main page dictionaries. */
export function useSiteText() {
  const lang = useSiteLang();
  return (source: string, variables: Record<string, string | number> = {}) => {
    const translated = PAGE_UI[lang][source] ?? source;
    return translated.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(variables[key] ?? placeholder));
  };
}

function localizeKnownCopy<T>(value: T, translations: Record<string, string>, person: string, order: string): T {
  if (typeof value === "string") return (translations[value] ?? value.replace(/ \/ person/g, ` / ${person}`).replace(/ \/ booking/g, ` / ${order}`)) as T;
  if (Array.isArray(value)) return value.map((item: unknown) => localizeKnownCopy(item, translations, person, order)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localizeKnownCopy(item, translations, person, order)])) as T;
  return value;
}

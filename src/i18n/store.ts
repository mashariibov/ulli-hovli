import { useSyncExternalStore } from "react";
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
/** Dictionary for the chosen site language. */
export function useSiteT() {
  return DICTS[useSiteLang()];
}

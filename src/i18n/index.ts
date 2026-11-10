import { useParams } from "@tanstack/react-router";
import { en, type Dict } from "./en";
import { ru } from "./ru";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";
import { uz } from "./uz";

export const LANGS = ["en", "ru", "de", "fr", "es", "uz"] as const;
export type Lang = (typeof LANGS)[number];
export const DICTS: Record<Lang, Dict> = { en, ru, de, fr, es, uz };
const OG_LOCALE: Record<Lang, string> = { en: "en_US", ru: "ru_RU", de: "de_DE", fr: "fr_FR", es: "es_ES", uz: "uz_UZ" };
export const SITE_URL = "https://ullihovli.lovable.app";

export const PAGE_PATHS = {
  home: "", about: "/about", fortress: "/fortress", experiences: "/experiences", food: "/food",
  accommodation: "/accommodation", transport: "/transport", gallery: "/gallery", location: "/location",
  reviews: "/reviews", faq: "/faq", contact: "/contact", privacy: "/privacy", terms: "/terms", book: "/book",
} as const;
export type PageKey = keyof typeof PAGE_PATHS;
export type InfoKey = Exclude<PageKey, "home" | "book">;

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANGS as readonly string[]).includes(v);
}
/** Non-English locales live under a prefix; English keeps the original URLs. */
export function isPrefixedLang(v: unknown): v is Lang {
  return isLang(v) && v !== "en";
}
export function langOf(v: unknown): Lang {
  return isLang(v) ? v : "en";
}

export function hrefFor(lang: Lang, page: PageKey): string {
  const p = PAGE_PATHS[page];
  return lang === "en" ? p || "/" : `/${lang}${p}`;
}

export function splitPath(pathname: string): { lang: Lang; page: PageKey } {
  const parts = pathname.split("/").filter(Boolean);
  let lang: Lang = "en";
  if (isPrefixedLang(parts[0])) { lang = parts[0]; parts.shift(); }
  const rest = parts.length ? `/${parts.join("/")}` : "";
  const page = (Object.keys(PAGE_PATHS) as PageKey[]).find((k) => PAGE_PATHS[k] === rest) ?? "home";
  return { lang, page };
}

export function useLang(): Lang {
  const p = useParams({ strict: false }) as { lang?: string };
  return isPrefixedLang(p.lang) ? p.lang : "en";
}
export function useT(): Dict {
  return DICTS[useLang()];
}

export function seoFor(lang: Lang, page: PageKey) {
  const d = DICTS[lang];
  if (page === "home") return { title: d.home.seoTitle, desc: d.home.seoDesc };
  if (page === "book") return { title: d.bookPage.seoTitle, desc: d.bookPage.seoDesc };
  return { title: d.pages[page].seoTitle, desc: d.pages[page].seoDesc };
}

export function pageHead(lang: Lang, page: PageKey) {
  const { title, desc } = seoFor(lang, page);
  const t = `${title} | ${DICTS[lang].ui.titleSuffix}`;
  const url = SITE_URL + hrefFor(lang, page);
  return {
    meta: [
      { title: t },
      { name: "description", content: desc },
      { property: "og:title", content: t },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALE[lang] },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: SITE_URL + hrefFor(l, page) })),
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + hrefFor("en", page) },
    ],
  };
}

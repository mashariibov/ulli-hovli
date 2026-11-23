import { useParams } from "@tanstack/react-router";
import { en, type Dict } from "./en";
import { ru } from "./ru";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";
import { uz } from "./uz";
import { tk as tk_ } from "./tk";
import { tr as tr_ } from "./tr";
import { ar as ar_ } from "./ar";
import { zh as zh_ } from "./zh";
import { ja as ja_ } from "./ja";
import { ko as ko_ } from "./ko";
import { it as it_ } from "./it";
import { kk as kk_ } from "./kk";
import { hi as hi_ } from "./hi";
import { fa as fa_ } from "./fa";
import { pl as pl_ } from "./pl";
import { nl as nl_ } from "./nl";
import { pt as pt_ } from "./pt";
import { id as id_ } from "./id";

export const LANGS = ["en", "ru", "de", "fr", "es", "uz", "tk", "tr", "ar", "zh", "ja", "ko", "it", "kk", "hi", "fa", "pl", "nl", "pt", "id"] as const;
export type Lang = (typeof LANGS)[number];
export const DICTS: Record<Lang, Dict> = { en, ru, de, fr, es, uz, tk: tk_, tr: tr_, ar: ar_, zh: zh_, ja: ja_, ko: ko_, it: it_, kk: kk_, hi: hi_, fa: fa_, pl: pl_, nl: nl_, pt: pt_, id: id_ };
const OG_LOCALE: Record<Lang, string> = { en: "en_US", ru: "ru_RU", de: "de_DE", fr: "fr_FR", es: "es_ES", uz: "uz_UZ", tk: "tk_TM", tr: "tr_TR", ar: "ar_AR", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", it: "it_IT", kk: "kk_KZ", hi: "hi_IN", fa: "fa_IR", pl: "pl_PL", nl: "nl_NL", pt: "pt_PT", id: "id_ID" };
export const SITE_URL = "https://ullihovli.lovable.app";

export const PAGE_PATHS = {
  home: "", about: "/about", fortress: "/fortress", experiences: "/experiences", food: "/food",
  accommodation: "/accommodation", transport: "/transport", gallery: "/gallery", location: "/location",
  reviews: "/reviews", faq: "/faq", contact: "/contact", privacy: "/privacy", terms: "/terms", book: "/book",
} as const;
export type PageKey = keyof typeof PAGE_PATHS;
export type InfoKey = Exclude<PageKey, "home" | "book">;

export const RTL_LANGS: readonly Lang[] = ["ar", "fa"];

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

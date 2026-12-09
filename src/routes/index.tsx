import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import heroImg from "@/assets/ulli-hovli-entrance.jpg.asset.json";
import pillA from "@/assets/about-image-png.webp.asset.json";
import pillB from "@/assets/food-real.png.asset.json";
import portrait from "@/assets/about-image-2-webp.webp.asset.json";
import { BookCta, Section } from "@/components/Layout";
import { pageHead } from "@/lib/site";
import { SERVICES } from "@/lib/pricing";
import { useMoney, useCurrency, formatPriceText } from "@/lib/currency";
import { usePageContent } from "@/components/Content";
import { useSiteLang, useSiteT, useSiteText } from "@/i18n/store";
import { EDITORIAL } from "@/i18n/editorial";
import { HistoryStory } from "@/components/HistoryStory";

export const Route = createFileRoute("/")({
  head: () => pageHead("Things to do near Khiva", "Step into the world of Turkmen soldiers near Khiva: fortress & museum, archery, horse and camel rides, crafts, Turkmen and Uzbek cuisine.", heroImg.url),
  component: Index,
});

function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function Letters({ text, step = 30, start = 0, on = true }: { text: string; step?: number; start?: number; on?: boolean }) {
  let i = start;
  return (
    <>
      {text.split(" ").map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {[...w].map((c, ci) => (
            <span key={ci} className={`ed-letter ${on ? "is-on" : ""}`} style={{ transitionDelay: `${(i++) * step}ms` }}>{c}</span>
          ))}
          {"\u00a0"}
        </span>
      ))}
    </>
  );
}

function Pill({ src, on, delay }: { src: string; on: boolean; delay: number }) {
  return (
    <span className={`ed-pill ${on ? "is-on" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <img src={src} alt="" />
    </span>
  );
}

function Index() {
  const currency = useCurrency();
  const money = useMoney();
  const site = useSiteT();
  const text = useSiteText();
  const content = usePageContent();
  const t = EDITORIAL[useSiteLang()];
  const heroRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [stRef, stOn] = useReveal<HTMLElement>();
  const [fRef, fOn] = useReveal<HTMLElement>();

  useEffect(() => {
    setLoaded(true);
    const onScroll = () => setP(Math.min(1, window.scrollY / (window.innerHeight * 0.6)));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const title = content?.title || "Ulli Hovli";
  const st: ReactNode = (
    <>
      <Letters text={t.st[0]} on={stOn} step={26} /> <Pill src={pillA.url} on={stOn} delay={200} /> <Letters text={t.st[1]} on={stOn} step={26} start={8} /><br />
      <Letters text={t.st[2]} on={stOn} step={26} start={16} /> <Pill src={pillB.url} on={stOn} delay={450} /> <Letters text={t.st[3]} on={stOn} step={26} start={24} /><br />
      <Letters text={t.st[4]} on={stOn} step={26} start={30} />
    </>
  );

  return (
    <div className="ed-paper">
      <section ref={heroRef} className="relative h-[calc(100svh-73px)] min-h-[520px] overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `translateY(${p * 0.32 * 300}px)` }}>
          <img src={heroImg.url} alt={text("Clay walls and gate of the Ulli Hovli fortress")}
            className={`h-full w-full object-cover object-[43%_30%] transition-transform duration-[2200ms] ease-out ${loaded ? "scale-100" : "scale-[1.06]"}`}
            style={{ filter: `blur(${p * 6}px)` }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-28 z-10 mx-auto text-center text-background">
          <p className={`ed-label text-background/90 transition-all duration-700 ${loaded ? "opacity-100" : "-translate-y-2 opacity-0"}`}>{t.eyebrow}</p>
          <h1 className="ed-display mt-4 text-[15vw] leading-[0.8] md:text-[8vw]"><Letters text={title} on={loaded} step={95} /></h1>
        </div>
        <div className="absolute inset-x-0 bottom-10 z-10 flex flex-wrap justify-center gap-3">
          <Link to="/book" className={`ed-btn ed-btn-solid transition-all duration-700 delay-1000 ${loaded ? "opacity-100" : "translate-y-4 opacity-0"}`}>{t.book} →</Link>
          <Link to="/location" className={`ed-btn transition-all duration-700 delay-[1100ms] ${loaded ? "opacity-100" : "translate-y-4 opacity-0"}`}>● {t.map}</Link>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-background to-transparent" style={{ height: `${34 + p * 66}%`, opacity: 0.4 + p * 0.6 }} />
      </section>

      <HistoryStory />

      <section ref={stRef} className="flex min-h-[90vh] flex-col items-center justify-center px-5 py-24 text-center">
        <p className="ed-label text-primary">{t.stLabel}</p>
        <h2 className="ed-display mt-8 text-[9vw] leading-[1.06] md:text-[min(7.2vw,132px)]">{st}</h2>
        <svg viewBox="0 0 66 66" className={`ed-emblem mt-10 h-16 w-16 text-primary ${stOn ? "is-on" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="33" cy="33" r="31" /><circle cx="33" cy="33" r="27" />
          <path d="M18 46V26l5-5 5 5v-6l5-5 5 5v6l5-5 5 5v20Z" /><path d="M29 46v-8a4 4 0 0 1 8 0v8" />
        </svg>
      </section>

      <section ref={fRef} className="mx-auto max-w-[1180px] px-5 pb-28">
        <div className="grid gap-12 border-t border-foreground/15 pt-12 md:grid-cols-[1.12fr_1.12fr_.96fr]">
          <div>
            <p className="ed-label text-primary">{t.factsLabel}</p>
            <h2 className="ed-display mt-4 text-[12vw] leading-[0.95] md:text-[clamp(34px,4.25vw,66px)]">
              {t.factsTitle.map((w, i) => <span key={i} className="block"><Letters text={w} on={fOn} start={i * 6} /></span>)}
            </h2>
            <div className="mt-8 flex items-center gap-4">
              <span className="ed-badge" aria-hidden><span>▶</span></span>
              <span className="ed-label">{t.minutes}</span>
            </div>
          </div>
          <div className={`transition-all duration-700 delay-300 ${fOn ? "opacity-100" : "translate-y-6 opacity-0"}`}>
            <p className="text-[13.4px] leading-relaxed text-foreground/75">{content?.intro || t.para}</p>
            <dl className="mt-8">
              {t.rows.map(([k, v], i) => (
                <div key={k} className={`flex justify-between gap-4 border-b border-foreground/15 py-3 text-sm transition-opacity duration-700 ${fOn ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: `${500 + i * 120}ms` }}>
                  <dt>{k}</dt><dd className="text-right text-primary">{formatPriceText(v, currency)}</dd>
                </div>
              ))}
            </dl>
            <Link to="/experiences" className="ed-btn mt-8">{t.explore} →</Link>
          </div>
          <div className={`ed-wipe aspect-[2/3] overflow-hidden ${fOn ? "is-on" : ""}`}>
            <img src={portrait.url} alt={text("Museum room inside Ulli Hovli")} className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <Section>
          <h2 className="ed-display text-4xl">{site.home.pricesH}</h2>
          <div className="mt-8 grid gap-px overflow-hidden bg-background/15 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.id} className="flex items-baseline justify-between gap-4 bg-foreground p-5">
                <div>
                  <p className="font-display text-xl">{site.services[s.id]?.name ?? s.name}</p>
                  <p className="text-sm opacity-60">{site.services[s.id]?.description ?? s.description}</p>
                </div>
                <p className="whitespace-nowrap text-gold">{money(s.price)}<span className="text-xs opacity-70"> / {s.unit === "person" ? site.ui.person : site.ui.order}</span></p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm opacity-60">{site.home.pricesNote}</p>
        </Section>
      </section>
      <BookCta />
    </div>
  );
}

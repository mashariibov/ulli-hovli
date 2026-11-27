import { useSiteLang } from "@/i18n/store";
import { UI } from "@/i18n/ui";
const Orn = () => (
  <div className="flex items-center justify-center gap-3 text-primary" aria-hidden>
    <span className="h-px w-16 bg-primary/40" />
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" /><circle cx="12" cy="12" r="2" /></svg>
    <span className="h-px w-16 bg-primary/40" />
  </div>
);

const YEARS = ["1680", "1694", "2017", "2018"];

export function HistoryStory() {
  const h = UI[useSiteLang()].history;
  return (
    <section className="mx-auto max-w-[920px] px-5 py-24">
      <div className="text-center">
        <Orn />
        <p className="ed-label mt-6 text-primary">{h.eyebrow}</p>
        <h2 className="ed-display mt-4 text-4xl leading-tight md:text-6xl">Ulli Hovli</h2>
        <p className="mt-4 font-display text-xl italic text-foreground/70">{h.subtitle}</p>
        <p className="mx-auto mt-8 max-w-[680px] text-lg leading-relaxed text-foreground/80">{h.intro}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-primary/25 bg-primary/25 md:grid-cols-4">
        {YEARS.map((y, n) => (
          [y, h.dates[n]] as const)).map(([y, l]) => (
          <div key={y} className="bg-background p-5 text-center">
            <p className="ed-display text-3xl text-primary">{y}</p>
            <p className="ed-label mt-2 text-foreground/60">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 space-y-14">
        {h.blocks.map((b, i) => (
          <article key={b.title} className="relative border-l-2 border-primary/30 pl-8">
            <span className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full border-2 border-primary bg-background text-[10px] font-semibold text-primary">{i + 1}</span>
            <h3 className="ed-display text-2xl md:text-3xl">{b.title}</h3>
            <div className="mt-4 space-y-4 leading-relaxed text-foreground/80">
              {b.body.map((t, j) => <p key={j}>{t}</p>)}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 text-center">
        <Orn />
        <p className="mx-auto mt-6 max-w-[640px] font-display text-2xl italic leading-snug md:text-3xl">{h.closing}
        </p>
        <p className="ed-label mt-6 text-primary">{h.motto}</p>
      </div>
    </section>
  );
}

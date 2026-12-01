import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { pageHead } from "@/lib/site";
import { useSiteText, useSiteT } from "@/i18n/store";
import tour from "@/assets/fortress-image-10.webp.asset.json";
import gallery from "@/assets/fortress-image-6.png.asset.json";
import forge from "@/assets/forge-workshop.png.asset.json";
import pond from "@/assets/fortress-image-8.png.asset.json";
import archery from "@/assets/archery.jpg";

export const Route = createFileRoute("/fortress")({
  head: () => pageHead("Fortress & Museum", "Tour the Turkmen fortress and museum near Khiva: archery, bread baking, Khan throne photo zone and Turkmen yurts. 100 000 UZS per person."),
  component: Page,
});

const PAGES = [
  { n: "I", title: "Guided Fortress Tour", img: tour.url, alt: "Visitors on a guided tour along the decorated corridor of Ulli Hovli", text: "Walk through the fortress and discover its history, architecture, and cultural heritage with a local guide." },
  { n: "II", title: "Museum Photo Gallery", img: gallery.url, alt: "Visitors viewing historic black-and-white photographs in the Ulli Hovli museum gallery", text: "Historic photographs and exhibits tell the story of Turkmen families and life in old Khorezm." },
  { n: "III", title: "Archery", img: archery, alt: "Traditional archery", text: "Experience traditional archery under the guidance of an instructor." },
  { n: "IV", title: "Craft Workshop & Forge", img: forge.url, alt: "Guests watching a master at the clay forge in the Ulli Hovli workshop", text: "Watch masters at the clay forge and discover the crafts passed down through generations." },
  { n: "V", title: "Fishing Pond & Gardens", img: pond.url, alt: "Guests fishing at the pond inside the Ulli Hovli gardens", text: "Relax in the fortress gardens and try fishing at the pond among poppies and fruit trees." },
].map((p) => ({ ...p, img: typeof p.img === "string" ? p.img : (p.img as unknown as string) }));

function Page() {
  const text = useSiteText();
  const t = useSiteT();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [box, setBox] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const go = (n: number) => { const k = (n + PAGES.length) % PAGES.length; setDir(k > i ? 1 : -1); setI(k); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (box !== null) {
        if (e.key === "Escape") setBox(null);
        if (e.key === "ArrowRight") setBox((box + 1) % PAGES.length);
        if (e.key === "ArrowLeft") setBox((box - 1 + PAGES.length) % PAGES.length);
      } else {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const p = PAGES[i];
  const selected = box === null ? undefined : PAGES[box];
  if (!p) return null;
  const swipe = { onTouchStart: (e: React.TouchEvent) => (touch.current = e.touches[0]?.clientX ?? null), onTouchEnd: (e: React.TouchEvent) => { if (touch.current === null) return; const end = e.changedTouches[0]; if (!end) return; const d = end.clientX - touch.current; if (Math.abs(d) > 40) d < 0 ? go(i + 1) : go(i - 1); touch.current = null; } };

  return (
    <div className="ed-paper">
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-8 text-center">
        <p className="ed-label text-primary">{t.pages.fortress.eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl">{t.pages.fortress.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{text("Discover the stories, traditions, and experiences of Ulli Hovli through an interactive journey into Turkmen heritage.")}</p>
        <p className="mt-4 font-semibold text-primary">{t.pages.fortress.intro}</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="relative rounded-md border border-border bg-card p-3 shadow-2xl md:p-5" style={{ perspective: "2000px" }} {...swipe}>
          <div className="pointer-events-none absolute inset-y-5 left-1/2 hidden w-px bg-border md:block" />
          <div key={i} className="grid gap-6 md:grid-cols-2 book-turn" style={{ ["--dir" as string]: dir }}>
            <Button variant="ghost" type="button" onClick={() => setBox(i)} className="h-auto p-0 group overflow-hidden rounded-sm" aria-label={`Open photo: ${text(p.title)}`}>
              <img src={p.img} alt={text(p.alt)} className="aspect-[4/3] w-full object-cover" />
            </Button>
            <div className="flex flex-col justify-center p-4 md:p-8">
              <p className="ed-label text-primary">{text("Chapter")} {p.n} · {i + 1} / {PAGES.length}</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">{text(p.title)}</h2>
              <div className="my-5 h-px w-16 bg-primary" />
              <p className="text-lg leading-relaxed text-muted-foreground">{text(p.text)}</p>
            </div>
          </div>
          <Button variant="ghost" type="button" aria-label={text("Previous page")} onClick={() => go(i - 1)} className="absolute left-0 top-0 hidden h-full w-10 md:block" />
          <Button variant="ghost" type="button" aria-label={text("Next page")} onClick={() => go(i + 1)} className="absolute right-0 top-0 hidden h-full w-10 md:block" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <Button variant="ghost" type="button" onClick={() => go(i - 1)} aria-label={text("Previous page")} className="ed-btn rounded-full border border-border px-5 py-2">←</Button>
          <nav aria-label={text("Contents")} className="flex flex-wrap justify-center gap-2">
            {PAGES.map((x, k) => (
              <Button variant="ghost" key={x.n} type="button" onClick={() => go(k)} aria-current={k === i} className={`h-auto whitespace-normal rounded-md border px-3 py-2 text-sm ${k === i ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                {x.n}. {text(x.title)}
              </Button>
            ))}
          </nav>
          <Button variant="ghost" type="button" onClick={() => go(i + 1)} aria-label={text("Next page")} className="ed-btn rounded-full border border-border px-5 py-2">→</Button>
        </div>
      </section>

      <section className="px-5 pb-20 text-center">
        <Link to="/book" className="ed-btn inline-block rounded-full bg-primary px-8 py-3 text-primary-foreground">{text("Plan Your Visit →")}</Link>
      </section>

      {box !== null && selected && (
        <div role="dialog" aria-modal="true" aria-label={text(selected.title)} className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4" onClick={() => setBox(null)} {...{ onTouchStart: swipe.onTouchStart }}>
          <img src={selected.img} alt={text(selected.alt)} className="max-h-[88vh] max-w-full rounded-sm object-contain" onClick={(e) => { e.stopPropagation(); setBox((box + 1) % PAGES.length); }} />
          <Button variant="ghost" type="button" aria-label={text("Close")} onClick={() => setBox(null)} className="absolute right-5 top-5 text-3xl text-background">×</Button>
          <Button variant="ghost" type="button" aria-label={text("Previous photo")} onClick={(e) => { e.stopPropagation(); setBox((box - 1 + PAGES.length) % PAGES.length); }} className="absolute left-4 text-4xl text-background">‹</Button>
          <Button variant="ghost" type="button" aria-label={text("Next photo")} onClick={(e) => { e.stopPropagation(); setBox((box + 1) % PAGES.length); }} className="absolute right-4 text-4xl text-background">›</Button>
        </div>
      )}
    </div>
  );
}

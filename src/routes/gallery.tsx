import { useSiteLang, useSiteText } from "@/i18n/store";
import { DICTS } from "@/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { pageHead } from "@/lib/site";
import { usePageContent } from "@/components/Content";
import a from "@/assets/g-image-3-png.asset.json";
import b from "@/assets/g-image-4-png.asset.json";
import c from "@/assets/g-image-4-webp.asset.json";
import d from "@/assets/g-image-5-webp.asset.json";
import e from "@/assets/g-image-6-webp.asset.json";
import f from "@/assets/g-image-7-webp.asset.json";
import g from "@/assets/g-image-8-webp.asset.json";
import h from "@/assets/g-image-9-webp.asset.json";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "Real photos of Ulli Hovli Turkmen fortress near Khiva: walls, crafts, animals and hospitality."),
  component: Page,
});

const photos = [a, b, c, d, e, f, g, h].map((p) => p.url);

function Page() {
  const text = useSiteText();
  const content = usePageContent();
  const [open, setOpen] = useState<string | null>(null);
  const lang = useSiteLang(); const t = DICTS[lang];
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={photos[0]} alt="" className="h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
        <div className="absolute inset-0 bg-background/60" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl rounded-3xl border border-border/40 bg-background/30 p-8 text-center shadow-xl backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{t.pages.gallery.eyebrow}</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl">{content?.title || t.pages.gallery.title}</h1>
          <p className="mt-3 text-muted-foreground">{content?.intro || t.pages.gallery.intro || text("Real photos from the fortress — its clay walls, crafts, animals and guests.")}</p>
        </div>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((src, i) => (
            <Button variant="ghost"
              key={src}
              onClick={() => setOpen(src)}
              className="h-auto p-0 group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border/40 bg-background/20 p-1.5 shadow-lg backdrop-blur-md transition hover:-translate-y-1"
            >
              <img src={src} alt={`${text("Ulli Hovli photo")} ${i + 1}`} loading="lazy" className="h-auto w-full rounded-xl" />
            </Button>
          ))}
        </div>
      </div>
      {open && (
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-xl">
          <img src={open} alt="Ulli Hovli" className="max-h-[90vh] max-w-full rounded-2xl border border-border/40 shadow-2xl" />
        </div>
      )}
    </section>
  );
}

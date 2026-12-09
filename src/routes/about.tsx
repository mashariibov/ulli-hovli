import { useSiteLang, useSiteText, useSiteT } from "@/i18n/store";
import { UI, PRESIDENTIAL_FRIENDSHIP } from "@/i18n/ui";
import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import p1 from "@/assets/about-image-png.webp.asset.json";
import p2 from "@/assets/about-image-2-png.webp.asset.json";
import p3 from "@/assets/about-image-webp.webp.asset.json";
import p4 from "@/assets/about-image-2-webp.webp.asset.json";
import p5 from "@/assets/about-image-3-webp.webp.asset.json";
import presidents from "@/assets/presidential-visit-2018.jpg.asset.json";
import historicWalk from "@/assets/presidential-walk-2018.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Ulli Hovli", "Ulli Hovli is a historic Turkmen fortress, museum and living cultural complex in Urgench District, Khorezm, near Khiva.", p1.url),
  component: Page,
});

const facts = [
  { k: "Location", v: "Urgench District, Khorezm" },
  { k: "From Khiva", v: "A short drive" },
  { k: "Walls", v: "Traditional clay (pakhsa)" },
  { k: "Inside", v: "Museum, yurts, animals, crafts" },
];

function Page() {
  const lang = useSiteLang();
  const history = UI[lang].history;
  const visitTitle = history.dates[3];
  const visitText = history.blocks[1]?.body[1];
  const text = useSiteText();
  const a = useSiteT().pages.about;
  return (
    <InfoPage eyebrow={a.eyebrow} title={a.title} image={p1.url} intro={a.intro}>
      <section aria-labelledby="presidential-visit" className="border-b border-border pb-10">
        <div className="mb-7 border-s-4 border-primary ps-5">
          <time dateTime="2018-04-24" className="text-sm font-semibold tracking-widest text-primary">24.04.2018</time>
          <h2 id="presidential-visit" className="!mt-3">{visitTitle}</h2>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-2">
          {[presidents, historicWalk].map((photo) => (
            <figure key={photo.asset_id} className="min-w-0">
              <img src={photo.url} alt={`${visitTitle} — Ulli Hovli, 24.04.2018`} className="h-auto w-full rounded-lg border border-border" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{visitTitle} · 24.04.2018</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-7 space-y-4">
          <p>{visitText}</p>
          <p>{PRESIDENTIAL_FRIENDSHIP[lang]}</p>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={text(f.k)} className="rounded-lg border bg-card p-5 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">{text(f.k)}</p>
            <p className="mt-2 font-display text-xl">{text(f.v)}</p>
          </div>
        ))}
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2>{text("A fortress with a story")}</h2>
          <p>{text("Ulli Hovli — \"the great courtyard\" — stands in Urgench District of the Khorezm Region, a short drive from Khiva. Its thick clay walls, built in the old Khorezm pakhsa technique, once sheltered Turkmen families, their herds and the warriors who guarded them.")}</p>
          <p>{text("The loopholes in the walls and the rounded corner towers still show how the courtyard was defended in turbulent times along the edge of the Karakum desert.")}</p>
        </div>
        <img src={p2.url} alt={text("Clay walls of Ulli Hovli fortress")} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover" />
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={p5.url} alt={text("Museum hall with historic photographs")} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover md:order-first" />
        <div className="space-y-4">
          <h2>{text("The museum")}</h2>
          <p>{text("Inside the walls, our museum halls display historic photographs of Turkmen people of Khorezm, household objects, clay vessels, weapons and textiles. Guides tell the stories behind them in several languages.")}</p>
          <p>{text("A small cinema hall shows films about the history and traditions of the region.")}</p>
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2>{text("Living traditions")}</h2>
          <p>{text("Ulli Hovli is not just a museum. Guests feed and ride our Bactrian camels and horses, shoot the traditional bow, bake bread in a tandir, and try carpet weaving and blacksmithing with local masters.")}</p>
          <p>{text("Felt yurts show how nomadic Turkmen families lived, and the Khan's throne photo zone lets you take home a portrait in traditional costume.")}</p>
        </div>
        <img src={p3.url} alt={text("Guests at Ulli Hovli")} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover" />
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={p4.url} alt={text("Visitors exploring the fortress")} loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover md:order-first" />
        <div className="space-y-4">
          <h2>{text("Hospitality")}</h2>
          <p>{text("We welcome independent travellers, families and tour groups. Finish your visit with plov, tandir bread and tea in the courtyard — or stay the night in our guesthouse and see the fortress under the desert stars.")}</p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{text("Historical descriptions on this site are being reviewed with historians before final publication.")}</p>
    </InfoPage>
  );
}

import { useSiteT } from "@/i18n/store";
import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import p1 from "@/assets/about-image-png.webp.asset.json";
import p2 from "@/assets/about-image-2-png.webp.asset.json";
import p3 from "@/assets/about-image-webp.webp.asset.json";
import p4 from "@/assets/about-image-2-webp.webp.asset.json";
import p5 from "@/assets/about-image-3-webp.webp.asset.json";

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
  const a = useSiteT().pages.about;
  return (
    <InfoPage eyebrow={a.eyebrow} title={a.title} image={p1.url} intro={a.intro}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k} className="rounded-lg border bg-card p-5 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">{f.k}</p>
            <p className="mt-2 font-display text-xl">{f.v}</p>
          </div>
        ))}
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2>A fortress with a story</h2>
          <p>Ulli Hovli — "the great courtyard" — stands in Urgench District of the Khorezm Region, a short drive from Khiva. Its thick clay walls, built in the old Khorezm pakhsa technique, once sheltered Turkmen families, their herds and the warriors who guarded them.</p>
          <p>The loopholes in the walls and the rounded corner towers still show how the courtyard was defended in turbulent times along the edge of the Karakum desert.</p>
        </div>
        <img src={p2.url} alt="Clay walls of Ulli Hovli fortress" loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover" />
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={p5.url} alt="Museum hall with historic photographs" loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover md:order-first" />
        <div className="space-y-4">
          <h2>The museum</h2>
          <p>Inside the walls, our museum halls display historic photographs of Turkmen people of Khorezm, household objects, clay vessels, weapons and textiles. Guides tell the stories behind them in several languages.</p>
          <p>A small cinema hall shows films about the history and traditions of the region.</p>
        </div>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2>Living traditions</h2>
          <p>Ulli Hovli is not just a museum. Guests feed and ride our Bactrian camels and horses, shoot the traditional bow, bake bread in a tandir, and try carpet weaving and blacksmithing with local masters.</p>
          <p>Felt yurts show how nomadic Turkmen families lived, and the Khan's throne photo zone lets you take home a portrait in traditional costume.</p>
        </div>
        <img src={p3.url} alt="Guests at Ulli Hovli" loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover" />
      </div>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={p4.url} alt="Visitors exploring the fortress" loading="lazy" className="aspect-[4/3] w-full rounded-lg border object-cover md:order-first" />
        <div className="space-y-4">
          <h2>Hospitality</h2>
          <p>We welcome independent travellers, families and tour groups. Finish your visit with plov, tandir bread and tea in the courtyard — or stay the night in our guesthouse and see the fortress under the desert stars.</p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">Historical descriptions on this site are being reviewed with historians before final publication.</p>
    </InfoPage>
  );
}

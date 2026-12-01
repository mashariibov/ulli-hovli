import { useSiteText } from "@/i18n/store";
import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";


export const Route = createFileRoute("/location")({
  head: () => pageHead("Location & How to Get Here", "Where is Ulli Hovli? Urgench District, Khorezm, near Khiva. Directions from Khiva, Urgench Airport and railway station."),
  component: Page,
});

function Page() {
  const text = useSiteText();
  return <DictPage page="location" before={<div className="overflow-hidden rounded-lg border"><iframe title={text("Map")} className="h-[420px] w-full" loading="lazy" src="https://www.google.com/maps?q=Urgench+District,+Khorezm,+Uzbekistan&output=embed" /></div>} />;
}

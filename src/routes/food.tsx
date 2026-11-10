import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import foodAsset from "@/assets/food-real.png.asset.json";
const food = foodAsset.url;

export const Route = createFileRoute("/food")({
  head: () => pageHead("Traditional Food & Restaurant", "Taste authentic Turkmen and Uzbek cuisine near Khiva: plov, tandir bread and festive feasts from 100 000 UZS per person.", food),
  component: Page,
});

function Page() {
  return <DictPage page="food" image={food} />;
}

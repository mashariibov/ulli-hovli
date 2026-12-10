import { createFileRoute } from "@tanstack/react-router";
import { DictPage, type CardImage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import foodAsset from "@/assets/food-real.png.asset.json";
import traditional from "@/assets/dining-hall-traditional.jpg.asset.json";
import festive from "@/assets/dining-hall-festive.jpg.asset.json";
import carpets from "@/assets/dining-hall-carpets.webp.asset.json";
const food = foodAsset.url;

export const Route = createFileRoute("/food")({
  head: () => pageHead("Traditional Food & Restaurant", "Taste authentic Turkmen and Uzbek cuisine near Khiva: plov, tandir bread and festive feasts from 100 000 UZS per person.", food),
  component: Page,
});

// Same order as the menu cards in the dictionaries: traditional meal, festive feast.
const CARD_IMAGES: CardImage[][] = [
  [{ src: traditional.url, focus: "50% 60%" }],
  [{ src: festive.url, focus: "50% 55%" }, { src: carpets.url, focus: "50% 55%" }],
];

function Page() {
  return <DictPage page="food" image={food} cardImages={CARD_IMAGES} />;
}

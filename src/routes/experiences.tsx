import { createFileRoute } from "@tanstack/react-router";
import { DictPage, type CardImage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import yurt from "@/assets/exp-yurt-building.jpg.asset.json";
import horse from "@/assets/exp-horse-riding.webp.asset.json";
import camel from "@/assets/exp-camel-riding.webp.asset.json";
import forge from "@/assets/forge-workshop.png.asset.json";
import carpet from "@/assets/exp-carpet-weaving.webp.asset.json";
import fishing from "@/assets/exp-fishing.webp.asset.json";
import archery from "@/assets/exp-archery.webp.asset.json";
import bread from "@/assets/exp-bread-baking.webp.asset.json";

export const Route = createFileRoute("/experiences")({
  head: () => pageHead("Experiences & Activities", "Cultural experiences near Khiva: archery, horse and camel riding, blacksmith and carpet-weaving master classes, fishing."),
  component: Page,
});

// Same order as the activity cards in the dictionaries: horse, camel, blacksmith, carpet weaving, fishing, archery & bread.
// focus keeps the rider, angler and archer in view when a portrait photo is cropped to the card frame.
const CARD_IMAGES: CardImage[][] = [
  [{ src: horse.url, focus: "50% 32%" }],
  [{ src: camel.url, focus: "50% 42%" }],
  [{ src: forge.url }],
  [{ src: carpet.url, focus: "68% 50%" }],
  [{ src: fishing.url, focus: "40% 68%" }],
  [{ src: archery.url, focus: "78% 50%" }, { src: bread.url, focus: "58% 50%" }],
];

function Page() {
  return <DictPage page="experiences" image={yurt.url} cardImages={CARD_IMAGES} />;
}

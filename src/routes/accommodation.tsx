import { createFileRoute } from "@tanstack/react-router";
import { DictPage, type CardImage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import hero from "@/assets/hero.jpg";
import single from "@/assets/stay-room-single.webp.asset.json";
import lounge from "@/assets/stay-room-lounge.webp.asset.json";
import double from "@/assets/stay-room-double.webp.asset.json";
import triple from "@/assets/stay-room-triple.webp.asset.json";

export const Route = createFileRoute("/accommodation")({
  head: () => pageHead("Accommodation — Guesthouse", "Stay overnight at the Ulli Hovli guesthouse near Khiva. From 300 000 UZS per room per night."),
  component: Page,
});

// Same order as the room cards in the dictionaries: 1 guest, 2 guests, 3 guests.
const CARD_IMAGES: CardImage[][] = [
  [{ src: single.url, focus: "60% 55%" }, { src: lounge.url, focus: "40% 70%" }],
  [{ src: double.url, focus: "35% 60%" }],
  [{ src: triple.url, focus: "50% 60%" }],
];

function Page() {
  return <DictPage page="accommodation" image={hero} cardImages={CARD_IMAGES} />;
}

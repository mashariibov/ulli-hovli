import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/accommodation")({
  head: () => pageHead("Accommodation — Guesthouse", "Stay overnight at the Ulli Hovli guesthouse near Khiva. From 300 000 UZS per room per night."),
  component: Page,
});

function Page() {
  return <DictPage page="accommodation" image={hero} />;
}

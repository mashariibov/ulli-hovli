import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import archery from "@/assets/archery.jpg";

export const Route = createFileRoute("/experiences")({
  head: () => pageHead("Experiences & Activities", "Cultural experiences near Khiva: archery, horse and camel riding, blacksmith and carpet-weaving master classes, fishing."),
  component: Page,
});

function Page() {
  return <DictPage page="experiences" image={archery} />;
}

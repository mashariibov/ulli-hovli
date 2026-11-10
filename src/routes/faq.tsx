import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";


export const Route = createFileRoute("/faq")({
  head: () => pageHead("FAQ", "Frequently asked questions about visiting Ulli Hovli near Khiva: prices, booking, transport, food and stay."),
  component: Page,
});

function Page() {
  return <DictPage page="faq" />;
}

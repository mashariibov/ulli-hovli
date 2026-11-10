import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";


export const Route = createFileRoute("/transport")({
  head: () => pageHead("Transport & Transfers", "Transfers to Ulli Hovli from Khiva, Urgench Airport and Urgench Railway Station. Prices confirmed on request."),
  component: Page,
});

function Page() {
  return <DictPage page="transport" />;
}

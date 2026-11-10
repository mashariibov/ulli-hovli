import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";


export const Route = createFileRoute("/terms")({
  head: () => pageHead("Booking Terms", "Booking terms for Ulli Hovli: requests, availability checks, guest approval and confirmation."),
  component: Page,
});

function Page() {
  return <DictPage page="terms" cta={false} />;
}

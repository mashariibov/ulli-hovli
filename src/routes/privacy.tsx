import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "How Ulli Hovli handles personal data submitted in booking requests."),
  component: Page,
});

function Page() {
  return <DictPage page="privacy" cta={false} />;
}

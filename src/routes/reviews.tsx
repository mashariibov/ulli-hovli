import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { ReviewsBoard } from "@/components/ReviewsBoard";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/reviews")({
  head: () => pageHead("Reviews", "What travellers say about Ulli Hovli Turkmen fortress near Khiva."),
  component: Page,
});

function Page() {
  return <DictPage page="reviews" after={<ReviewsBoard />} />;
}

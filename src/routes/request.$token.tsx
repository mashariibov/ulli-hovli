import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/site';
import { BookingChat } from '@/components/BookingChat';

export const Route = createFileRoute('/request/$token')({
  head: () => ({ ...pageHead('Your visit request', 'View your Ulli Hovli visit request, messages and final quote.'), meta: [...pageHead('Your visit request', 'View your Ulli Hovli visit request, messages and final quote.').meta, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Request,
});

function Request() {
  const { token } = Route.useParams();
  return <div className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="mb-8 text-5xl">Your visit request</h1>
    <BookingChat token={token} />
  </div>;
}

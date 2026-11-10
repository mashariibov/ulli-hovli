import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/site';
import { BookingChat } from '@/components/BookingChat';
import { useSiteLang } from '@/i18n/store';
import { CHAT } from '@/i18n/chat';

export const Route = createFileRoute('/request/$token')({
  head: () => ({ ...pageHead('Your visit request', 'View your Ulli Hovli visit request, messages and final quote.'), meta: [...pageHead('Your visit request', 'View your Ulli Hovli visit request, messages and final quote.').meta, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Request,
});

function Request() {
  const { token } = Route.useParams();
  const t = CHAT[useSiteLang()];
  return <div className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="mb-8 text-5xl">{t.page}</h1>
    <BookingChat token={token} />
  </div>;
}

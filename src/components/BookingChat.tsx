import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Send, ShieldCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { useMoney } from '@/lib/currency';
import { useSiteLang } from '@/i18n/store';
import { CHAT } from '@/i18n/chat';
import { notifyGuestMessage } from '@/lib/admin.functions';

type Msg = { id: string; sender: string; body: string; created_at?: string };
type GuestBooking = { reference: string; status: string; visit_date: string; estimated_total: number; final_price: number | null; messages: Msg[] };

export function BookingChat({ token }: { token: string }) {
  const money = useMoney();
  const t = CHAT[useSiteLang()];
  const qc = useQueryClient();
  const [body, setBody] = useState('');
  const [err, setErr] = useState('');
  const [sending, setSending] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const key = ['guest-booking', token];
  const { data, isPending } = useQuery({ queryKey: key, queryFn: async () => { const { data, error } = await supabase.rpc('guest_booking', { _token: token }); if (error) throw error; return data as GuestBooking | null; }, refetchInterval: 10000 });
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [data?.messages.length]);

  async function send(e: FormEvent) {
    e.preventDefault(); if (!body.trim()) return; setSending(true); setErr('');
    const { error } = await supabase.rpc('guest_reply', { _token: token, _body: body });
    setSending(false);
    if (error) setErr(t.sendErr); else { setBody(''); qc.invalidateQueries({ queryKey: key }); notifyGuestMessage({ data: { token } }).catch(() => {}); }
  }

  if (isPending) return <p className="p-6 text-muted-foreground">{t.loading}</p>;
  if (!data) return <p className="p-6">{t.notFound}</p>;

  return <div className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
    <header className="flex items-center gap-3 border-b bg-secondary/60 px-5 py-4">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ShieldCheck className="h-5 w-5" /></div>
      <div className="flex-1"><p className="font-semibold">{t.admin}</p><p className="text-xs text-muted-foreground">{data.reference} · {data.visit_date} · {data.status}</p></div>
    </header>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-background/60 px-5 py-3">
      {data.final_price !== null
        ? <p className="text-sm">{t.finalPrice}: <span className="text-lg font-semibold text-primary">{money(data.final_price)}</span></p>
        : <p className="text-sm text-muted-foreground">{t.estimate}: {money(data.estimated_total)}</p>}
      {data.final_price !== null && data.status === 'Awaiting Guest Approval' && <Button size="sm" onClick={async () => { const { error } = await supabase.rpc('approve_booking', { _token: token }); if (error) setErr(t.approveErr); else qc.invalidateQueries({ queryKey: key }); }}>{t.approve}</Button>}
    </div>
    <div className="max-h-[26rem] min-h-[14rem] space-y-3 overflow-y-auto px-4 py-5">
      {data.messages.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">{t.empty}</p>}
      {data.messages.map(m => { const mine = m.sender !== 'admin'; return <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm ${mine ? 'rounded-br-sm bg-primary text-primary-foreground' : 'rounded-bl-sm border bg-background'}`}>
          <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed">{m.body}</p>
          {m.created_at && <p className={`mt-1 text-right text-[0.7rem] ${mine ? 'opacity-75' : 'text-muted-foreground'}`}>{new Date(m.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</p>}
        </div></div>; })}
      <div ref={end} />
    </div>
    <form onSubmit={send} className="flex items-end gap-2 border-t bg-background/60 p-3">
      <textarea aria-label={t.placeholder} required maxLength={4000} rows={1} value={body} onChange={e => setBody(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} placeholder={t.placeholder} className="max-h-32 min-h-[2.75rem] flex-1 resize-none rounded-full border bg-card px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ring" />
      <Button type="submit" size="icon" disabled={sending} className="h-11 w-11 rounded-full" aria-label={t.send}><Send className="h-4 w-4" /></Button>
    </form>
    {err && <p role="status" className="px-5 pb-3 text-sm text-destructive">{err}</p>}
  </div>;
}

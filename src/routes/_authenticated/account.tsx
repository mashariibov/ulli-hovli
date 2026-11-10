import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { useMoney } from '@/lib/currency';
import { pageHead } from '@/lib/site';
import { MessageCircle } from 'lucide-react';
import { BookingChat } from '@/components/BookingChat';

type MyBooking = { id: string; reference: string; access_token: string; name: string; phone: string; visit_date: string; status: string; estimated_total: number; final_price: number | null; note: string };
const EDITABLE = ['New Request', 'Checking Availability'];
const field = 'mt-1 w-full rounded-md border bg-card p-2.5';

export const Route = createFileRoute('/_authenticated/account')({
  head: () => ({ ...pageHead('My account', 'Manage your Ulli Hovli profile and visit requests.'), meta: [...pageHead('My account', 'Manage your Ulli Hovli profile and visit requests.').meta, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Account,
});

function Account() {
  return <div className="mx-auto max-w-4xl space-y-14 px-5 py-14"><h1 className="text-5xl">Mening hisobim</h1><ProfileForm /><MyRequests /></div>;
}

function ProfileForm() {
  const [p, setP] = useState({ name: '', birth: '', tg: '', wa: '', email: '' });
  const [msg, setMsg] = useState('');
  const { data } = useQuery({ queryKey: ['my-profile'], queryFn: async () => { const { data: { user } } = await supabase.auth.getUser(); if (!user) return null; const { data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(); setP({ name: data?.display_name ?? '', birth: data?.birth_date ?? '', tg: data?.telegram_username ?? '', wa: data?.whatsapp ?? '', email: data?.contact_email || user.email || '' }); return { user, profile: data }; } });
  if (!data) return null;
  const set = (k: keyof typeof p) => (e: React.ChangeEvent<HTMLInputElement>) => setP({ ...p, [k]: e.target.value });
  return <form className="space-y-4 rounded-xl border bg-card p-6" onSubmit={async e => { e.preventDefault(); const tg = p.tg.trim().replace(/^@/, ''); const { error } = await supabase.from('profiles').update({ display_name: p.name.trim().slice(0, 120), birth_date: p.birth || null, telegram_username: tg ? '@' + tg.slice(0, 64) : '', whatsapp: p.wa.trim().slice(0, 32), contact_email: p.email.trim().slice(0, 254) }).eq('id', data.user.id); setMsg(error ? 'Saqlab bo‘lmadi.' : 'Profil saqlandi.'); }}>
    <h2 className="text-3xl">Profil</h2>
    <p className="text-sm text-muted-foreground">Kirish emaili: {data.user.email}</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block">Ism<input className={field} value={p.name} maxLength={120} onChange={set('name')} /></label>
      <label className="block">Tug‘ilgan sana<input type="date" className={field} value={p.birth} onChange={set('birth')} /></label>
      <label className="block">Telegram username<input className={field} placeholder="@username" value={p.tg} maxLength={65} onChange={set('tg')} /></label>
      <label className="block">WhatsApp<input type="tel" className={field} placeholder="+998 90 123 45 67" value={p.wa} maxLength={32} onChange={set('wa')} /></label>
      <label className="block sm:col-span-2">Gmail<input type="email" className={field} value={p.email} maxLength={254} onChange={set('email')} /></label>
    </div>
    <Button>Saqlash</Button><p role="status" className="text-sm">{msg}</p>
  </form>;
}

function MyRequests() {
  const money = useMoney();
  const { data, isPending } = useQuery({ queryKey: ['my-bookings'], queryFn: async () => { const { data, error } = await supabase.rpc('my_bookings'); if (error) throw error; return (data as MyBooking[]) ?? []; } });
  return <section className="space-y-5"><h2 className="text-3xl">Mening so‘rovlarim</h2>
    {isPending && <p>Yuklanmoqda…</p>}
    {data?.length === 0 && <p className="text-muted-foreground">Hali so‘rov yo‘q. <Link to="/book" className="text-primary underline">Bron qilish</Link></p>}
    {data?.map(b => <BookingCard key={b.id} b={b} money={money} />)}
  </section>;
}

function BookingCard({ b, money }: { b: MyBooking; money: (n: number) => string }) {
  const qc = useQueryClient();
  const editable = EDITABLE.includes(b.status);
  const [edit, setEdit] = useState(false);
  const [f, setF] = useState({ name: b.name, phone: b.phone, date: b.visit_date, note: b.note });
  const [msg, setMsg] = useState('');
  const [chat, setChat] = useState(false);
  async function save(cancel = false) {
    if (cancel && !confirm('So‘rovni bekor qilasizmi?')) return;
    const { error } = await supabase.rpc('update_my_booking', { _id: b.id, _name: f.name, _phone: f.phone, _visit_date: f.date, _note: f.note, _cancel: cancel });
    if (error) setMsg('Saqlab bo‘lmadi: ma’lumotni tekshiring yoki so‘rov allaqachon qabul qilingan.');
    else { setMsg('Saqlandi.'); setEdit(false); qc.invalidateQueries({ queryKey: ['my-bookings'] }); }
  }
  return <div className="rounded-xl border bg-card p-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">{b.reference}</p><p className="text-sm text-muted-foreground">{b.visit_date} · {b.status}</p></div>
      <div className="text-right"><p>{money(b.estimated_total)}</p>{b.final_price !== null && <p className="font-semibold">{money(b.final_price)}</p>}</div></div>
    {edit ? <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <label>Ism<input className={field} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></label>
      <label>Telefon<input className={field} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></label>
      <label>Sana<input type="date" className={field} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /></label>
      <label className="sm:col-span-2">Izoh<textarea rows={3} maxLength={2000} className={field} value={f.note} onChange={e => setF({ ...f, note: e.target.value })} /></label>
      <div className="flex gap-2 sm:col-span-2"><Button onClick={() => save()}>Saqlash</Button><Button variant="outline" onClick={() => setEdit(false)}>Yopish</Button></div>
    </div> : <div className="mt-4 flex flex-wrap gap-2">
      {editable && <><Button variant="outline" onClick={() => setEdit(true)}>Tahrirlash</Button><Button variant="ghost" onClick={() => save(true)}>Bekor qilish</Button></>}
      <Button onClick={() => setChat(c => !c)}><MessageCircle className="h-4 w-4" />{chat ? 'Murojaatni yopish' : 'Murojaat qilish'}</Button>
      {!editable && <p className="self-center text-sm text-muted-foreground">So‘rov admin tomonidan ko‘rib chiqilgan — endi tahrirlab bo‘lmaydi.</p>}
    </div>}
    {chat && <div className="mt-4"><BookingChat token={b.access_token} /></div>}
    <p role="status" className="mt-2 text-sm">{msg}</p>
  </div>;
}

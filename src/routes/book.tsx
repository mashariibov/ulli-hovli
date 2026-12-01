import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState, type ReactNode, type FormEvent } from "react";
import { PageHero, Section } from "@/components/Layout";
import { pageHead } from "@/lib/site";
import { useSiteT, useSiteText } from "@/i18n/store";
import { submitBooking } from "@/lib/admin.functions";
import { bookingSchema } from "@/lib/admin-schema";
import { Button } from "@/components/ui/button";
import { MEALS, SERVICES, TRANSPORT_ROUTES, calculateQuote, GUESTHOUSE } from "@/lib/pricing";
import { LANGS, DICTS } from "@/i18n";
import { useMoney } from "@/lib/currency";

export const Route = createFileRoute("/book")({
  head: () => pageHead("Plan & Book Your Visit", "Plan your visit to Ulli Hovli near Khiva: choose fortress entry, activities, meals, guesthouse and transfer in one booking request."),
  component: Book,
});

const field = "w-full rounded-md border bg-card px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-ring";

function F({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1 text-sm font-medium"><span>{label}</span>{children}</label>;
}

function Book() {
  const money = useMoney();
  const text = useSiteText();
  const saveBooking = useServerFn(submitBooking);
  const t = useSiteT(); const b = t.bookPage;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<{reference:string;access_token:string}|null>(null);
  const [f, setF] = useState({
    date: "", time: "10:00", adults: 2, children: 0, visitType: "Half day (3–4 h)",
    services: ["entry"] as string[], meal: "none", diet: "",
    rooms: 0, roomGuests: 2, nights: 1,
    transport: TRANSPORT_ROUTES[0] ?? "", pickup: "", dropoff: "",
    name: "", email: "", phone: "", language: "English", notes: "",
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const people = f.adults + f.children;
  const quote = useMemo(() => calculateQuote({
    people, services: f.services, meal: f.meal,
    rooms: Array.from({ length: f.rooms }, () => ({ guests: f.roomGuests })), nights: f.nights, transport: f.transport,
  }), [f, people]);

  const toggle = (id: string) => set("services", f.services.includes(id) ? f.services.filter((x) => x !== id) : [...f.services, id]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setError("");
    try { setSaved(await saveBooking({data:bookingSchema.parse(f)})); }
    catch { setError(text("Unable to save your request. Check your details and try again.")); }
    finally { setBusy(false); }
  };

  if(saved) return <Section className="space-y-5"><h1 className="text-5xl">{text("Request received")}</h1><p className="text-xl">{saved.reference}</p><p>{text("This is not a confirmed booking. We will check availability and send the final price here.")}</p><Button asChild><Link to="/request/$token" params={{token:saved.access_token}}>{text("View request & messages")}</Link></Button><p className="text-sm text-muted-foreground">{text("Keep your private request link to view replies and approve the final price.")}</p></Section>;

  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
      <Section className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={submit} className="space-y-10">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 font-display text-3xl">{b.s1}</legend>
            <F label={b.date}><input required type="date" className={field} value={f.date} onChange={(e) => set("date", e.target.value)} /></F>
            <F label={b.time}><input type="time" className={field} value={f.time} onChange={(e) => set("time", e.target.value)} /></F>
            <F label={b.adults}><input type="number" min={1} className={field} value={f.adults} onChange={(e) => set("adults", +e.target.value)} /></F>
            <F label={b.children}><input type="number" min={0} className={field} value={f.children} onChange={(e) => set("children", +e.target.value)} /></F>
            <F label={b.visitType}>
              <select className={field} value={f.visitType} onChange={(e) => set("visitType", e.target.value)}>
                {["Short visit (1–2 h)", "Half day (3–4 h)", "Full day", "Overnight stay", "Group / tour operator"].map((o, i) => <option key={o} value={o}>{t.visitTypes[i] ?? o}</option>)}
              </select>
            </F>
          </fieldset>

          <fieldset>
            <legend className="mb-3 font-display text-3xl">{b.s2}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <label key={s.id} className={`flex cursor-pointer gap-3 rounded-md border p-4 ${f.services.includes(s.id) ? "border-primary bg-secondary" : "bg-card"}`}>
                  <input type="checkbox" className="mt-1 accent-primary" checked={f.services.includes(s.id)} onChange={() => toggle(s.id)} />
                  <span><span className="block font-semibold">{t.services[s.id]?.name ?? s.name}</span><span className="text-sm text-muted-foreground">{money(s.price)} / {s.unit === "person" ? t.ui.person : t.ui.order}</span></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 font-display text-3xl">{b.s3}</legend>
            <F label={b.meal}><select className={field} value={f.meal} onChange={(e) => set("meal", e.target.value)}>
              {MEALS.map((m) => <option key={m.id} value={m.id}>{t.meals[m.id] ?? m.name}{m.price ? ` — ${money(m.price)} / ${t.ui.person}` : ""}</option>)}
            </select></F>
            <F label={b.diet}><input className={field} value={f.diet} onChange={(e) => set("diet", e.target.value)} placeholder={b.dietPh} /></F>
          </fieldset>

          <fieldset className="grid gap-4 sm:grid-cols-3">
            <legend className="mb-3 font-display text-3xl">{b.s4}</legend>
            <F label={b.rooms}><input type="number" min={0} className={field} value={f.rooms} onChange={(e) => set("rooms", +e.target.value)} /></F>
            <F label={b.roomGuests}><select className={field} value={f.roomGuests} onChange={(e) => set("roomGuests", +e.target.value)}>{[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}</select></F>
            <F label={b.nights}><input type="number" min={1} className={field} value={f.nights} onChange={(e) => set("nights", +e.target.value)} /></F>
          </fieldset>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 font-display text-3xl">{b.s5}</legend>
            <div className="sm:col-span-2"><F label={b.route}><select className={field} value={f.transport} onChange={(e) => set("transport", e.target.value)}>{TRANSPORT_ROUTES.map((r, i) => <option key={r} value={r}>{t.transportRoutes[i] ?? r}</option>)}</select></F></div>
            <F label={b.pickup}><input className={field} value={f.pickup} onChange={(e) => set("pickup", e.target.value)} /></F>
            <F label={b.dropoff}><input className={field} value={f.dropoff} onChange={(e) => set("dropoff", e.target.value)} /></F>
          </fieldset>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 font-display text-3xl">{b.s6}</legend>
            <F label={b.name}><input required className={field} value={f.name} onChange={(e) => set("name", e.target.value)} /></F>
            <F label={b.email}><input required type="email" className={field} value={f.email} onChange={(e) => set("email", e.target.value)} /></F>
            <F label={b.phone}><input required className={field} value={f.phone} onChange={(e) => set("phone", e.target.value)} /></F>
            <F label={b.prefLang}><select className={field} value={f.language} onChange={(e) => set("language", e.target.value)}>
              {LANGS.map((l) => <option key={l} value={DICTS[l].langName}>{DICTS[l].langName}</option>)}
            </select></F>
            <div className="sm:col-span-2"><F label={b.notes}><textarea rows={4} className={field} value={f.notes} onChange={(e) => set("notes", e.target.value)} /></F></div>
          </fieldset>

          <Button disabled={busy} type="submit" className="h-14 w-full text-lg">{busy ? text("Sending…") : b.submit}</Button>
          {error && <p role="alert" className="text-destructive">{error}</p>}
          <p className="text-sm text-muted-foreground">{b.disclaimer}</p>
        </form>

        <aside className="h-fit rounded-lg bg-night p-6 text-night-foreground lg:sticky lg:top-24">
          <h2 className="text-3xl">{b.estimate}</h2>
          <p className="text-sm opacity-60">{people} {b.guests}</p>
          <p className="mt-2 text-xs opacity-60">{text("Approximate exchange rates; final prices are confirmed in UZS.")}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {quote.lines.length === 0 && <li className="opacity-60">{b.empty}</li>}
            {quote.lines.map((l) => <li key={l.label} className="flex justify-between gap-3"><span>{t.services[l.id]?.name ?? t.meals[l.id] ?? l.label}{l.qty > 1 ? ` × ${l.qty}` : ""}</span><span>{money(l.amount)}</span></li>)}
          </ul>
          <div className="mt-5 flex justify-between border-t border-night-foreground/20 pt-4 font-display text-2xl">
            <span>{b.total}</span><span className="text-gold">{money(quote.total)}</span>
          </div>
          {quote.pending.length > 0 && (
            <div className="mt-5 space-y-2 rounded-md bg-night-foreground/10 p-3 text-xs">
              <p className="font-semibold uppercase tracking-wider text-gold">{b.pendingH}</p>
              {f.rooms > 0 && f.nights > 0 && <p>{text("Guesthouse estimate: {amount} ({rooms} room(s), {nights} night(s)) — subject to availability", {amount: money((GUESTHOUSE[f.roomGuests] ?? 0) * f.rooms * f.nights), rooms: f.rooms, nights: f.nights})}</p>}
              {f.transport !== TRANSPORT_ROUTES[0] && <p>{text("Transport ({route}) — price confirmed by administration", {route: t.transportRoutes[TRANSPORT_ROUTES.indexOf(f.transport)] ?? f.transport})}</p>}
            </div>
          )}
        </aside>
      </Section>
    </>
  );
}

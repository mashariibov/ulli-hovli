// Prices in UZS (so'm). Admin-confirmed items are flagged.
export type Unit = "person" | "order";

export interface Service {
  id: string;
  name: string;
  price: number;
  maxPrice?: number;
  unit: Unit;
  description: string;
}

export const SERVICES: Service[] = [
  { id: "entry", name: "Fortress & museum entry", price: 100_000, unit: "person",
    description: "Guided fortress tour, archery, bread-baking class, Khan's throne photo zone, Turkmen yurts." },
  { id: "horse", name: "Horse riding", price: 30_000, unit: "person", description: "Ride in the fortress grounds." },
  { id: "camel", name: "Camel riding", price: 30_000, unit: "person", description: "A short ride on a Bactrian camel." },
  { id: "blacksmith", name: "Blacksmith master class", price: 300_000, unit: "order", description: "Per booking — one person or a group." },
  { id: "carpet", name: "Carpet weaving master class", price: 200_000, unit: "order", description: "Per booking — one person or a group." },
  { id: "pottery", name: "Pottery workshop", price: 200_000, unit: "order", description: "" },
  { id: "archery", name: "Archery", price: 30_000, unit: "person", description: "" },
  { id: "bread", name: "Tandir bread-baking workshop", price: 150_000, unit: "order", description: "" },
  { id: "costume", name: "Traditional costume photo session", price: 50_000, unit: "person", description: "" },
  { id: "fishing", name: "Fishing", price: 100_000, unit: "person", description: "Fishing at the fortress pond." },
];

export const MEALS = [
  { id: "none", name: "No meal", price: 0 },
  { id: "standard", name: "Traditional meal", price: 100_000 },
  { id: "feast", name: "Festive Turkmen & Uzbek feast", price: 150_000 },
] as const;

export const GUESTHOUSE: Record<number, number> = { 1: 300_000, 2: 500_000, 3: 700_000 };

export const TRANSPORT_ROUTES = [
  "No transport needed",
  "Khiva / Ichan Qala — Ulli Hovli — Khiva",
  "Urgench Airport — Ulli Hovli — Airport",
  "Urgench Railway Station — Ulli Hovli — Station",
  "One-way transfer",
  "Custom route",
];

export interface Selection {
  people: number;
  services: string[];
  meal: string;
  rooms: { guests: number }[];
  nights: number;
  transport: string;
}

export interface Quote {
  lines: { id: string; qty: number; label: string; amount: number }[];
  total: number;
  pending: string[];
}

export function calculateQuote(s: Selection): Quote {
  const people = Math.max(0, Math.floor(s.people));
  const lines: Quote["lines"] = [];
  for (const id of s.services) {
    const svc = SERVICES.find((x) => x.id === id);
    if (!svc) continue;
    const amount = svc.unit === "person" ? svc.price * people : svc.price;
    lines.push({ id: svc.id, qty: svc.unit === "person" ? people : 1, label: svc.unit === "person" ? `${svc.name} × ${people}` : svc.name, amount });
  }
  const meal = MEALS.find((m) => m.id === s.meal);
  if (meal && meal.price > 0) lines.push({ id: meal.id, qty: people, label: `${meal.name} × ${people}`, amount: meal.price * people });

  const pending: string[] = [];
  if (s.rooms.length > 0 && s.nights > 0) {
    const perNight = s.rooms.reduce((sum, r) => sum + (GUESTHOUSE[r.guests] ?? 0), 0);
    pending.push(`Guesthouse estimate: ${formatUZS(perNight * s.nights)} (${s.rooms.length} room(s), ${s.nights} night(s)) — subject to availability`);
  }
  if (s.transport && s.transport !== TRANSPORT_ROUTES[0]) pending.push(`Transport (${s.transport}) — price confirmed by administration`);

  return { lines, total: lines.reduce((a, l) => a + l.amount, 0), pending };
}

export function formatUZS(n: number) {
  return `${n.toLocaleString("en-US").replace(/,/g, " ")} UZS`;
}

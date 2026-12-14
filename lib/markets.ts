// Horloges des places financières : heure locale et statut ouvert / fermé
// (horaires de séance principaux, jours fériés non gérés).
export type Market = { code: string; city: { fr: string; en: string }; tz: string; open: [number, number]; close: [number, number]; lunch?: [[number, number], [number, number]] };

export const markets: Market[] = [
  { code: "PAR", city: { fr: "Paris", en: "Paris" }, tz: "Europe/Paris", open: [9, 0], close: [17, 30] },
  { code: "LDN", city: { fr: "Londres", en: "London" }, tz: "Europe/London", open: [8, 0], close: [16, 30] },
  { code: "NYC", city: { fr: "New York", en: "New York" }, tz: "America/New_York", open: [9, 30], close: [16, 0] },
  { code: "TYO", city: { fr: "Tokyo", en: "Tokyo" }, tz: "Asia/Tokyo", open: [9, 0], close: [15, 30], lunch: [[11, 30], [12, 30]] },
];

export function marketTime(m: Market, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: m.tz, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const h = Number(get("hour")) % 24, min = Number(get("minute"));
  const wd = get("weekday");
  const mins = h * 60 + min;
  const toM = ([a, b]: [number, number]) => a * 60 + b;
  let open = !["Sat", "Sun"].includes(wd) && mins >= toM(m.open) && mins < toM(m.close);
  if (open && m.lunch && mins >= toM(m.lunch[0]) && mins < toM(m.lunch[1])) open = false;
  return { label: `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`, open };
}

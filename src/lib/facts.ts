import { cancellationSentence, depositSentence, propertyPath, site, type Property } from "@/config/site";
import { formatMoney } from "./money";
import { lowestRate } from "./pricing";
import { siteUrl } from "./url";

// "4 king beds and 2 queens" from the bedroom list ("King", "2 Queens · sleeps 4", ...)
function bedSummary(p: Property) {
  const counts = new Map<string, number>();
  for (const r of p.rooms ?? []) {
    for (const part of r.beds.split("·")[0].split(/,|\+| and /)) {
      const m = part.trim().match(/^(\d+)?\s*(king|queen|twin xl|twin|full|bunk)/i);
      if (m) counts.set(m[2].toLowerCase(), (counts.get(m[2].toLowerCase()) ?? 0) + Number(m[1] ?? 1));
    }
  }
  const parts = [...counts].map(([type, n]) => `${n} ${type}${n === 1 ? "" : "s"}`);
  if (!parts.length) return "";
  parts[0] = parts[0].replace(/^(\d+) (\w[\w ]*?)(s?)$/, (_m, n, t, pl) => `${n} ${t}${pl ? " beds" : " bed"}`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
}

// Plain, quotable facts about a home. Used for the "At a glance" block on its page,
// /llms.txt and structured data, so people, search engines and AI assistants all read
// the same answers.
export function propertyFacts(p: Property) {
  const seasons = p.rateSeasons ?? [];
  const weekend = seasons.length ? Math.max(...seasons.filter((s) => s.from.length === 5 && s.weekendCents !== s.weekdayCents).map((s) => s.weekendCents)) : p.weekendRateCents;
  const longest = Math.max(p.minNights, ...seasons.map((s) => s.minNights ?? 0));
  const discounts = [...(p.stayDiscounts ?? [])].sort((a, b) => a.minNights - b.minNights);
  return [
    { label: "Location", value: `${p.location}. ${(p.nearby ?? []).map((n) => `${n.distance} to ${n.place}`).join(", ")}.` },
    { label: "Sleeps", value: `${p.maxGuests} guests` },
    { label: "Bedrooms", value: `${p.bedrooms} bedrooms${bedSummary(p) ? `: ${bedSummary(p)}` : ""}` },
    { label: "Bathrooms", value: `${p.baths}` },
    { label: "Nightly rates", value: `From ${formatMoney(lowestRate(p))} on weeknights; weekends up to about ${formatMoney(weekend)} in peak season; holidays priced higher` },
    { label: "Fees", value: `Cleaning ${formatMoney(p.cleaningFeeCents)} per stay, plus Texas hotel occupancy tax` },
    ...(discounts.length ? [{ label: "Longer stays", value: discounts.map((d) => `${d.percent}% off ${d.minNights}+ nights`).join(", ") }] : []),
    { label: "Minimum stay", value: `${p.minNights} nights (${longest} nights over major holidays)` },
    { label: "Check-in / out", value: `${site.policies.checkInTime} / ${site.policies.checkOutTime}` },
    { label: "Pets", value: p.petFeeCents === null ? "Not allowed" : `Allowed (${formatMoney(p.petFeeCents)} fee)` },
    { label: "Cancellation", value: cancellationSentence() },
    { label: "Security deposit", value: depositSentence() },
    { label: "Book", value: `Direct at ${siteUrl(propertyPath(p.slug))} (best rate), or call/text ${site.contactName} at ${site.phone}` },
  ];
}

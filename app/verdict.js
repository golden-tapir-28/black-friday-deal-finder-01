// The deal verdict: an honest signal of whether a cut is really a deal.
// Percentages alone mislead, because the store chooses the "usual" price on
// the tag, so the verdict reads the discount against the usual price and
// says plainly when a cut is small. The thresholds follow the season's own
// forecasts: about 30% off is the expected peak for electronics, about 23%
// for TVs, so a cut far above that is a genuinely strong deal and a cut far
// below it is not one.
//
//   50% or more      HOT DEAL — a real deal: half price or better.
//   30% to 49%       Good deal — at or above the season's peak discount.
//   15% to 29%       Decent saving — worth a look, not a rush.
//   5% to 14%        Small saving — check the price again before buying.
//   under 5%         Not really a deal — the cut is too small to matter.

export function discountPercent(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function dealVerdict(deal) {
  const pct = discountPercent(deal);
  if (pct >= 50) return { label: "HOT DEAL", tone: "hot", why: `${pct}% off — half price or better. A real deal.` };
  if (pct >= 30) return { label: "Good deal", tone: "good", why: `${pct}% off — at or above the season's peak discount.` };
  if (pct >= 15) return { label: "Decent saving", tone: "ok", why: `${pct}% off — worth a look, not a rush.` };
  if (pct >= 5) return { label: "Small saving", tone: "weak", why: `Only ${pct}% off — check the price again before buying.` };
  return { label: "Not really a deal", tone: "weak", why: `Only ${pct}% off the usual price — the cut is too small to matter.` };
}

export function formatUsd(amount) {
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function formatChecked(iso) {
  return (
    new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC"
  );
}

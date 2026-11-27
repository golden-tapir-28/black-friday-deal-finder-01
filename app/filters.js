// Search, filters and sorting for the deal board. One clear job: take the
// full deal list and the controls' state, and hand back the deals to show,
// in the order the shopper asked for. Nothing here touches the page; the
// views render what it returns.

import { discountPercent, dollarsSaved } from "./verdict.js";

export const SORTS = [
  { id: "biggest-off", label: "Biggest discount" },
  { id: "biggest-saving", label: "Biggest saving ($)" },
  { id: "lowest-price", label: "Lowest price" },
  { id: "highest-price", label: "Highest price" },
];

export const DISCOUNT_STEPS = [
  { id: "0", label: "Any discount", min: 0 },
  { id: "15", label: "15% off or more", min: 15 },
  { id: "30", label: "30% off or more", min: 30 },
  { id: "50", label: "50% off or more", min: 50 },
];

export function emptyFilters() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: "biggest-off" };
}

export function applyFilters(deals, filters) {
  const q = filters.query.trim().toLowerCase();
  const shown = deals.filter((deal) => {
    if (q !== "" && `${deal.title} ${deal.store} ${deal.category}`.toLowerCase().indexOf(q) === -1) return false;
    if (filters.category !== "All" && deal.category !== filters.category) return false;
    if (filters.store !== "All" && deal.store !== filters.store) return false;
    if (discountPercent(deal) < filters.minDiscount) return false;
    return true;
  });
  return sortDeals(shown, filters.sort);
}

export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === "biggest-saving") list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (sort === "lowest-price") list.sort((a, b) => a.price - b.price);
  else if (sort === "highest-price") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => discountPercent(b) - discountPercent(a));
  return list;
}

export function storeNames(deals) {
  const names = [];
  for (const deal of deals) if (!names.includes(deal.store)) names.push(deal.store);
  return names.sort();
}

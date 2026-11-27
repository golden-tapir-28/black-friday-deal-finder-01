// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page. The list shows each deal as a card with its
// product, store, sale price, usual price, discount, verdict and check time,
// so a shopper can judge a deal without opening it; the deal page adds the
// source, the note and the store link.

import { CATEGORIES, deals } from "./data.js";
import { DISCOUNT_STEPS, SORTS, storeNames } from "./filters.js";
import { dealVerdict, discountPercent, dollarsSaved, formatChecked, formatUsd } from "./verdict.js";

const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function verdictChip(deal) {
  const verdict = dealVerdict(deal);
  return `<span class="verdict ${verdict.tone}">${escape(verdict.label)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  return `<article class="card">
  <div class="card-top"><span class="category">${escape(deal.category)}</span>${verdictChip(deal)}</div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="store">${escape(deal.store)}</p>
  <p class="price"><strong>${formatUsd(deal.price)}</strong> <s>${formatUsd(deal.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save">You save ${formatUsd(dollarsSaved(deal))}</p>
  <p class="meta">Checked ${formatChecked(deal.checked)}</p>
  <p class="go"><a href="${escape(deal.url)}" rel="noopener" target="_blank">View at ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

function filterBar(filters) {
  const categories = ["All", ...CATEGORIES];
  const stores = ["All", ...storeNames(deals)];
  return `<section class="filters" aria-label="Search and filters">
  <label class="search">Search deals <input type="search" id="q" value="${escape(filters.query)}" placeholder="Try “headphones”, “TV”, “LEGO”…"></label>
  <div class="row">
    <label>Category
      <select id="category">${categories.map((c) => `<option${c === filters.category ? " selected" : ""}>${escape(c)}</option>`).join("")}</select>
    </label>
    <label>Store
      <select id="store">${stores.map((s) => `<option${s === filters.store ? " selected" : ""}>${escape(s)}</option>`).join("")}</select>
    </label>
    <label>Discount
      <select id="min-discount">${DISCOUNT_STEPS.map((s) => `<option value="${s.id}"${Number(s.id) === filters.minDiscount ? " selected" : ""}>${escape(s.label)}</option>`).join("")}</select>
    </label>
    <label>Sort by
      <select id="sort">${SORTS.map((s) => `<option value="${s.id}"${s.id === filters.sort ? " selected" : ""}>${escape(s.label)}</option>`).join("")}</select>
    </label>
  </div>
</section>`;
}

export function dealList(shown, total, filters) {
  const totalSaved = deals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const best = Math.max(...deals.map((d) => discountPercent(d)));
  const top = [...deals]
    .sort((a, b) => discountPercent(b) - discountPercent(a) || dollarsSaved(b) - dollarsSaved(a))
    .slice(0, 5);
  return `<section class="hero">
  <h1>Black Friday deals, checked today</h1>
  <p class="lede">Real Black Friday and Cyber Monday prices, found and checked by hand on Friday 27 November 2026. Every deal names its store, its sale price, its usual price, when it was checked and where it was read — and says honestly whether the cut is really a deal.</p>
  <p class="stats"><strong>${total} deals on this board</strong> · <strong>${CATEGORIES.length} categories</strong> · <strong>${storeNames(deals).length} stores</strong> · <strong>${formatUsd(totalSaved)} total savings</strong> · <strong>up to ${best}% off</strong></p>
  <div class="topdrops" aria-label="Biggest drops">
    <span class="topdrops-label">Biggest drops</span>
    ${top.map((d) => `<a class="topdrop" href="#/deal/${encodeURIComponent(d.id)}"><strong>${escape(d.title)}</strong><span>${discountPercent(d)}% off · ${formatUsd(d.price)} <s>${formatUsd(d.was)}</s></span></a>`).join("")}
  </div>
</section>
${filterBar(filters)}
<p class="count" id="count">Showing ${shown.length} of ${total} deals</p>
<div class="grid">${shown.map(dealCard).join("") || '<p class="empty">No deal matches those filters. Loosen the search or pick another category.</p>'}</div>
<section class="method">
  <h2>How we check a deal</h2>
  <p>Each price was read from the store's own sale or a deals source that reported the store's price on 27 November 2026, and the board shows the check time and the source on every deal. The verdict reads the discount against the store's usual price: 50% or more is a hot deal, 30% or more a good deal, 15% or more a decent saving, and under 5% is not really a deal. Percentages can mislead when a store inflates the usual price, so a deal that is only a few dollars off says so plainly — see the Apple TV 4K on this board. Prices move during a sale; always confirm the live price at the store before you buy.</p>
</section>`;
}

export function dealPage(deal) {
  const pct = discountPercent(deal);
  const verdict = dealVerdict(deal);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-top"><span class="category">${escape(deal.category)}</span>${verdictChip(deal)}</p>
  <h1>${escape(deal.title)}</h1>
  <p class="price big"><strong>${formatUsd(deal.price)}</strong> <s>${formatUsd(deal.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save big">You save ${formatUsd(dollarsSaved(deal))} off the usual price.</p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Sale price</dt><dd>${formatUsd(deal.price)}</dd>
    <dt>Usual price</dt><dd>${formatUsd(deal.was)}</dd>
    <dt>Discount</dt><dd>${pct}% off — ${formatUsd(dollarsSaved(deal))} saved</dd>
    <dt>Is it really a deal?</dt><dd><strong>${escape(verdict.label)}.</strong> ${escape(verdict.why)}</dd>
    <dt>Checked</dt><dd>${formatChecked(deal.checked)}</dd>
    <dt>Read in</dt><dd>${escape(deal.source)}</dd>
  </dl>
  <p class="note">${escape(deal.note)}</p>
  <p class="go big"><a href="${escape(deal.url)}" rel="noopener" target="_blank">Find it at ${escape(deal.store)} &rarr;</a></p>
  <p class="fine">Prices move during a sale. Confirm the live price at the store before you buy.</p>
</article>`;
}

export function notFound() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

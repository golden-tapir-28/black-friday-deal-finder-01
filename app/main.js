// The deal finder: every deal and a page for each, on hash routes. The
// deals live in data.js, so the site needs no network to show them; each
// deal links out to its store. Search and the four filters re-render the
// list as the shopper types or picks, and the count line says how many
// deals match.
//
//   #/            the board: search, filters, every matching deal
//   #/deal/<id>   one deal, with its verdict, source and store link
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, emptyFilters } from "./filters.js";
import { dealCard, dealList, dealPage, notFound } from "./views.js";

const app = document.getElementById("app");
const filters = emptyFilters();

// A filtered board can be linked to: #/?q=headphones&category=Audio
// &store=Amazon&min=30&sort=biggest-off. The board reads those values on
// load, so a shared link opens with the same search and filters applied.
function readLinkFilters() {
  const query = location.hash.match(/^#\/\?(.+)$/);
  if (!query) return;
  const params = new URLSearchParams(query[1]);
  const q = params.get("q");
  const category = params.get("category");
  const store = params.get("store");
  const min = params.get("min");
  const sort = params.get("sort");
  if (q !== null) filters.query = q;
  if (category !== null) filters.category = category;
  if (store !== null) filters.store = store;
  if (min !== null && !Number.isNaN(Number(min))) filters.minDiscount = Number(min);
  if (sort !== null) filters.sort = sort;
}

readLinkFilters();

function currentDeal() {
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (!match) return null;
  return deals.find((d) => d.id === decodeURIComponent(match[1])) ?? null;
}

function render() {
  window.__shotReady = false;
  readLinkFilters();
  const found = currentDeal();
  if (found) {
    document.title = `${found.title} | Deal Scout`;
    app.innerHTML = dealPage(found);
  } else if (location.hash && !location.hash.match(/^#\/?(\?.*)?$/)) {
    document.title = "Deal not found | Deal Scout";
    app.innerHTML = notFound();
  } else {
    document.title = "Deal Scout — Black Friday deals, checked today";
    app.innerHTML = dealList(applyFilters(deals, filters), deals.length, filters);
    wireFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function renderListOnly() {
  const shown = applyFilters(deals, filters);
  const grid = document.querySelector(".grid");
  const count = document.getElementById("count");
  if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  if (grid) {
    grid.innerHTML =
      shown.map(dealCard).join("") ||
      '<p class="empty">No deal matches those filters. Loosen the search or pick another category.</p>';
  }
}

function wireFilters() {
  const search = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minDiscount = document.getElementById("min-discount");
  const sort = document.getElementById("sort");
  search.addEventListener("input", () => {
    filters.query = search.value;
    renderListOnly();
  });
  category.addEventListener("change", () => {
    filters.category = category.value;
    renderListOnly();
  });
  store.addEventListener("change", () => {
    filters.store = store.value;
    renderListOnly();
  });
  minDiscount.addEventListener("change", () => {
    filters.minDiscount = Number(minDiscount.value);
    renderListOnly();
  });
  sort.addEventListener("change", () => {
    filters.sort = sort.value;
    renderListOnly();
  });
}

window.addEventListener("hashchange", render);
render();

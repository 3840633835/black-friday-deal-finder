// Page templates: the deal list (header, stats, controls, grid, method note) and the
// not-found page. The list itself is rendered by render.js deal cards; this file owns
// the page chrome around them.

import { CATEGORIES, STORES, deals } from "./data.js";
import { countByVerdict, totalSaving } from "./filters.js";
import { dealCard, usd } from "./render.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const SORTS = [
  ["discount", "Biggest discount"],
  ["saving", "Biggest saving ($)"],
  ["price", "Lowest price"],
  ["verdict", "Best verdict first"],
  ["name", "A to Z"],
];

export function statsBar() {
  const strong = countByVerdict(deals, "strong") + countByVerdict(deals, "new-low");
  return `<section class="stats" aria-label="Board totals">
  <div><b>${deals.length}</b><span>deals checked</span></div>
  <div><b>${new Set(deals.map((d) => d.store)).size}</b><span>stores</span></div>
  <div><b>${usd(Math.round(totalSaving(deals)))}</b><span>total savings</span></div>
  <div><b>${strong}</b><span>strong deals or better</span></div>
  <div><b>${countByVerdict(deals, "new-low")}</b><span>new low</span></div>
</section>`;
}

export function controls(state) {
  const chips = CATEGORIES.map(
    (c) => `<button type="button" class="chip${state.category === c ? " on" : ""}" data-category="${c}">${c}</button>`,
  ).join("");
  const storeOptions = STORES.map(
    (s) => `<option${state.store === s ? " selected" : ""}>${s}</option>`,
  ).join("");
  const sortOptions = SORTS.map(
    ([v, label]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${label}</option>`,
  ).join("");
  return `<section class="controls" aria-label="Search and filters">
  <label class="search">Search deals <input type="search" id="q" placeholder="Try &quot;AirPods&quot;, &quot;TV&quot;, &quot;vacuum&quot;&hellip;" value="${escape(state.q ?? "")}"></label>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
  <div class="selects">
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="minOff">
      <option value="0"${Number(state.minOff ?? 0) === 0 ? " selected" : ""}>Any discount</option>
      <option value="20"${Number(state.minOff ?? 0) === 20 ? " selected" : ""}>20% off or more</option>
      <option value="40"${Number(state.minOff ?? 0) === 40 ? " selected" : ""}>40% off or more</option>
    </select></label>
    <label><input type="checkbox" id="onlyNewLow"${state.onlyNewLow ? " checked" : ""}> New lows only</label>
    <label>Sort <select id="sort">${sortOptions}</select></label>
  </div>
</section>`;
}

export function listPage(state, shown) {
  const grid = shown.length === 0
    ? `<p class="empty">No deal matches. Clear the search or loosen a filter.</p>`
    : `<div class="grid">${shown.map(dealCard).join("")}</div>`;
  return `<h1>Black Friday deals, checked one by one.</h1>
<p class="lede">Every deal below was found and its price checked on Friday 27 November 2026 — the product, the store, the sale price, the usual price, and an honest verdict on whether it is really a deal. Nothing here is a guess.</p>
${statsBar()}
${controls(state)}
<p class="count"><b>${shown.length}</b> of ${deals.length} deals${state.q ? ` matching &ldquo;${escape(state.q)}&rdquo;` : ""}${state.category !== "All" ? ` in ${escape(state.category)}` : ""}${state.store !== "All stores" ? ` at ${escape(state.store)}` : ""}${Number(state.minOff ?? 0) > 0 ? ` at ${state.minOff}% off or more` : ""}${state.onlyNewLow ? " — new lows only" : ""}.</p>
${grid}
<section class="method">
  <h2>How we check</h2>
  <p>Each price was read on 27 November 2026 at the store itself or in a deals source that names the store — Best Buy's Black Friday release, 9to5Toys, TradingView / Benzinga, Tom's Guide / TechRadar and Redmond Pie — and the source is named on every deal. The verdict is honest: <b>New low</b> means a source calls it the lowest price ever; <b>Strong deal</b> is 40% off or more; <b>Good deal</b> is 20–39% off; <b>Routine sale</b> is under 20% off, or a small cut on a brand-new model. Discounts are computed from the two prices shown, so the maths always adds up. Prices can change after checking — the check time on each deal says when its price was last read.</p>
</section>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all ${deals.length} deals</a>.</p>`;
}

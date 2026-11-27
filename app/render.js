// HTML for one deal card and one deal detail page, built from the deal data.
// Every value is escaped before it goes into the page. No network loads: the tile
// is CSS, the store link is a plain <a href> (a link, not a load).

import { percentOff, saving, verdictOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const checkedAt = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const TILE_COLORS = {
  TVs: "#7c3aed",
  Audio: "#0e7490",
  Computing: "#1d4ed8",
  Gaming: "#b91c1c",
  Home: "#15803d",
  Toys: "#c2410c",
};

const initials = (title) =>
  title
    .replace(/^(Apple|Amazon|Samsung|Sony|TCL|LG|HP|Dell|Lenovo|Bose|Beats|Sonos|Ninja|Shark|Dyson|Roku|Echo|Nintendo|Gigabyte|Anker|Kindle|LEGO|Insignia|Hisense)\s+/i, "")
    .split(/[\s-]+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export function verdictPill(d) {
  const v = verdictOf(d);
  return `<span class="pill pill-${escape(d.verdict)}">${escape(v.label)}</span>`;
}

export function dealCard(d) {
  const pct = percentOff(d);
  const color = TILE_COLORS[d.category] ?? "#444";
  return `<article class="card">
  <a class="card-main" href="#/deal/${encodeURIComponent(d.id)}">
    <span class="tile" style="background:${color}" aria-hidden="true">${escape(initials(d.title))}</span>
    <span class="card-body">
      <span class="card-title">${escape(d.title)}</span>
      <span class="card-meta">${escape(d.store)} &middot; ${escape(d.category)}</span>
      <span class="card-price"><b>${usd(d.price)}</b> <s>${usd(d.was)}</s> <em class="off">-${pct}%</em></span>
      <span class="card-verdict">${verdictPill(d)}<span class="save">Save ${usd(saving(d))}</span></span>
    </span>
  </a>
  <span class="card-foot">
    <span>Checked ${escape(checkedAt(d.checked))}</span>
    <a class="store-link" href="${escape(d.url)}" rel="noopener" target="_blank">At ${escape(d.store)} &nearr;</a>
  </span>
</article>`;
}

export function dealDetail(d, prev, next) {
  const pct = percentOff(d);
  const v = verdictOf(d);
  const also = (d.also ?? [])
    .map((a) => `<li>${escape(a.store)}: <b>${usd(a.price)}</b> — ${a.price > d.price ? `${usd(a.price - d.price)} more than here` : "the same price"}</li>`)
    .join("");
  return `<p class="crumb"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <header class="detail-head">
    <span class="tile tile-big" style="background:${TILE_COLORS[d.category] ?? "#444"}" aria-hidden="true">${escape(initials(d.title))}</span>
    <div>
      <h1>${escape(d.title)}</h1>
      <p class="detail-meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
    </div>
  </header>
  <section class="price-box">
    <div class="price-now"><span class="now">${usd(d.price)}</span><span class="was">usually ${usd(d.was)}</span></div>
    <div class="price-math">
      <span class="off-big">-${pct}%</span>
      <span class="save-big">You save ${usd(saving(d))}</span>
      <span class="math">${usd(d.was)} &minus; ${usd(d.price)} = ${usd(saving(d))}</span>
    </div>
    <div class="price-side">
      <span class="side-store">At ${escape(d.store)}</span>
      <span class="side-checked">Checked ${escape(checkedAt(d.checked))}</span>
    </div>
  </section>
  <section class="verdict-box verdict-${escape(d.verdict)}">
    <h2>${escape(v.label)} — is it really a deal?</h2>
    <p>${escape(d.reason)}</p>
  </section>
  <section class="buy-box">
    <a class="buy-btn" href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} &nearr;</a>
    <p class="buy-note">The link opens the product at ${escape(d.store)}. Prices can change; this one was checked ${escape(checkedAt(d.checked))}.</p>
    ${also ? `<h3>Same product elsewhere</h3><ul class="also">${also}</ul>` : ""}
  </section>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${pct}% off — save ${usd(saving(d))}</dd>
    <dt>Checked</dt><dd>${escape(checkedAt(d.checked))}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <nav class="pager">
    ${prev ? `<a href="#/deal/${encodeURIComponent(prev.id)}">&larr; ${escape(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a href="#/deal/${encodeURIComponent(next.id)}">${escape(next.title)} &rarr;</a>` : "<span></span>"}
  </nav>
</article>`;
}

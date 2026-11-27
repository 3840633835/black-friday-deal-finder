// BlackTag: the deal finder. Hash routes, with filter state readable from the hash so a
// screenshot can open an exact view:
//
//   #/                                  the full list, biggest discount first
//   #/?min=40                           only 40%-off-or-more deals
//   #/?q=sony                           search for "sony"
//   #/deal/<id>                         one deal, with its verdict and store link
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters } from "./filters.js";
import { dealCard, dealDetail } from "./render.js";
import { listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

function readState() {
  const [path, query] = location.hash.replace(/^#/, "").split("?");
  const params = new URLSearchParams(query ?? "");
  return {
    path: path === "" || path === "/" ? "/" : path,
    state: {
      q: params.get("q") ?? "",
      category: params.get("cat") ?? "All",
      store: params.get("store") ?? "All stores",
      minOff: Number(params.get("min") ?? 0),
      onlyNewLow: params.get("newlow") === "1",
      sort: params.get("sort") ?? "discount",
    },
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All stores") params.set("store", state.store);
  if (Number(state.minOff) > 0) params.set("min", String(state.minOff));
  if (state.onlyNewLow) params.set("newlow", "1");
  if (state.sort !== "discount") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", `#/${qs ? `?${qs}` : ""}`);
}

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function countLabel(state, n) {
  return `<b>${n}</b> of ${deals.length} deals${state.q ? ` matching &ldquo;${escape(state.q)}&rdquo;` : ""}${state.category !== "All" ? ` in ${escape(state.category)}` : ""}${state.store !== "All stores" ? ` at ${escape(state.store)}` : ""}${Number(state.minOff ?? 0) > 0 ? ` at ${state.minOff}% off or more` : ""}${state.onlyNewLow ? " — new lows only" : ""}.`;
}

function renderList(state) {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(state, shown);
  document.title = "BlackTag — Black Friday deals, checked one by one";

  const rerender = () => {
    writeState(state);
    const next = applyFilters(deals, state);
    const count = app.querySelector(".count");
    if (count) count.innerHTML = countLabel(state, next.length);
    const grid = app.querySelector(".grid");
    const empty = app.querySelector(".empty");
    const gridHtml = `<div class="grid">${next.map(dealCard).join("")}</div>`;
    const emptyHtml = `<p class="empty">No deal matches. Clear the search or loosen a filter.</p>`;
    if (next.length === 0) {
      if (grid) grid.outerHTML = emptyHtml;
      if (empty) empty.outerHTML = emptyHtml;
    } else {
      if (grid) grid.outerHTML = gridHtml;
      if (empty) empty.outerHTML = gridHtml;
    }
  };

  app.querySelector("#q").addEventListener("input", (e) => {
    state.q = e.target.value;
    rerender();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      app.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === chip));
      rerender();
    });
  });
  app.querySelector("#store").addEventListener("change", (e) => {
    state.store = e.target.value;
    rerender();
  });
  app.querySelector("#minOff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    rerender();
  });
  app.querySelector("#onlyNewLow").addEventListener("change", (e) => {
    state.onlyNewLow = e.target.checked;
    rerender();
  });
  app.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    rerender();
  });
}

function render() {
  window.__shotReady = false;
  const { path, state } = readState();
  const match = path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    if (!found) {
      document.title = "Not found | BlackTag";
      app.innerHTML = missingPage();
    } else {
      const idx = deals.indexOf(found);
      document.title = `${found.title} | BlackTag`;
      app.innerHTML = dealDetail(found, deals[idx - 1] ?? null, deals[idx + 1] ?? null);
    }
  } else {
    renderList(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();

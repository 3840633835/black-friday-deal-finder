// Filter and sort logic for the deal finder. Pure functions over the deals array:
// nothing here touches the page, so the list view and the screenshot script share it.

export const VERDICTS = {
  "new-low": { label: "NEW LOW", rank: 0 },
  strong: { label: "Strong deal", rank: 1 },
  good: { label: "Good deal", rank: 2 },
  routine: { label: "Routine sale", rank: 3 },
};

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saving = (d) => Math.round((d.was - d.price) * 100) / 100;

export const verdictOf = (d) => VERDICTS[d.verdict] ?? VERDICTS.routine;

// state: { q, category, store, minOff, sort } — every field optional, defaults in applyFilters.
export function applyFilters(deals, state) {
  const q = (state.q ?? "").trim().toLowerCase();
  const category = state.category ?? "All";
  const store = state.store ?? "All stores";
  const minOff = Number(state.minOff ?? 0);
  const onlyNewLow = state.onlyNewLow === true;
  let out = deals.filter((d) => {
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All stores" && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    if (onlyNewLow && d.verdict !== "new-low") return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = state.sort ?? "discount";
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || saving(b) - saving(a),
    saving: (a, b) => saving(b) - saving(a) || percentOff(b) - percentOff(a),
    price: (a, b) => a.price - b.price || percentOff(b) - percentOff(a),
    verdict: (a, b) => verdictOf(a).rank - verdictOf(b).rank || percentOff(b) - percentOff(a),
    name: (a, b) => a.title.localeCompare(b.title),
  };
  out = [...out].sort(by[sort] ?? by.discount);
  return out;
}

export function totalSaving(deals) {
  return deals.reduce((sum, d) => sum + (d.was - d.price), 0);
}

export function countByVerdict(deals, verdict) {
  return deals.filter((d) => d.verdict === verdict).length;
}

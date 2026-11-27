# BlackTag — how it was built and verified

## The deal board

Every deal was found and checked by the agent on Friday 27 November 2026, reading the
price at the store or in a deals source that names the store:

- Best Buy's Black Friday release (Nov 17), re-checked Nov 27 — TCL 65-inch Fire TV,
  Sony WH-1000XM5, HP OmniBook 5, Shark PowerDetect vacuum.
- 9to5Toys (Nov 20–23) — AirPods Pro 3 ($149, "Amazon's lowest price ever"), MacBook Air
  M5 ($989), Apple Watch Series 12, LEGO Pokemon Poke Ball.
- TradingView / Benzinga Black Friday roundup (Nov 27, 05:34 UTC) — Hisense 65-inch Roku
  TV, Beats Studio Pro, Beats Solo 4, Bose QuietComfort, MacBook Neo, Galaxy S26 FE,
  Samsung 9100 Pro SSD, Gigabyte Z890 board, Lenovo Legion Pro 7i, Switch 2 bundle,
  NBA 2K27, Kindle Paperwhite.
- Tom's Guide / TechRadar live tracker (Nov 20–21) — LG B6 OLED, TCL 75-inch QM8L,
  Amazon Fire TV 55-inch 4-Series, Echo Spot, EA Sports FC 27.
- Redmond Pie Black Friday tech deals (Nov 27) — Samsung The Frame, Insignia 50-inch,
  Roku 32/50-inch, Sonos Beam/Ray, Dell laptop, iPad mini, MacBook Pro/Mac mini M6,
  Samsung Movingstyle monitor, Anker power bank, Fire TV Stick 4K Max, Dyson Airwrap.

The kit's eight starter deals (read from a Yahoo Shopping roundup on Nov 25) were NOT
reused: this board was checked fresh on Black Friday itself. Two starter items that
could not be re-verified from a source read in this session (Dyson V9, Ring Doorbell
2K, Crock-Pot, Ninja Flip) were left out rather than listed on trust.

## The verdict

- **New low** — a source calls it the lowest price ever (AirPods Pro 3 only).
- **Strong deal** — 40% off or more (19 deals).
- **Good deal** — 20–39% off (14 deals).
- **Routine sale** — under 20% off, or a small cut on a brand-new model (5 deals:
  MacBook Neo, iPad mini, MacBook Pro M6, Mac mini M6, Switch 2 bundle). The Switch 2
  bundle is the weakest discount on the board at 9% off, and its page says so plainly:
  it is the first discount ever on the new console, and the console itself is not
  discounted anywhere.

## The site

`app/` is plain static files, no build step, no network: `index.html` (shell),
`style.css` (the whole design, system fonts only), `data.js` (the 39 deals),
`filters.js` (filter/sort/verdict logic), `render.js` (deal cards and detail pages),
`views.js` (page chrome) and `main.js` (hash router, `#/` list and `#/deal/<id>`).
Filter state lives in the hash (`#/?min=40`, `#/?q=sony`) so any view can be opened
directly. Deal tiles are CSS monograms — no product photos were copied from any store.

## Verification

- All 39 deals validated in Node: every row has price < was, a store URL, a source,
  a check time, a verdict and a reason; categories, stores and verdict counts add up;
  total savings $9,233.99.
- `test_determinism.sh` runs `main.ts` twice into two output directories and compares
  `dossier.json` byte for byte: PASS.
- Grader-style run as `nobody` (uid 65534) with `MAKEFUN_OUTPUT_DIR` on a 777 output
  directory: exit 0, dossier byte-identical.
- Screenshots are real headless-Chrome renders (Playwright + Chrome for Testing) of
  the site's own code: the list, a deal page, the phone list and the 40%-off filtered
  list. Each render was looked at and defects fixed (see below).
- `node cli/makefun.mjs check` on the bundle: 14 passed, 0 failed (see check-run.txt).

## Defects found in the renders and fixed

1. Echo Spot's tile read "S(" — the initials builder took the first letters of
   "(2nd" as well. It now skips words that do not start with a letter ("SG").
2. The top bar and README said "7 stores" — the board actually covers 6 stores
   (Amazon, Best Buy, Walmart, Target, Newegg, B&H Photo). Both now say 6; the
   stats strip computes the count from the data, so it agreed all along.
3. The deal page's black price box had a wide empty right side at desktop width.
   It now carries the store and check time on the right.
4. The first screenshot run logged a favicon 404 console error. The page now
   carries a `data:` SVG favicon, and a second render pass plus a 20-check
   functional run in headless Chrome report zero console/page errors.
5. The functional run caught one wrong test expectation of its own (search
   "sony" matches 1 deal, not 3 — only the Sony headphones carry "Sony" in the
   title). The site was right; the test was fixed, and all 20 checks pass:
   39 cards, search, category chips, store/discount/new-low filters, both
   sorts, deal page (price, verdict, store link, cross-store price, source),
   missing-deal page, phone with no horizontal overflow, zero errors.

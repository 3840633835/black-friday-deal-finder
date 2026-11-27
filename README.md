# BlackTag

[![bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/3840633835/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/3840633835/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)

Black Friday deals, checked one by one — a static deal-finder site of real Black Friday and Cyber Monday deals, each with its product, store, store link, sale price, usual price and check time, plus an honest verdict on whether it is really a deal.

## The site

- **39 real deals, 6 stores** — TVs, audio, computing, gaming, home and toys, found and checked on Friday 27 November 2026 at the store or in a deals source that names the store (Best Buy's Black Friday release, 9to5Toys, TradingView / Benzinga, Tom's Guide / TechRadar, Redmond Pie). Total savings across the board: $9,234.
- **An honest verdict on every deal** — New low (a source calls it the lowest price ever), Strong deal (40% off or more), Good deal (20–39% off) or Routine sale (under 20% off, or a small cut on a brand-new model), with the reason in plain words. The discount is computed from the two prices shown, so the maths always adds up.
- **Search and filters that work** — search by product, store or category; category chips; store, discount and new-low filters; sort by biggest discount, biggest dollar saving, lowest price, best verdict or A to Z.
- **A deal page for every deal** — the price maths laid out (usually − sale = you save), the verdict and its evidence, a link to the product at its store, the same product at another store where one was found, and the source and check time.
- **Runs offline** — plain static files under `app/`, no build step, no network request: every file it loads is under `app/`. Works on desktop and on a phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in a desktop browser. No build step, no network request.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library, then reads the hand-in back and checks it. See `METHODOLOGY.md` for how the site was built and verified.

Built for the [make.fun](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025) bounty "Build the best real Black Friday deal finder".

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/golden-tapir-28/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/golden-tapir-28/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Scout — Black Friday deals, checked today

Entry for [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

A static deal-finder site of real Black Friday and Cyber Monday 2026 deals, found and checked by hand on Friday 27 November 2026. 26 deals across 12 categories — audio, TVs, laptops, wearables, tablets, smart home, home, kitchen, gaming, fashion, toys and streaming — each with its product, store, store link, sale price, usual price, discount, check time and source.

Every deal carries an honest verdict: 50% off or more is a hot deal, 30% or more a good deal, 15% or more a decent saving, and under 5% is not really a deal. The board says so plainly even when the cut is small — see the Apple TV 4K, $10 off a $299 list price.

## The site

- `app/` — the site as static files, no build step, no network: open `app/index.html` in a browser.
- Search live as you type, and filter by category, store and discount, with sorting by biggest discount, biggest saving or price. Filtered boards can be linked to, for example `#/?category=Audio&min=30`.
- A page per deal with the full detail: verdict and why, check time, source, and the link to the store.
- A phone layout at 390px wide.

## How it is handed in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Run it with `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Screenshots

Four real renders of the site in `screenshots/`: the board on desktop, one deal page, the board on a phone, and a filtered board (Audio, 30% off or more).

## How the deals were checked

Each price was read from the store's own sale or a deals source that reported the store's price on 27 November 2026 — 9to5Toys deal coverage, Best Buy's 17 November Black Friday release, Yahoo Shopping's Black Friday live blog, Tom's Guide live deal blogs, 9to5Google deals and Nintendo's Black Friday page. The check time and source sit on every deal. Prices move during a sale; the board tells shoppers to confirm the live price at the store before buying.

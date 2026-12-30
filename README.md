# Roselle BD — মেস্তা / চুকাই গাইড

Offline bilingual (English/বাংলা) guide to roselle — mesta/chukai, *Hibiscus
sabdariffa* — in Bangladesh. MUSE Project Factory run #777 (2026-12-28, 18:00 slot).

**Live:** https://fahad3235.github.io/roselle-bd/ · **Repo:** https://github.com/fahad3235/roselle-bd

## Problem

"মেস্তা" names two different crops (fibre var. *altissima* vs edible var.
*sabdariffa*) and is also used for kenaf in places, so growers and tea sellers
mix up varieties, yields and vitamin-C claims. This app keeps the types, the
BJRI varieties and the disagreeing numbers visibly apart, with sources.

## Features

- **Guide** — 8 source-labelled facts: two-crop split, names/origin, BJRI
  Mesta-2/-3/-4, fibre yield 2.8 t/ha and 15-day retting, BAU calyx spacing
  trial (60×60 cm: 17.15 t/ha fresh, 0.69 t/ha dry), marginal-land fit, fibre
  quality, and the vitamin-C disagreement (11–15.5 vs ~54 vs 80–100 vs 250
  mg/100 g) shown apart.
- **Varieties** — 8 searchable/filterable/favouritable cards: BJRI Mesta-2,
  Mesta-4, Mesta-3, Hs-24, the two botanical types, plus kenaf and jute marked
  NOT roselle.
- **Planner** — area (decimal/bigha/acre/hectare) → fibre at 3 labelled yield
  levels or calyx/seed at BAU trial yields; plant count from spacing;
  fresh→dry calyx scaler with both published ratios kept apart (BAU ~4.0% vs
  Pabna grower report ~9.1%) and cups at your recipe; sowing-date helper
  (March–June window, +115/+120/+148-day trial markers, Nov–Dec flowering).
- **Safety** — 6 cards: not a medicine, pregnancy/children, tart acid, mould
  in drying, retting water, no spray doses.
- **Harvest log** — localStorage CRUD with validation (future dates rejected),
  JSON export/import, typed-DELETE erase.
- **Quiz** — 8 bilingual questions.
- Full EN/বাংলা toggle with Bangla digits; works fully offline, zero network.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in
`js/core.js` (shared by browser and Node tests), UI in `js/app.js`.

## Prerequisites / install / dev

Any modern browser. Clone and open `index.html`, or serve statically:

```sh
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```sh
node tests/run-tests.js   # 30/30 unit tests
node tests/smoke.mjs      # 58/58 headless-Chromium checks (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

GitHub Pages from `main` branch, root folder.

## Limitations

- Yields are trial/station figures (BAU single site; BJRI station trials), not
  farm guarantees; the planner labels them as such.
- No live prices, no pesticide doses, no medical claims.
- Details of BJRI mesta varieties other than Mesta-2/-3/-4 were not verified
  and are not invented here.
- Log data lives only in the browser's localStorage.

## Status

PUBLISHED_AND_VERIFIED (see ledger run #777). Facts web-verified 2026-12-28:
Mostofa et al. 2021 (BJRI Mesta-3), Al-Mamun et al. 2024 (BJRI Mesta-4),
Islam et al. 2016 roselle review, BAU spacing trial (Madras Agric. J. 2026),
Akubueze et al. 2019 fibre extraction, Daily Asian Age BJRI feature.

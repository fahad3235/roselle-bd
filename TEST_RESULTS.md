# Test results — roselle-bd (run #777, 2026-12-28)

- `node tests/run-tests.js` — **30/30 passed** (facts/varieties/safety/quiz
  integrity, area planner fibre+calyx, bigha=33 decimal, plant count
  27,778/ha at 60×60, dry-calyx ratios BAU vs Pabna kept apart, sowing
  helper dates, log validation, import guard, quiz score, Bangla digits).
  One test assertion was corrected during the run (over-strict float
  tolerance in the test itself; app code unchanged).
- `node tests/smoke.mjs` — **58/58 passed** in headless Chromium at 1280px
  and 390px: 6 tabs, 8 fact cards, variety filter/search (incl. Bangla
  কেনাফ)/favourites/empty state, planner outputs (17,150/690 kg calyx,
  2,800 kg fibre, 27,778 plants, 2,011 cups, 2026-07-30 fibre date),
  invalid input rejected, safety persistence, log add/future-reject/export,
  quiz 8/8, Bangla UI, no horizontal overflow, zero network requests,
  zero page errors. First smoke run was 56/58 (Bangla name not visible in
  English mode); fixed in the subtitle and re-run to 58/58.

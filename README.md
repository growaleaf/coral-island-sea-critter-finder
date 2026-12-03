# Coral Island: Sea Critter Finder & Sell Price Reference

Static page. An "out now" filter (season, time of day, depth, rarity) shows matches sorted by sell price, so you can decide in a few seconds where to dive. A full sortable, searchable table of all 45 sea critters sits below it.

## Data

Parsed from `../source_text.txt` (text-stripped from `../source_bloxodes.html`, bloxodes.com, "All 45 Sea Critters and How to Catch Them in Coral Island", https://bloxodes.com/wiki/coral-island/sea-critters, fetched 2026-12-03; page itself says "Updated on November 18, 2026") via `../parse.py` into `../parsed.json`, then embedded verbatim in `data.js`.

45 sea critters parsed, 0 anomalies, no duplicate names or catalog numbers. "Season" and "Time of Day" are kept as the literal source strings ("All seasons" / "All day" expand to match every filter value); depth is kept as the literal source range string (e.g. "10–20 m", en dash).

## Files

- `index.html` — the page
- `data.js` — the 45 sea critters' depth/season/time-of-day/rarity/sell-price data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source, base sell price only. Actual in-game sell price can vary with the critter's quality. Verify in-game.

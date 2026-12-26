# Golden Cat Ring Island: 1 cat, 7 zones, 48 landmarks, 36 quests, 180 finds

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/hj545681581-ai/golden-cat-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/hj545681581-ai/golden-cat-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

A single-file offline open world. You are the golden British-shorthair
postcat in the deep-blue deer bib, delivering parcels around a ring
island: Harbor Town, Sunflower Farm, Pine Forest, Redrock Canyon,
Snowline Village, Reed Wetland and Volcano Spa Isle.

Walk, ride a scooter, sail a boat, glide, or take the ring railway.
Finish 36 quests (main, side and event: deliveries, races, rescues,
photo runs, collections, escorts and crow-chases), visit 48 named
landmarks, gather 180 finds, buy 18 upgrades, and watch the day turn
through sun, cloud, rain, snow and rainbows. One crow wants your
parcel. Three endings wait: Grand Postcat, Keeper of 180 Treasures,
and Every Landmark, One Cat.

## Play

Open `game/index.html` in a desktop browser. No network, no install.
WASD/arrows move, Shift dashes, E talks / picks up / delivers / boards,
G toggles the glider, M map, J quest journal, U codex and upgrades,
B buys the next affordable upgrade, H help. Touch drag steers.
Progress autosaves in the browser.

## Entry

`main.ts` (Node 22+) copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-game.ts`. Local check:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Built for the free make.fun bounty
[Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).
MIT licensed.

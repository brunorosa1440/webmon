# Verdant Trails

A browser-based creature-collecting game: register as a trainer, receive a starter, explore areas that unlock with your trainer level, battle wild creatures and trainers, earn 8 gym badges and take on the Summit League. All characters, creatures and pixel art are original.

## Files
- `index.html` – the complete game in one file (open it in a browser).
- `src/battle-engine.html` – the GBA-style battle engine the build starts from.
- `src/portal.css`, `src/portal.js` – the web portal (pages, shop, bag, party, catalog, profile).
- `src/trainers.js` – trainer sprites, NPC trainers and trainer battles.
- `src/gyms.js` – gyms, badges and the Summit League.
- `src/activities.js` – Game Center, Explorer Rumble expeditions, Base Camp work and crafting, Auction House and Trade Station.
- `src/evo_species.js` – built-in evolved forms for the starters.
- `src/restevo.js` – evolution scenes and the timed Rest House.
- `src/boxes.js` – storage boxes (20 slots each, buy more, rename).
- `src/status.js` – status conditions (burn, poison, sleep, paralysis), shared EXP and shiny sprites.
- `src/eggs.js` – eggs, hatching and the Daycare.
- `src/editor.js` – creator mode (species, sprites, moves) and shared-database sync.
- `build.py` – assembles everything into `build/assembled.html` and `index.html`.

## Build
```
python3 build.py
```

## Notes
- Player accounts are stored in the browser (test version).
- When hosted as a Claude artifact, creator edits are saved to the artifact's shared database and only the owner can write them.

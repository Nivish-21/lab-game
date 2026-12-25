# Do Not Mix

A 3D school lab in the browser. Pick a bottle, pour it into anything, then heat it, cool it, shake it, light it, titrate it, filter it or distil it. What you make can be bottled and used in the next reaction.

Play it in any modern browser, on a phone or a laptop. There is no sign-in, no download and no server.

## It is a game

It never gives amounts and it leaves steps out on purpose. Do not try any of it at home. In a real lab, what is in the teacher's cupboard is for a teacher only.

## How the chemistry stays right

- `src/content.js` is the only place with chemistry in it: species, reactions, mishaps, fires, captions. No reaction lives in code.
- `src/chem.js` is a small engine with no graphics. A glass is a bag of ions and solids with a temperature. It is deterministic: the same steps always give the same result.
- `npm test` performs every reaction from the reviewed list in the engine, tries every pair of bottles in both orders, and checks that nothing appears that was not poured or made. `TRIPLES=1 npm test` also tries every set of three (30,856 of them).
- The table is frozen: version 31, checksum `5907bf7c7c95`, 688 lines. The game shows the same version and checksum under "About this lab".
- `npm test` and `npm run freeze` fail if a frozen line changes without a new verdict file from the reviewers. A new line may be added, and the game stays silent on it until it passes.
- `docs/reactions.md` lists every sentence of chemistry the game can say and whether reviewers have passed it. The reviewers were AI models working separately, not a human teacher.

The battery is switched off for now (`BATTERY` in `src/rooms.js`). Its five lines wait for new rules from the reviewers, so the game cannot show them. The electricity room is off too.

## Run it

```
npm start        # http://localhost:4173
npm test
```

No build step. three.js is kept in `vendor/`, so nothing is fetched from elsewhere.

## Credits

Built with Claude (Anthropic). Drawn with [three.js](https://threejs.org) (MIT, see `vendor/THREE-LICENSE`). Lettering: [Anek](https://github.com/EkType/Anek) by Ek Type (SIL Open Font License, see `fonts/OFL.txt`). Every sound is made in the browser. Code: MIT.

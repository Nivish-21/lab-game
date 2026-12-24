# Plan: the school lab game (25 Dec 2026)

**What it is.** A real 3D school lab bench in the browser. Pick anything up, put it in anything, heat, cool, shake, light, drip, distil. Every action answers at once. What you make can be bottled and used in the next reaction.

**First ten seconds.** Dark lab, one spotlight, a lump of sodium beside a beaker of water. Any tap or drag drops it in. Bang. The tube lights flicker on and the shelves appear.

## Parts
| File | Job |
|---|---|
| `src/content.js` | Data only: chemicals, reactions, notebook entries, tools. New content lands here. |
| `src/chem.js` | Engine, no graphics. A vessel is a bag of species + temperature + volume. Reads reaction rows. Runs in node tests. |
| `src/lab.js` | Room, light, vessels, liquid shader, solids, crystals, burner, tools. |
| `src/fx.js` | One particle system; smoke, fire, gas, bang, foam, glass. |
| `src/helper.js` | The lab assistant: watches, ducks, holds the nose, cheers. |
| `src/sound.js` | All sound synthesised, starts after the first tap. |
| `src/main.js` | Touch and mouse, tray, notebook, mystery bottle. |
| `src/wire.js`, `src/wetfloor.js` | Second room: circuit truth in one, picture in the other. |

No build step, no server, three.js kept in `vendor/`. GitHub Pages serves the folder.

## A reaction row
`{id, needs, makes, heat|minT|dry|act, rate, fx, title, see, why, danger}`. Effects: colour, precipitate, gas, flame, fire, bang, smoke, stink, crystals, heat, cold, nothing. Colour is computed from what is in the liquid, so mixtures look right without a row for each.

## Order
1. Engine + tests over every pair. 2. Bench, pour, heat, bang. 3. Every effect type. 4. Notebook, mystery bottle, dares. 5. Look at it in a lock turn, fix, publish. 6. The wet floor. 7. Independent check, fix, film.

## Technique map (what makes it look real)
- Environment light and Fresnel glass -> vessels and bottles: edges catch light, middles stay clear.
- Clipped liquid volume with a level plane -> every liquid: stays flat when the glass tilts, sloshes, has a bright rim at the wall.
- Light absorption by colour -> mixtures: deep colours deepen, two colours mix as real ones do.
- Noise front -> pouring: the new colour swirls down instead of switching.
- Soft shadows and contact shade -> bench: nothing floats.
- Warm spot against cool room, then tube lights -> opening.
- Hit-stop, flash, shake, glass, soot -> bang.
- Eased camera with a long lens -> what you hold.

## Main risks
- False chemistry: every pair printed and read by an independent checker; unsure rows left out.
- Phones: pixel ratio capped and lowered by itself when frames run slow; few draw calls.
- Time: the wet floor ships as "coming" if it is not good.

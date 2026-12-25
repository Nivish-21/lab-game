// The one switch for the electricity room. Off, the game is chemistry only: no lightning button, no wet floor, none of its pages in the notebook or its total. Its lines stay in the frozen table.
export const ELECTRICITY=false;
// Share, Post on X and Post on Threads: off until the buttons and every preview picture have been seen in a browser.
export const SHARING=false;
// The new face after a blast (black with soot, wiped off with a sleeve). Off, the blast looks as it did before: smudges, hair on end, a peek over the bench.
export const BLAST_FACE=true;
// The next acts: pop, fire, relief, flare, cold, heat, steam, iodine vapour and white smoke. Off, he does what he did before.
export const MORE_ACTS=true;
// Names of acts that are built but still wait for their look. Empty: all are on.
export const WAITING=new Set(['spill','crack','oops','marvel','clap','laugh','recoil','shrug','stare','fold','thumb','hooray','dance','wary','scratch','fizz','peer','turn','know','gone','coat','look','yawn']);
export const inPlay=id=>ELECTRICITY||!id.startsWith('w-');

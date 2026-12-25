// The one switch for the electricity room. Off, the game is chemistry only: no lightning button, no wet floor, none of its pages in the notebook or its total. Its lines stay in the frozen table.
export const ELECTRICITY=false;
// The battery on the bench. Off: the tool is not offered, its notebook page is out of the book and its total, and none of its lines can be shown. Its lines wait for the reviewers' new rules.
export const BATTERY=false;
// The sink and the waste jar beside the bin, and the rule for which one. Off: one bin takes everything, as before.
export const DISPOSAL=true;
// Share: the card with the picture, Copy, Post on X and Post on Threads. Off: no Share button anywhere.
export const SHARING=true;
// The new face after a blast (black with soot, wiped off with a sleeve). Off, the blast looks as it did before: smudges, hair on end, a peek over the bench.
export const BLAST_FACE=true;
// The next acts: pop, fire, relief, flare, cold, heat, steam, iodine vapour and white smoke. Off, he does what he did before.
export const MORE_ACTS=true;
// Names of acts that are built but still wait for their look. Empty: all are on.
export const WAITING=new Set([]);
export const inPlay=id=>(ELECTRICITY||!id.startsWith('w-'))&&(BATTERY||id!=='electro');
export const parkedLine=id=>!BATTERY&&/^el-/.test(id); // a battery line may wait for its verdict while the battery is off

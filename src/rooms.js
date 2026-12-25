// The one switch for the electricity room. Off, the game is chemistry only: no lightning button, no wet floor, none of its pages in the notebook or its total. Its lines stay in the frozen table.
export const ELECTRICITY=false;
export const inPlay=id=>ELECTRICITY||!id.startsWith('w-');

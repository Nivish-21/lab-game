// The wet floor. Given how a person stands and what they touch, where does the current go?
// Current needs a loop: out of the live wire, through something, and back to the supply through the neutral wire or the earth.
export const CHOICES = {
  feet:{name:'Feet',opts:[['chappals','Rubber chappals'],['bare','Bare feet']]},
  floor:{name:'Floor',opts:[['dry','Dry'],['wet','Wet']]},
  hand:{name:'Touching',opts:[['cooler','The cooler'],['tap','Cooler and tap'],['live','Live wire'],['both','Live and neutral']]},
  earth:{name:'Cooler earthed',opts:[[false,'No'],[true,'Yes']]},
  guard:{name:'Fuse box',opts:[['none','Nothing'],['fuse','Fuse'],['rccb','RCCB']]},
};
// The cooler has a fault: inside it, a live wire has come loose and touches the metal body.
export function trace(s) {
  const viaCooler=s.hand==='cooler'||s.hand==='tap', soleBlocks=s.feet==='chappals'&&s.floor==='dry';
  // 1. the fault finds the earth wire first
  if (viaCooler && s.earth) {
    if (s.guard==='rccb') return R(0,['wire','earthwire'],true,'w-earth','The RCCB cut the power',"The earth wire carried the leak away, the RCCB noticed that less came back than went out, and it switched off. You felt nothing.");
    if (s.guard==='fuse') return R(0,['wire','earthwire'],true,'w-earth','The fuse blew','The earth wire gave the fault an easy road to the ground. So much current rushed down it that the fuse melted and cut the power.');
    return R(1,['wire','earthwire','leak'],false,null,'Only a tingle, this time','The earth wire carries nearly all of it. But nothing has switched off, so the wire is getting hot and the fault is still there.');
  }
  // 2. is there a loop through the body?
  if (s.hand==='both') return R(3,['wire','handhand','neutral'],false,'w-both','A shock, and nothing trips',s.guard==='rccb'?'In through one hand and out through the other. All of it goes back down the neutral wire, so the RCCB sees nothing wrong. Chappals do not matter here.':'In through one hand and out through the other, straight past the heart. The floor and the chappals are not part of this loop at all.');
  if (s.hand==='tap') return loop(s,3,['wire','handhand','tap'],'w-tap','Chappals did not help','In through one hand, across the chest, and out through the tap to its metal pipe in the ground. Your feet were never part of the loop, so rubber soles changed nothing.');
  if (soleBlocks) return R(0,['wire'],false,'w-dry','No shock','Dry rubber breaks the loop, so there is no way out through your feet. It only works while the rubber is dry and whole and your other hand touches nothing.');
  if (s.feet==='chappals') return loop(s,2,['wire','handfeet','floor'],'w-wetsole','Wet chappals, and you still get a shock','Tap water has salts in it and conducts. It makes a film round the edge of the sole, from your foot to the floor, and the current walks round the rubber.');
  if (s.floor==='wet') return loop(s,3,['wire','handfeet','floor'],'w-barewet','The worst way to stand','Wet skin lets in far more current than dry skin, and a wet floor is a wide road to the ground. Down one arm, through the chest, out of both feet.');
  return loop(s,2,['wire','handfeet','floor'],'w-bare','A dry floor is not safe either','Concrete and tiles laid on the ground let some current through, and bare skin does too. Less than on a wet floor, and it can still kill.');
}
function loop(s,harm,path,page,title,why) {
  if (s.guard==='rccb') return R(1,path,true,'w-rccb','A jolt, then the RCCB cut it',why+' The RCCB saw that some current was not coming back and switched off in a blink.');
  if (s.guard==='fuse') return R(harm,path,false,'w-fuse','The fuse did nothing',why+' A fuse only melts when a very large current flows. What goes through a person is far too small to melt it, and more than enough to kill.');
  return R(harm,path,false,page,title,why);
}
const R=(harm,path,trip,page,title,why)=>({harm,path,trip,page,title,why});
export const BIRD={page:'w-bird',title:'The bird is fine',why:'Both feet are on the same wire, so they are at the same voltage and nothing pushes current through the bird. If it touched a second wire or the pole, that would change.'};
export const RESCUE='If someone is being shocked, do not touch them. Switch off the power first, then call for help.';

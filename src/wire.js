// The wet floor. Given how a person stands and what they touch, where does the current go?
// Current needs a loop: out of the live wire, through something, and back to the supply through the neutral wire or the earth.
export const CHOICES = {
  stand:{name:'Standing in',opts:[['dry','Dry chappals'],['wet','Wet chappals'],['bare','Bare feet, wet floor']]},
  hand:{name:'Touching',opts:[['cooler','Faulty cooler'],['tap','Cooler and tap'],['live','Live wire'],['both','Live and neutral']]},
  earth:{name:'Cooler earthed',opts:[[false,'No'],[true,'Yes']]},
  guard:{name:'Fuse box',opts:[['none','Nothing'],['fuse','Fuse'],['rccb','RCCB']]},
};
const FUSE='A fuse melts, and an MCB trips, when the current stays above its rating for long enough, or jumps far above it. What goes through a person is a fraction of an amp, far below the rating of a house fuse or MCB, and more than enough to kill.';
const RCCB='The RCCB saw that some current was not coming back and switched off in a blink.';
const R=(id,harm,path,trip,page,title,why)=>({id,harm,path,trip,page,title,why});
// The cooler has a fault: inside it, a live wire has come loose and touches the metal body.
export function trace(s) {
  const viaCooler=s.hand==='cooler'||s.hand==='tap';
  // 1. the fault finds the earth wire first
  if (viaCooler && s.earth) {
    if (s.guard==='rccb') return R('wire-4',0,['wire','earthwire'],true,'w-earth','The RCCB cut the power',"The earth wire carried the leak away, the RCCB noticed that less came back than went out, and it switched off. You felt nothing.");
    if (s.guard==='fuse') return R('wire-3',0,['wire','earthwire'],true,'w-earth','The fuse or MCB cut the power','The earth wire gave the fault an easy road to the ground. So much current rushed down it that the fuse or MCB cut the power.');
    return R('wire-2',0,['wire','earthwire'],false,null,'Almost no shock','The earth wire carries nearly all of the fault, so the casing is close to earth voltage. But nothing has switched off, so the earth wire can overheat and the fault is still there.');
  }
  // 2. is there a loop through the body?
  if (s.hand==='both') return s.guard==='rccb'
    ? R('wire-9',3,['wire','handhand','neutral'],false,'w-both','A shock, and nothing trips','In through one hand and out through the other. All of it goes back down the neutral wire, so the RCCB sees nothing wrong. Chappals do not matter here. An RCCB cannot stop this, and a fuse will not either. Keeping hands off live and neutral is what protects you.')
    : R('wire-8',3,['wire','handhand','neutral'],false,'w-both','A shock, and nothing trips','In through one hand and out through the other, across the chest and through the heart. That can stop the heart.');
  if (s.hand==='tap') return loop(s,['wire-5','wire-6','wire-7'],3,['wire','handhand','tap'],'w-tap','Chappals did not help','In through one hand, across the chest, and out through the tap and its metal water pipe, if that pipe runs to earth. Your feet were never part of the loop, so rubber soles changed nothing.',' That current can stop the heart.');
  if (s.stand==='dry') return R('wire-1',0,['wire'],false,'w-dry','No shock this time','Your dry chappals and floor kept you off earth, but the cooler is still live and nothing has switched off. Rubber only helps while everything stays dry: a wet floor, a second wire at a different voltage such as the neutral, or a metal tap whose pipes are earthed, changes that.');
  if (s.stand==='wet') return loop(s,['wire-10','wire-11','wire-12'],2,['wire','handfeet','floor'],'w-wetsole','Wet chappals, and you still get a shock','Tap water has salts in it and conducts. It makes a film round the edge of the sole, from your foot to the floor, and the current walks round the rubber.');
  return loop(s,['wire-16','wire-17','wire-18'],3,['wire','handfeet','floor'],'w-barewet','A very dangerous way to stand','Wet skin lets in far more current than dry skin, and a wet floor is a wide road to the ground. In through one hand, up the arm, across the chest, and out through both feet.');
}
function loop(s,ids,harm,path,page,title,why,end='') {
  if (s.guard==='rccb') return R(ids[2],1,path,true,'w-rccb',s.hand==='tap'?'A jolt, then the RCCB cut it, if that pipe runs to earth':'A jolt, then the RCCB cut it',(s.hand==='tap'?why.replace(', if that pipe runs to earth',''):why)+' '+RCCB);
  if (s.guard==='fuse') return R(ids[1],harm,path,false,'w-fuse','The fuse did nothing',why+' '+(harm<3?FUSE.replace('and more than enough to kill','and that can still hurt you badly'):FUSE));
  return R(ids[0],harm,path,false,page,title,why+end);
}
export const BIRD={page:'w-bird',title:'The bird is fine',why:'Both feet are on the same wire, so they are at the same voltage and nothing pushes current through the bird. If it touched a second wire at a different voltage, such as the neutral, or an earthed pole, that would change.'};
export const RESCUE='If someone is still touching the live wire or appliance, do not touch them. Switch off the power at the main switch or the MCB. If you cannot, stand on something dry, such as a wooden board or a plastic mat, and push the wire or appliance away from them with something dry, wooden or plastic. Call your local emergency number at once. If they are not breathing, start CPR. Even if they seem fine, they need a doctor.';

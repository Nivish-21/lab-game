// How the assistant plays each feeling: a few key poses in time. The helper eases from one to the next. No chemistry here: src/feel.js decides which one is true.
// F: where the right hand sits on his face, in the face's own space, so it stays there however he leans.
// y, x, z: where the head goes. tilt, nod, turn. L and R: hands. brow, open (mouth), smile, lid (1 is shut)
const B={y:0,x:0,z:0,tilt:0,nod:0,turn:0,L:[-.62,.10,.62],R:[.62,.10,.62],brow:0,open:0,smile:0,lid:.12,puff:0,wobble:0};
const p=o=>({...B,...o});
export const ACTS={
  // ducks, comes up sooty and smoking with his hair on end, coughs a grey puff first of all, blinks behind smeared glasses, then wipes it off with his sleeve in two strokes, glares at the black cuff and grins
  bang:{len:s=>6+s*.4,keys:[[0,p({y:-1.55,L:[-.3,.62,.25],R:[.3,.62,.25],brow:-.3,open:.4,smile:-.5,lid:.9})],[.62,p({y:.04,z:.12,brow:.7,smile:-.2,lid:.1,L:[-.55,.10,.62],R:[.55,.10,.62]})],[.92,p({y:-.05,z:.22,nod:.30,brow:-.5,open:.85,smile:-.2,lid:1,L:[-.55,.10,.62],R:[.55,.10,.62]})],[1.4,p({y:.05,z:.1,brow:.95,smile:-.15,lid:-.15,L:[-.55,.10,.62],R:[.55,.10,.62]})],[2.55,p({y:.02,z:.1,tilt:-.10,turn:-.25,brow:-.2,lid:1,R:[-.40,1.42,.66],F:[-.36,.13,.44]})],[3.0,p({y:.02,z:.1,tilt:.12,turn:.25,brow:-.2,lid:1,R:[.52,1.42,.62],F:[.42,.13,.42]})],[3.5,p({y:.02,z:.1,tilt:-.10,turn:-.2,lid:1,smile:-.2,R:[-.38,1.08,.70],F:[-.34,-.17,.46]})],[3.95,p({y:.02,z:.1,tilt:.10,turn:.2,lid:1,R:[.50,1.08,.66],F:[.40,-.17,.42]})],[4.4,p({y:.02,z:.08,tilt:.06,turn:.1,nod:.12,brow:-.6,lid:.4,smile:-.8,R:[.34,.98,.78]})],[5.4,p({y:.05,z:.05,brow:.5,smile:.8,lid:.05})]],
    at:[[0,'duck'],[.62,'soot'],[.66,'smoke'],[.98,'cough'],[1.62,'blink'],[2.0,'blink'],[2.65,'wipe1'],[3.6,'wipe2'],[4.2,'cuff'],[5.4,'sigh'],[5.55,'cuffOff']]},
  // coughs and waves it away; with a lot of a gas that does it, the head goes round, the eyes turn to spirals and stars circle, then he shakes it off
  harm:{len:()=>3.5,keys:[[0,p({z:-.18,y:.05,turn:.35,brow:-.5,lid:.75,smile:-.7})],[.35,p({z:.08,nod:.25,x:.12,brow:-.6,open:.7,smile:-.5,lid:1,L:[-.62,1.25,.55],R:[.16,.94,.74],F:[.05,-.25,.53]})],[1.5,p({z:-.04,nod:.2,x:.14,turn:.3,brow:-.6,open:.55,smile:-.5,lid:1,L:[-.62,1.25,.55],R:[.18,.94,.74],F:[.05,-.25,.53]})],[2.4,p({z:-.26,x:.12,turn:.15,brow:.2,smile:-.4,lid:.4})]],at:[[.4,'cough'],[.7,'tear'],[.95,'cough'],[1.6,'cough']],wave:[.3,2.3]},
  // ammonia: the head snaps back, eyes squeezed, and he pulls away. No cough and no tear: the source lists neither
  sting:{len:()=>2.7,keys:[[0,p({z:-.30,y:.10,nod:-.30,brow:.7,lid:-.2,smile:-.6})],[.22,p({z:-.28,y:.05,nod:-.12,turn:.5,brow:-.7,lid:1,smile:-1})],[1.1,p({z:-.26,turn:.35,brow:-.4,lid:.9,smile:-.8,L:[-.55,1.15,.60]})],[1.9,p({z:-.18,brow:.3,lid:.35,smile:-.4})]],at:[],wave:[1.1,1.9]},
  // a whiff of rotten eggs: pinches his nose and steps back
  pinch:{len:()=>2.8,keys:[[0,p({z:-.18,y:.06,nod:-.18,brow:.6,lid:-.1,smile:-.6})],[.3,p({z:-.16,tilt:-.10,brow:-.5,smile:-1,lid:.5,R:[.05,1.17,.60],F:[.02,-.20,.53]})],[2.2,p({z:-.10,brow:.3,smile:-.3,lid:.2})]],at:[[.1,'sniff']]},
  dizzy:{len:()=>8,keys:[[0,p({z:.02,nod:.22,x:.12,brow:-.6,open:.7,smile:-.5,lid:1,L:[-.62,1.25,.55],R:[.16,.94,.74],F:[.05,-.25,.53]})],[1.05,p({x:.34,y:-.18,tilt:-.32,nod:.16,brow:.8,lid:.2,smile:-.6,puff:1,R:[.42,.86,.72],F:[.02,-.27,.52]})],[2.1,p({y:-.05,brow:.6,open:.32,smile:-.35,lid:-.3,wobble:1,L:[-.72,.10,.78],R:[.72,.10,.78]})],[5.5,p({y:.02,brow:-.4,lid:1,smile:-.2,open:.1})],[6.15,p({y:.03,z:-.26,brow:.85,open:.30,smile:-.3,lid:-.05,R:[.60,1.62,.42]})],[7.6,p({z:-.12,brow:.3,lid:.1,smile:-.1})]],at:[[.15,'cough'],[.45,'tear'],[.65,'cough'],[1.15,'gulp'],[2.1,'stars'],[5.35,'clear'],[5.5,'shake']],wave:[0,1.0]},
  // too much hydrogen sulphide dulls the nose itself, and that is the danger sign: he lets go of it, sniffs, looks puzzled at the player, and only then goes dizzy
  dulled:{len:()=>8.4,keys:[[0,p({y:.03,z:.02,tilt:.05,brow:.3,lid:.1,smile:-.2})],[.5,p({y:.04,z:.04,tilt:.24,nod:.02,brow:.85,lid:-.05,smile:-.35,R:[.40,.78,.66]})],[2.3,p({y:-.05,brow:.6,open:.32,smile:-.35,lid:-.3,wobble:1,L:[-.72,.10,.78],R:[.72,.10,.78]})],[5.9,p({y:.02,brow:-.4,lid:1,smile:-.2,open:.1})],[6.5,p({y:.03,z:-.26,brow:.85,open:.30,smile:-.3,lid:-.05,R:[.60,1.62,.42]})],[8,p({z:-.12,brow:.3,lid:.1,smile:-.1})]],at:[[.55,'sniff'],[1.1,'sniff'],[2.3,'stars'],[5.75,'clear'],[5.9,'shake']]},
  // pinches his nose, goes green from the neck up, cheeks fill, a hand flies to his mouth and he leans aside; he never is sick, and it drains away
  rotten:{len:()=>6.4,keys:[[0,p({z:-.2,y:.08,nod:-.2,brow:.6,lid:-.1,smile:-.6})],[.4,p({z:.06,tilt:-.12,brow:-.55,smile:-1,lid:.55,R:[.05,1.17,.60],F:[.02,-.20,.53],L:[-.92,1.0,.45]})],[2.3,p({x:.22,y:-.10,tilt:-.26,brow:.7,lid:-.1,smile:-.5,puff:1,R:[.72,.10,.70],L:[-.55,.10,.62]})],[2.95,p({x:.44,y:-.26,tilt:-.42,nod:.22,brow:.8,lid:.25,smile:-.6,puff:1,R:[.42,.86,.72],F:[.02,-.27,.52],L:[-.62,.10,.66]})],[4.5,p({x:.1,y:-.05,tilt:-.1,brow:.3,lid:.9,smile:-.5,puff:.25,R:[.55,.10,.66]})],[5.2,p({y:-.02,brow:.35,open:.28,smile:-.1,lid:.5})]],at:[[.45,'green'],[2.3,'gulp'],[3.15,'heave'],[3.75,'heave'],[4.5,'gulp'],[5.2,'sigh']],wave:[.5,2.2]},
  // the scent drifts to him, he does not go to it: one sniff that lifts his shoulders, then a long breath out that drops them, eyes shut, hands together, head rolling from side to side. It has to read on a phone from his outline
  sweet:{len:()=>6.2,keys:[[0,p({nod:-.10,brow:.6,lid:-.05,smile:.3})],[.45,p({y:.07,z:-.06,nod:-.30,tilt:.10,brow:.7,lid:1,smile:.8,sho:.09,L:[-.20,.74,.56],R:[.20,.74,.56]})],[2.0,p({y:-.03,z:-.06,nod:-.12,tilt:-.20,brow:.5,lid:1,smile:1,open:.12,sho:-.12,L:[-.17,.72,.58],R:[.17,.72,.58]})],[3.5,p({y:-.03,z:-.06,nod:-.10,tilt:.20,brow:.5,lid:1,smile:1,sho:-.12,L:[-.17,.72,.58],R:[.17,.72,.58]})],[5.0,p({y:.02,brow:.5,smile:1,lid:.05})]],at:[[.1,'wisp'],[.55,'sniff'],[1.0,'sparkle'],[2.05,'sigh']]},
  // iodine vapour: the eyes water and the chest is tight. The source lists no cough
  wince:{len:()=>3.1,keys:[[0,p({z:-.20,y:.05,nod:-.08,turn:.35,brow:-.6,lid:.85,smile:-.8})],[.5,p({z:-.20,nod:.10,turn:.2,brow:-.6,lid:1,smile:-.8,R:[.06,.56,.70]})],[1.9,p({z:-.24,turn:.1,brow:.3,lid:.4,smile:-.4,R:[.06,.56,.70]})]],at:[[.4,'tear']]},
  // a fine white dust: one cough, one wave of the hand
  dust:{len:()=>2.5,keys:[[0,p({z:-.12,turn:.3,brow:-.3,lid:.6,smile:-.4})],[.32,p({z:.05,nod:.24,brow:-.5,open:.7,smile:-.4,lid:1,R:[.16,.94,.74],F:[.05,-.25,.53]})],[.95,p({z:-.14,turn:.12,brow:.3,lid:.25,smile:-.2,L:[-.62,1.25,.55]})]],at:[[.42,'cough']],wave:[.95,2.0]},
  // a small pop: a hop, the glasses jump, and then he likes it
  pop:{len:()=>2.2,keys:[[0,p({y:.17,brow:1,lid:-.3,open:.4,smile:-.1,sho:.10,L:[-.56,.62,.55],R:[.56,.62,.55]})],[.26,p({y:-.04,brow:.8,lid:-.2,open:.25,smile:.1})],[.6,p({y:.05,brow:.5,lid:.05,smile:1})]],at:[[.02,'hop']]},
  // hold, most: he stays in the pose while it is still going on, for at most so many seconds. He never uncovers his eyes at a glare that is still there
  // something is burning: back, wide eyes, open hands up at shoulder height. Alarm, not a cheer
  fire:{hold:1.4,most:6,len:s=>1.2+s*1.3,keys:[[0,p({z:-.24,y:.05,nod:-.12,brow:1,lid:-.35,open:.5,smile:-.4,sho:.06,L:[-.78,1.22,.50],R:[.78,1.22,.50]})],[1.2,p({z:-.20,y:.02,brow:.8,lid:-.2,open:.15,smile:-.4,L:[-.72,.98,.58],R:[.72,.98,.58]})]],at:[]},
  // it is out: the back of a hand over the forehead, and a long breath
  phew:{again:8,len:()=>3,keys:[[0,p({y:.02,tilt:.08,brow:.4,lid:.9,smile:.1,R:[-.22,1.50,.66],F:[-.24,.25,.42]})],[.55,p({y:.02,tilt:-.08,brow:.4,lid:.9,smile:.1,R:[.36,1.50,.62],F:[.30,.25,.40]})],[1.15,p({y:-.06,nod:.12,brow:.3,lid:1,smile:.3,open:.35,sho:-.12})],[2.1,p({y:.03,brow:.4,lid:.05,smile:.9})]],at:[[1.2,'sigh']]},
  // too bright to look at: head away, arm across the eyes, then spots
  flare:{hold:1.2,most:99,len:s=>1.9+s*1.2,keys:[[0,p({z:-.16,turn:.5,nod:.10,brow:-.6,lid:1,smile:-.5,R:[-.20,1.24,.68],F:[-.24,.07,.50]})],[1.35,p({z:-.10,turn:.15,brow:.7,lid:.1,smile:-.2,open:.12})]],at:[[1.45,'spots'],[1.6,'blink'],[2.0,'blink']]},
  // hugs himself and shivers slowly; a little blue, his breath showing
  cold:{len:()=>3.2,keys:[[0,p({y:-.05,sho:.10,nod:.08,brow:.5,open:.15,smile:-.5,lid:.2,shiver:2,L:[.30,.52,.55],R:[-.30,.56,.58]})],[2.5,p({y:-.02,brow:.4,smile:-.2,lid:.1,L:[.26,.48,.56],R:[-.26,.52,.58]})]],at:[[.15,'frost'],[.8,'breath'],[1.9,'breath'],[2.6,'thaw']]},
  // warm work: leans back, a finger in the collar, beads on the forehead
  hot:{len:()=>3.2,keys:[[0,p({x:.26,z:-.18,y:.04,brow:.6,lid:-.1,smile:-.4})],[.35,p({x:.26,z:-.12,nod:-.16,tilt:-.14,brow:.5,lid:.45,open:.22,smile:-.5,L:[-.10,.63,.57]})],[2.4,p({x:.26,z:-.06,brow:.3,lid:.2,smile:.1})]],at:[[.25,'sweat']],wave:[.5,2.2,.06]},
  // steam: a flinch, white glasses, then each glass wiped clear with a finger
  steam:{len:()=>3.6,keys:[[0,p({x:.26,z:-.26,y:.05,turn:.2,brow:.6,lid:.6,smile:-.5})],[.6,p({x:.26,z:-.12,brow:.9,lid:0,smile:-.4,open:.12,tilt:.08})],[1.45,p({x:.26,z:-.10,brow:.5,lid:.3,smile:-.2,R:[-.14,1.24,.68],F:[-.15,.04,.53]})],[2.1,p({x:.26,z:-.10,brow:.5,lid:.3,smile:-.2,R:[.18,1.24,.68],F:[.17,.04,.53]})],[2.8,p({x:.20,brow:.4,lid:.05,smile:.5})]],at:[[.12,'fog'],[1.75,'clearL'],[2.35,'clearR']]},
  // a spill: a wince, a hand over the eyes, a peek through the fingers. again: not twice within so many seconds
  spill:{again:5,len:()=>3,keys:[[0,p({z:-.16,tilt:-.10,turn:.22,brow:-.7,lid:1,smile:-1,sho:.10})],[.28,p({z:-.14,nod:.06,brow:-.5,lid:1,smile:-.8,sho:.08,big:1,R:[-.08,1.24,.70],F:[.04,.05,.58]})],[1.2,p({z:-.12,tilt:-.10,brow:.5,lid:-.1,smile:-.6,sho:.08,big:1,spread:1,R:[-.08,1.24,.70],F:[.04,.05,.58]})],[2.2,p({z:-.06,brow:.6,lid:.05,smile:-.3})]],at:[]},
  crack:{len:()=>4.2,keys:[[0,p({z:-.24,tilt:-.12,turn:.25,brow:-.7,lid:1,smile:-1,sho:.12})],[.25,p({z:-.22,nod:.08,brow:-.5,lid:1,smile:-.8,sho:.10,big:1,R:[-.08,1.24,.70],F:[.04,.05,.58]})],[1.3,p({z:-.20,tilt:-.10,brow:.5,lid:-.1,smile:-.6,sho:.08,big:1,spread:1,R:[-.08,1.24,.70],F:[.04,.05,.58]})],[2.4,p({z:-.16,me:1,brow:.8,lid:-.05,open:.22,smile:-.3,R:[.60,1.62,.42]})]],at:[]},
  oops:{again:5,len:()=>2.4,keys:[[0,p({tilt:.12,brow:-.35,lid:.45,smile:-.8,sho:.08})],[.6,p({tilt:.10,turn:-.20,brow:.2,lid:.3,smile:-.6})],[1.05,p({tilt:.10,turn:.20,brow:.2,lid:.3,smile:-.6})],[1.5,p({tilt:.06,brow:.2,lid:.2,smile:-.3})]],at:[]},
  // something lovely: shining eyes from where he stands. No leaning in and no open mouth at any glass
  marvel:{len:()=>3.4,keys:[[0,p({y:.05,z:-.02,tilt:.12,brow:.8,lid:-.25,smile:.5})],[.45,p({y:.04,z:-.02,tilt:.14,brow:.7,lid:-.3,smile:1,L:[-.17,.70,.58],R:[.17,.70,.58]})],[2.6,p({tilt:.05,brow:.4,lid:0,smile:.9})]],at:[[.25,'shine'],[.4,'sparkle']]},
  clap:{len:()=>4,keys:[[0,p({y:.04,z:-.02,brow:.7,lid:-.25,smile:.8})],...[.5,1.2,1.9].flatMap(t=>[[t,p({y:.05,z:-.02,tilt:.08,brow:.7,lid:-.25,smile:1,L:[-.32,.78,.62],R:[.32,.78,.62]})],[t+.42,p({y:.02,z:-.02,tilt:.08,brow:.7,lid:-.25,smile:1,L:[-.07,.78,.64],R:[.07,.78,.64]})]]),[2.9,p({brow:.4,lid:0,smile:1})]],at:[[.25,'shine'],[1.02,'clap'],[1.72,'clap'],[2.42,'clap']]},
  // foam and the volcano, when the gas is only carbon dioxide or oxygen
  laugh:{len:()=>3,keys:[[0,p({z:-.24,y:.05,brow:1,lid:-.3,open:.3,smile:-.1,sho:.08,L:[-.66,.90,.52],R:[.66,.90,.52]})],[.6,p({z:-.12,nod:-.12,brow:.5,lid:1,open:.55,smile:1,bob:1})],[2.1,p({z:-.05,brow:.4,lid:.05,smile:1})]],at:[]},
  recoil:{again:4,len:()=>2.4,keys:[[0,p({z:-.26,y:.05,brow:1,lid:-.3,open:.25,smile:-.3,sho:.08,L:[-.66,.90,.52],R:[.66,.90,.52]})],[.8,p({z:-.20,turn:.10,brow:.6,lid:-.1,smile:-.3})]],at:[]},
  // me: he looks at the player, not at the glass
  shrug:{len:()=>2.5,keys:[[0,p({nod:.08,brow:.2,lid:.1,smile:0})],[.6,p({me:1,tilt:.16,brow:.8,lid:.1,smile:-.3,sho:.15,L:[-.74,.84,.56],R:[.74,.84,.56]})],[1.7,p({me:1,brow:.3,smile:0})]],at:[]},
  stare:{len:()=>2.4,keys:[[0,p({me:1,brow:-.12,lid:.46,smile:-.15})]],at:[[1.2,'blink']]},
  fold:{len:()=>3.4,keys:[0,.55,1.2,1.85].map((t,i)=>[t,p({me:1,turn:i?(i%2?-.26:.26):0,brow:-.25,lid:.45,smile:-.6,L:[.30,.52,.55],R:[-.30,.56,.58]})]).concat([[2.5,p({me:1,brow:-.2,lid:.4,smile:-.5,L:[.30,.52,.55],R:[-.30,.56,.58]})]]),at:[]},
  // a mix that is refused: the wagging finger and a shake of the head
  refuse:{len:()=>3,keys:[[0,p({me:1,y:.05,z:.10,brow:-.45,open:.12,smile:-.6,lid:.1,wag:1,L:[-.3,.62,.72],R:[.42,1.25,.72]})]],at:[]},
  thumb:{len:()=>2.4,keys:[[0,p({me:1,brow:.5,smile:.8,fist:1,R:[.36,.86,.74]})],[.3,p({me:1,y:.03,tilt:-.06,brow:.5,lid:.05,smile:1,fist:1,R:[.38,1.00,.76]})],[1.9,p({brow:.3,smile:.9})]],at:[]},
  hooray:{len:()=>2.8,keys:[[0,p({me:1,y:.10,brow:.6,open:.45,smile:1,lid:0,L:[-.80,1.46,.30],R:[.80,1.46,.30]})],[.5,p({me:1,y:.08,brow:.6,open:.4,smile:1,lid:1,bob:1,L:[-.80,1.40,.30],R:[.80,1.40,.30]})],[2.1,p({brow:.4,smile:1})]],at:[]},
  dance:{len:()=>3.6,keys:[0,.42,.84,1.26,1.68,2.10,2.52].map((t,i)=>[t,p({me:1,x:i%2?.13:-.13,tilt:i%2?-.18:.18,brow:.5,lid:i%4<2?.05:1,smile:1,bob:1,L:i%2?[-.70,.70,.55]:[-.72,1.45,.35],R:i%2?[.72,1.45,.35]:[.70,.70,.55]})]).concat([[2.95,p({me:1,brow:.5,smile:1})]]),at:[]},
  // a bottle from the teacher's cupboard: a gulp, goggles down, half a step back
  wary:{len:()=>3,keys:[[0,p({me:1,brow:.8,lid:-.15,smile:-.4})],[.35,p({me:1,brow:.6,lid:.5,smile:-.4,R:[.10,1.46,.62],F:[.05,.26,.46]})],[.85,p({brow:.5,lid:.1,smile:-.4,R:[.10,1.20,.68],F:[.19,.05,.52]})],[1.35,p({z:-.30,x:.10,y:-.12,brow:.6,lid:-.05,smile:-.4})]],at:[[.05,'gulp'],[.45,'goggles']]},
  scratch:{len:()=>2.9,keys:[[0,p({tilt:-.10,brow:.4,lid:.15,smile:-.2,itch:1,R:[.30,1.60,.30],F:[.27,.37,.20]})],[2.2,p({tilt:.08,brow:.6,lid:.05,smile:-.1})]],at:[]},
  // six small ones, for what is seen in the glass. up: where his eyes go, 1 up, -1 down. small: the second time running in one glass it is only half as big
  fizz:{small:1,len:()=>1.35,keys:[[0,p({up:-1,nod:.06,brow:.3,lid:-.1,smile:.2})],[.32,p({up:1.3,nod:-.16,brow:.7,lid:-.2,smile:.75})]],at:[]},
  peer:{small:1,len:()=>1.35,keys:[[0,p({up:.7,tilt:.22,nod:.24,brow:.8,lid:-.05,smile:-.05,slip:1})]],at:[]},
  turn:{small:1,len:()=>1.35,keys:[[0,p({y:.06,brow:1,lid:-.4,smile:.2})],[.28,p({y:.05,brow:.9,lid:-.3,smile:.5,one:1,L:[-.86,.82,.74]})]],at:[]},
  know:{small:1,len:()=>1.35,keys:[[0,p({me:1,nod:.18,brow:.3,lid:.25,smile:.5,one:1,R:[.42,1.08,.74]})],[.5,p({me:1,nod:-.04,brow:.6,lid:.1,smile:.8,one:1,R:[.42,1.20,.74]})]],at:[]},
  nod:{small:1,len:()=>1.1,keys:[[0,p({up:-1.0,nod:.05,brow:.2})],[.35,p({up:-.4,nod:.30,brow:.1,lid:.15})],[.75,p({nod:0,brow:.15})]],at:[]},
  gone:{small:1,len:()=>1.35,keys:[[0,p({up:-1.2,nod:.12,brow:.35,lid:.1,smile:0})],[.7,p({up:-.4,nod:.26,brow:.2,lid:.2,smile:.3})],[1.0,p({nod:0,brow:.3,smile:.4})]],at:[]},
  coat:{small:1,len:()=>1.35,keys:[[0,p({tilt:.26,turn:-.10,brow:.5,lid:-.1,smile:0})],[.6,p({me:1,tilt:.22,brow:1,lid:-.1,smile:.15})]],at:[]},
  // the plain one: something changed, and he saw it
  look:{again:3,len:()=>2.2,keys:[[0,p({y:.05,z:-.02,tilt:.08,brow:.7,lid:-.18,smile:.05})],[.95,p({y:.02,nod:.16,brow:.4,lid:.05,smile:.1})],[1.3,p({brow:.4,smile:.1})]],at:[]},
  yawn:{len:()=>3.3,keys:[[0,p({tilt:.05,lid:.45})],[.35,p({nod:-.18,brow:.7,lid:1,open:1,sho:.10,R:[.10,.95,.74],F:[.05,-.27,.60]})],[1.9,p({nod:.06,lid:.6,sho:-.06})],[2.7,p({lid:.2})]],at:[[1.7,'sigh']]},
  // one more look, two small sniffs, a puzzled face at the player
  odd:{len:()=>3.6,keys:[[0,p({y:.05,z:.1,nod:-.12,brow:.5,lid:.3,smile:-.1})],[1.5,p({y:.05,z:.12,tilt:.24,nod:.02,brow:.8,lid:.05,smile:-.35})]],at:[[.3,'sniff'],[.8,'sniff']]},
};
// the strongest fact wins; a weaker one waits, and plays only if it is still true
// spills, cracks and the rest of the bench. What a page or an award brings waits until the reaction itself has been acted out
export const RANK={crack:73,spill:72,refuse:65,wary:64,marvel:50,clap:50,oops:42,scratch:41,recoil:66,laugh:35,fold:31,shrug:30,stare:30,fizz:27,peer:27,turn:27,know:27,nod:28,gone:27,coat:27,dance:24,hooray:22,thumb:20,look:26,yawn:1,bang:100,dizzy:85,dulled:85,harm:80,sting:80,wince:80,rotten:78,pinch:62,phew:91,fire:90,pop:75,flare:70,steam:60,hot:60,cold:60,dust:50,sweet:61,odd:40};
// Never while there is danger, of any kind (src/feel.js, the one switch) or while he himself is green, sooty or dizzy: at such a moment they would be a lie
export const HAPPY=new Set(['thumb','hooray','dance','laugh','clap','marvel','sweet','phew','yawn']);
// Two of them look past something: a good smell past its own care note (the owner asked that he enjoy one), and relief past the card and the mark of the very fire that is now out
export const PAST={sweet:['card'],phew:['card','bench']};
// Praise belongs to what was just done. After so many seconds it is dropped
export const PRAISE_LASTS=4;
// and nothing is merry until this long after the last sign has gone
export const SOBER=2;
// These only watch. They keep still beside grave danger, and otherwise play without their smile
export const CALM=new Set(['pop','fizz','turn','know','gone','coat','peer','look','shrug']);
// how he stands beside a fuse, a fire or a metal at work: back, eyes on it, hands half up, and further back the nearer it gets
export const WARY=p({z:-.20,y:.02,brow:.75,lid:-.24,open:.10,smile:-.4,sho:.05,L:[-.66,.74,.56],R:[.66,.74,.56]});
// what a page or an award brings is not lost in bad air: it waits and plays when the air is clear
export const REWARD=new Set(['thumb','hooray','dance']);
// before an act he glances at the glass and starts a little, so that the eye ties the one to the other. A bang needs no such thing, nor does a yawn
export const GLANCE=p({z:-.07,y:.03,brow:.85,lid:-.28,smile:0,sho:.05}), GLANCE_SEC=.2;
export const glanceOf=name=>name==='bang'||name==='yawn'?0:ACTS[name].small?.12:GLANCE_SEC;
// the seconds after bad air has cleared: not merry at once
export const AFTER=p({brow:.25,lid:.15,smile:0});
// how he stands for as long as the gas is there, by its kind. again: seconds between the small signs. Nothing here that the gas's own source does not list
export const GUARD={
  cough:{again:4.2,sign:'cough',pose:p({z:-.20,turn:.16,nod:.06,brow:-.35,lid:.35,smile:-.6,R:[.16,.94,.74],F:[.05,-.25,.53]})},
  dust:{again:5.5,sign:'cough',pose:p({z:-.14,turn:.12,brow:-.2,lid:.3,smile:-.4,R:[.16,.94,.74],F:[.05,-.25,.53]})},
  sting:{again:3.4,sign:'blink',pose:p({z:-.28,turn:.42,brow:-.55,lid:.62,smile:-.8})},
  tears:{again:4.0,sign:'tear',pose:p({z:-.24,turn:.24,brow:-.3,lid:.48,smile:-.6,R:[.06,.56,.70]})},
  rotten:{again:9e9,sign:'',pose:p({z:-.20,tilt:-.08,brow:-.4,lid:.4,smile:-1,R:[.05,1.17,.60],F:[.02,-.20,.53]})},
  ill:{again:4.6,sign:'gulp',pose:p({z:-.12,y:-.10,tilt:-.18,nod:.10,brow:.5,lid:.42,smile:-.7,puff:.35,R:[.42,.86,.72],F:[.02,-.27,.52]})}, // while he is green
  numb:{again:3.6,sign:'blink',pose:p({z:-.26,brow:.85,lid:-.05,open:.18,smile:-.5,R:[.60,1.62,.42]})}, // the nose no longer warns him: a hand stays up for the teacher
};
// who waits: the strongest first, four at most, each name once
export const line=(q,x)=>[...q.filter(p=>p.name!==x.name),x].sort((a,b)=>RANK[b.name]-RANK[a.name]).slice(0,4);
// a pose at part of its size: half way back to how he stands
export const soften=(q,s)=>{ const o={...q}; for(const k in q) if(typeof q[k]==='number') o[k]=(B[k]||0)+(q[k]-(B[k]||0))*s; if(q.L) o.L=q.L.map((v,i)=>B.L[i]+(v-B.L[i])*s); if(q.R) o.R=q.R.map((v,i)=>B.R[i]+(v-B.R[i])*s); return o; };
export function poseAt(name,t){ const k=ACTS[name].keys; let i=0; while(i<k.length-1&&t>=k[i+1][0]) i++; return k[i][1]; }
export function choose(now,next,still=()=>true){ if(!now) return {play:next}; if(now.name==='rotten'&&next.name==='dulled') return {play:now,wait:next}; /* first the smell, then the head */ if(RANK[next.name]>RANK[now.name]&&!(now.name==='bang')) return {play:next}; return {play:now,wait:next}; }

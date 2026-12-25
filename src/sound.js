// Every sound is made here. Nothing plays before the first tap.
let ac,out,noise,loops={},muted=false;
const now=()=>ac.currentTime;
export function wake(){ if(ac){if(ac.state!=='running')ac.resume();return;} const C=window.AudioContext||window.webkitAudioContext; if(!C) return; ac=new C(); out=ac.createGain(); out.gain.value=muted?0:.8; const c=ac.createDynamicsCompressor(); c.threshold.value=-14; out.connect(c); c.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  const loop=(type,f,q)=>{const s=ac.createBufferSource();s.buffer=noise;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(out);s.start(0,Math.random());return{g,fl};};
  loops={fizz:loop('highpass',5200,.4),flame:loop('lowpass',420,.6),boil:loop('bandpass',260,2.2),pour:loop('bandpass',900,3),gas:loop('bandpass',3000,.7)}; }
export const mute=m=>{muted=m;if(out)out.gain.setTargetAtTime(m?0:.8,now(),.03);};
export const isMuted=()=>muted;
export function level(k,v,f){ const l=loops[k]; if(!l) return; l.g.gain.setTargetAtTime(v,now(),.07); if(f) l.fl.frequency.setTargetAtTime(f,now(),.05); }
export const quiet=()=>{for(const k in loops)level(k,0);};
function burst(type,f0,f1,dur,vol,q=.7,delay=0){ if(!ac)return; const t=now()+delay,s=ac.createBufferSource();s.buffer=noise;const f=ac.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+dur+.02); }
function tone(type,f0,f1,dur,vol,delay=0,att=.004){ if(!ac)return; const t=now()+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.02); }
export const S={
  bang(s=1){burst('lowpass',7000,90,.9*s+.3,1.5*s,.3);burst('highpass',1800,4000,.12,.9*s);tone('sine',130,28,.8*s+.2,1.4*s);tone('triangle',70,30,.5,.8*s,.02);S.glass(1,.10);tone('sine',4200,4150,2.2,.035*s,.3,.2);},
  pop(){burst('bandpass',2600,500,.10,1.3,1.2);tone('sine',980,210,.13,.7);tone('square',2100,900,.06,.10);},
  whoosh(){burst('bandpass',220,1500,.35,.9,.6);burst('lowpass',1400,120,.9,.8,.4,.12);},
  glass(n=1,d=0){for(let i=0;i<9*n;i++){const f=2200+Math.random()*5200;tone('sine',f,f*.985,.12+Math.random()*.35,.07+Math.random()*.07,d+Math.random()*.45*n);}burst('highpass',4500,7000,.22,.4,.5,d);},
  crack(){burst('highpass',3000,6000,.05,.9);tone('sine',3100,2900,.2,.18);S.glass(.6,.03);},
  tink(p=1){tone('sine',2350*p,2330*p,.32,.10);tone('sine',5150*p,5100*p,.16,.045);},
  drop(p=1){tone('sine',620*p,1250*p,.07,.14);},
  thud(){tone('sine',150,70,.10,.25);burst('lowpass',700,200,.06,.18);},
  grain(){burst('highpass',3800,5200,.16,.10,.5);},
  hiss(){burst('highpass',2600,6000,.8,.40,.4);},
  strike(){burst('bandpass',2800,5200,.24,.5,.7);burst('lowpass',900,300,.4,.22,.5,.16);},
  splash(){burst('bandpass',700,2400,.24,.5,.7);for(let i=0;i<5;i++)tone('sine',500+Math.random()*900,900+Math.random()*900,.07,.07,.05+Math.random()*.25);},
  click(){burst('highpass',2500,3500,.025,.22);},
  flick(){burst('bandpass',2600,2400,.03,.30,4);tone('sawtooth',100,100,.18,.035);},
  page(){burst('bandpass',1500,3600,.16,.20,.8);tone('triangle',660,660,.14,.13,.05);tone('triangle',990,990,.26,.13,.15);},
  award(){[523,659,784,1047].forEach((f,i)=>tone('triangle',f,f,.38,.13,i*.09));},
  stink(){tone('sawtooth',230,120,.5,.09,0,.05);tone('sawtooth',233,95,.75,.09,.42,.05);},
  cough(){burst('bandpass',900,300,.13,.5,1.1);burst('lowpass',500,140,.16,.35,.7,.02);}, sniff(){burst('highpass',2400,5200,.17,.13,.6);}, clap(){burst('bandpass',1500,900,.05,.30,.9);burst('highpass',2600,1800,.03,.10,.7);}, gulp(p=1){tone('sine',210*p,95*p,.13,.20);tone('sine',120*p,190*p,.08,.10,.12);}, sigh(){burst('bandpass',1500,420,.55,.10,.5);},
  no(){tone('square',210,200,.11,.07);tone('square',165,150,.2,.07,.13);},
  meh(){tone('triangle',330,247,.25,.09);},
  co2(){burst('highpass',900,1600,1.5,.7,.3);}, sand(){burst('bandpass',1800,900,.7,.4,.5);}, lid(){tone('sine',720,690,.4,.16);tone('sine',1890,1850,.25,.08);},
  buzz(d){if(!ac)return;for(const [f,v] of [[100,.16],[200,.09],[300,.06],[700,.03]]){const o=ac.createOscillator(),g=ac.createGain(),t=now();o.type='sawtooth';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+d-.03);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02);}burst('highpass',3000,5000,d,.22,.4);},
  trip(){burst('lowpass',2200,300,.09,1.1);tone('square',220,90,.07,.25);S.thud();}, chirp(){[0,.12,.3].forEach(d=>tone('sine',3200,4300,.08,.10,d));},
  sprout(){[1318,1568,2093].forEach((f,i)=>tone('sine',f,f,.6,.035,i*.11));},
};

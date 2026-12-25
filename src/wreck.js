// What a big bang does to the room, and the brush that clears it up. How big a bang is comes from chem.js; this file only decides what that size breaks.
import * as T from '../vendor/three.js';
import {mesh,canvas,cyl,box,MAT,std,tex} from './lab.js';
export const BIG=1.4, HUGE=1.9; // BIG takes the glasses beside it, HUGE takes the clock off the wall too
// size of the bang -> what it does. Kept apart from the pictures so that a test can read it
export const damage=size=>({bin:size>=BIG,near:size>=HUGE?2:size>=BIG?1:0,clock:size>=HUGE?2:size>=1?1:0,tiles:size>=HUGE?3:size>=BIG?2:0});

export class Wreck {
  constructor(scene){ this.scene=scene; this.binT=0; this.bin=0; this.state=0; this.lie=0; this.vy=0;
    const face=canvas(256,256,g=>{ g.fillStyle='#fbfaf4';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.strokeStyle='#15201d';g.lineCap='round';for(let i=0;i<60;i++){const a=i*Math.PI/30,r=i%5?112:98;g.lineWidth=i%5?3:9;g.beginPath();g.moveTo(128+Math.sin(a)*r,128-Math.cos(a)*r);g.lineTo(128+Math.sin(a)*118,128-Math.cos(a)*118);g.stroke();} });
    const g=this.clock=new T.Group(); const rim=mesh(new T.TorusGeometry(.27,.035,12,44),MAT.red); g.add(rim,mesh(new T.CircleGeometry(.27,44),std('#fff',.5,0,{map:tex(face)}),0,0,.004,false));
    const hand=(w,l,z,c)=>{const h=new T.Group();h.add(mesh(new T.BoxGeometry(w,l,.008),std(c,.5),0,l*.42,z,false));g.add(h);return h;}; this.hh=hand(.024,.14,.014,'#15201d');this.mm=hand(.018,.21,.02,'#15201d');this.ss=hand(.008,.23,.026,'#d62b1a');
    this.crackTex=tex(canvas(256,256,g=>this.cracks(g))); this.glass=mesh(new T.CircleGeometry(.26,40),new T.MeshBasicMaterial({map:this.crackTex,transparent:true,depthWrite:false}),0,0,.034,false); this.glass.visible=false; g.add(this.glass);
    this.soot=mesh(new T.CircleGeometry(.29,40),new T.MeshBasicMaterial({color:'#17130f',transparent:true,opacity:0,depthWrite:false}),0,0,.036,false); g.add(this.soot); scene.add(g);
    this.tiles=[0,1,2,3,4,5].map(()=>{const m=mesh(new T.PlaneGeometry(.72,.72),new T.MeshBasicMaterial({map:this.crackTex,transparent:true,depthWrite:false,opacity:.85}),0,0,-2.985,false);m.receiveShadow=false;m.visible=false;scene.add(m);return m;}); this.at=0;
    const b=this.brush=new T.Group(); b.add(mesh(box(.62,.10,.16,.03),std('#c8321f',.45),0,.26,0),(()=>{const h=mesh(cyl(.045,.055,.95,14),std('#b98a58',.6),.30,.62,.06);h.rotation.z=-.75;return h;})(),mesh(box(.60,.22,.13,.02),std('#e8d9b0',.9),0,.11,0)); b.visible=false; scene.add(b);
    const pan=this.pan=new T.Group(); pan.add(mesh(box(.8,.03,.55,.01),std('#2d6b8f',.45),0,.02,0),mesh(box(.8,.16,.04,.01),std('#2d6b8f',.45),0,.09,.27),mesh(box(.04,.13,.55,.01),std('#2d6b8f',.45),-.39,.07,0),mesh(box(.04,.13,.55,.01),std('#2d6b8f',.45),.39,.07,0)); pan.visible=false; scene.add(pan); this.home(); }
  cracks(g){ let s=7; const r=()=>(s=(s*16807)%2147483647)/2147483647; g.lineCap='round'; for(const [c,w,o] of [['#0d1413',4,0],['rgba(255,255,255,.75)',1.6,2]]){ s=7; g.strokeStyle=c; for(let i=0;i<9;i++){ let a=i*.698+r()*.4,x=128+o,y=128+o; g.lineWidth=w; g.beginPath(); g.moveTo(x,y); for(let k=0;k<6;k++){a+=(r()-.5)*.8;const l=12+r()*13;x+=Math.cos(a)*l;y+=Math.sin(a)*l;g.lineTo(x,y);} g.stroke(); } } }
  place(port){ this.port=port; this.x=port?-.98:-1.08; this.y=port?1.22:1.24; if(!this.lie) this.home(); }
  home(){ this.state=0; this.lie=0; this.vy=0; this.clock.position.set(this.x??-.98,this.y??1.22,-2.93); this.clock.rotation.set(0,0,0); this.glass.visible=false; this.soot.material.opacity=0; this.stopped=null; this.bin=0; }
  get any(){ return this.state>0||this.bin>0; }
  hit(size,x){ const d=damage(size), n={clock:0,tiles:0}; if(d.bin) this.bin=1; if(d.clock>this.state){ if(d.clock===2) n.clock=1; this.state=d.clock; } this.soot.material.opacity=Math.min(.6,this.soot.material.opacity+.16*size); if(d.clock===2){ this.glass.visible=true; this.stopped??=new Date(); if(!this.lie){this.lie=1;this.vy=1.2;} }
    for(let i=0;i<d.tiles;i++){ const m=this.tiles[this.at++%this.tiles.length]; if(!m.visible) n.tiles++; m.visible=true; const c=.722; /* one tile of the wall */ m.position.x=Math.round((x+(Math.random()-.5)*2.6)/c)*c+.36; m.position.y=[.93,1.4,1.4][i%3]+(Math.random()-.5)*.1; m.rotation.z=(Math.random()*4|0)*Math.PI/2; m.scale.setScalar(.8+Math.random()*.3); } return n; }
  update(dt,bin,groundZ=-1.35){ const t=this.stopped||new Date(), s=t.getSeconds(), m=t.getMinutes()+s/60, h=t.getHours()%12+m/60; this.ss.rotation.z=-s*Math.PI/30; this.mm.rotation.z=-m*Math.PI/30; this.hh.rotation.z=-h*Math.PI/6;
    const c=this.clock; if(this.lie===1){ this.vy-=9*dt; c.position.y+=this.vy*dt; c.position.z+=(groundZ-c.position.z)*Math.min(1,dt*5); c.rotation.x+=(-1.2-c.rotation.x)*Math.min(1,dt*5); c.rotation.z+=dt*2; if(c.position.y<.1){ c.position.y=.1; if(this.vy<-1.4) this.vy*=-.35; else this.lie=2; this.onLand?.(); } } else if(this.state===1) c.rotation.z+=(-.38-c.rotation.z)*Math.min(1,dt*7);
    this.binT+=(this.bin-this.binT)*(1-Math.exp(-dt*(this.bin?9:7))); bin.rotation.z=-1.36*this.binT; bin.position.y=.30*bin.scale.x*Math.sin(Math.min(1,this.binT)*1.57); }
}

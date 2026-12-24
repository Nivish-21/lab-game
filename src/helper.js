// The lab assistant: peeks over the bench, watches what you hold, and reacts to all of it.
import * as T from '../vendor/three.js';
import {mesh,model} from './lab.js';
import {TIME} from './fx.js';

const m=(c,r=.6,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const V=(x,y,z)=>new T.Vector3(x,y,z);
const MOODS={ // y, x: where the head goes. tilt, L and R: hands. brow, open, smile, lid
  idle:{y:0,x:0,z:0,tilt:0,L:[-.62,.10,.62],R:[.62,.10,.62],brow:0,open:0,smile:.7,lid:.12},
  watch:{y:.06,x:-.10,z:.22,tilt:.07,L:[-.5,.12,.7],R:[.5,.12,.7],brow:.25,open:0,smile:.4,lid:0},
  duck:{y:-1.55,x:.1,z:0,tilt:0,L:[-.3,.62,.25],R:[.3,.62,.25],brow:-.3,open:.4,smile:-.5,lid:.8},
  peek:{y:-.62,x:0,z:0,tilt:.05,L:[-.5,.10,.55],R:[.5,.10,.55],brow:.5,open:0,smile:-.1,lid:0},
  nose:{y:.02,x:.62,z:-.12,tilt:-.18,L:[-.95,1.05,.4],R:[.05,1.18,.56],brow:-.5,open:0,smile:-1,lid:.45,wave:1},
  cheer:{y:.12,x:0,z:.05,tilt:.04,L:[-.82,1.75,.15],R:[.82,1.75,.15],brow:.45,open:.55,smile:1,lid:0,wave:.6},
  wow:{y:.1,x:-.05,z:.15,tilt:.05,L:[-.40,1.02,.42],R:[.40,1.02,.42],brow:.7,open:.6,smile:0,lid:-.1},
  no:{y:.05,x:0,z:.15,tilt:0,L:[-.3,.62,.72],R:[.42,1.25,.72],brow:-.45,open:.15,smile:-.6,lid:.1,wag:1},
  cold:{y:-.05,x:0,z:0,tilt:0,L:[.30,.52,.55],R:[-.30,.56,.58],brow:.3,open:.12,smile:-.3,lid:.2,shiver:1},
};
export class Helper {
  constructor(scene){
    const g=this.g=new T.Group(); scene.add(g); this.skin=m('#a9704b',.55); this.coat=m('#e9eeec',.8); this.hair=m('#1c1512',.5); const dark=m('#14100f',.35), white=m('#fdfdfb',.25);
    // coat
    const body=this.body=new T.Group(); g.add(body); const torso=mesh(new T.LatheGeometry([[0,-1.2],[.62,-1.2],[.60,-.4],[.57,.1],[.54,.42],[.44,.60],[.24,.69],[.17,.72],[0,.73]].map(p=>new T.Vector2(...p)),36),this.coat); torso.scale.z=.66; body.add(torso);
    const shirt=mesh(new T.ConeGeometry(.17,.42,3),m('#3e8f86',.7),0,.50,.30); shirt.rotation.set(-.18,0,Math.PI); shirt.scale.z=.3; body.add(shirt); for(const s of [-1,1]){const l=mesh(new T.RoundedBoxGeometry(.13,.46,.035,2,.015),this.coat,s*.12,.47,.35);l.rotation.set(-.25,s*.25,s*.32);body.add(l);}
    body.add(mesh(new T.CylinderGeometry(.125,.14,.22,18),this.skin,0,.76,.02)); const pen=mesh(new T.CylinderGeometry(.014,.014,.2,8),m('#e0301e',.4),.30,.34,.335);body.add(pen);const pk=mesh(new T.RoundedBoxGeometry(.19,.17,.02,2,.01),this.coat,.30,.22,.352);pk.rotation.y=.18;body.add(pk);
    // head
    const h=this.head=new T.Group(); h.position.set(0,1.18,.04); g.add(h);
    const hg=new T.SphereGeometry(.38,40,32),a=hg.attributes.position; for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const j=Math.max(0,-y/.38);x*=1-.20*j*j;z*=1-.10*j;y*=1.12;if(z>0&&y<0)z+=.03*Math.exp(-((y+.2)**2)/.02);a.setXYZ(i,x,y,z);} hg.computeVertexNormals(); h.add(mesh(hg,this.skin));
    for(const s of [-1,1]){const e=mesh(new T.SphereGeometry(.075,16,12),this.skin,s*.375,-.01,0);e.scale.set(.5,1,.75);h.add(e);}
    // hair: a cap with a swept quiff; after a bang the quiff is gone and spikes stand up
    const cg=new T.SphereGeometry(.40,40,28,0,6.284,0,1.5),ca=cg.attributes.position;for(let i=0;i<ca.count;i++){let x=ca.getX(i),y=ca.getY(i),z=ca.getZ(i);const f=Math.max(0,z/.4);y=y*1.16+.012;const line=.115+.10*f+.03*Math.sin(x*16);if(y<line)y=line+(y-line)*.12*(1-f);const k=1.03+.018*Math.sin(Math.atan2(x,z)*14+y*9);ca.setXYZ(i,x*k,y,z*k*1.02);}cg.computeVertexNormals();const cap=mesh(cg,this.hair,0,.02,-.03);h.add(cap);
    this.quiff=[]; for(let i=0;i<9;i++){const t=i/8,q=mesh(new T.SphereGeometry(.15,20,14),this.hair);q.position.set(-.25+t*.50,.375+.075*Math.sin(t*2.6+.3),.215-.10*t-.05*(i%2));q.scale.set(1.15,.52+.16*(i%2),1.0);q.rotation.set(-.35,.5,-.55+.65*t);h.add(q);this.quiff.push(q);} for(const s of [-1,1]){const q=mesh(new T.SphereGeometry(.09,16,12),this.hair,s*.355,.10,.09);q.scale.set(.34,1.35,.75);h.add(q);}
    model('hair').then(o=>{if(!o)return;const m=mesh(Object.values(o)[0],this.hair);h.add(m);cap.visible=false;for(const q of this.quiff)h.remove(q);this.cut=m;});
    this.locks=[]; for(let i=0;i<21;i++){const an=-1.3+2.6*((i%7)/6)+(i>6?.18:0),row=Math.floor(i/7);const lg=new T.ConeGeometry(.075,.40+.08*((i*5)%3),9);lg.translate(0,.17,0);const l=mesh(lg,this.hair);l.position.set(Math.sin(an)*.30,.30+Math.cos(an)*.10,.20-.20*row);l.rotation.set(.35-.42*row+.15*Math.sin(i*3),0,-an*.8);l.scale.setScalar(.001);h.add(l);this.locks.push(l);}
    // soot lands in smudges on the cheeks, forehead and nose; the glasses kept the eyes clean
    this.smut=new T.MeshBasicMaterial({color:'#35322f',transparent:true,opacity:0,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<26;i++){const a=i*2.4,r=(i%7)*3.4;const q=g.createRadialGradient(32+Math.cos(a)*r,32+Math.sin(a)*r*.7,0,32+Math.cos(a)*r,32+Math.sin(a)*r*.7,9);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);}return new T.CanvasTexture(c);})()}); for(const [x,y,z,w,q] of [[-.21,-.13,.335,.21,.3],[.23,-.10,.32,.17,-.5],[.05,.27,.345,.24,.1],[.02,-.03,.445,.09,0],[-.10,-.30,.31,.15,.6]]){const s=mesh(new T.PlaneGeometry(w,w*.8),this.smut,x,y,z,false);s.receiveShadow=false;s.renderOrder=3;s.lookAt(x*3,y*2.2,z*3.2);s.rotateZ(q);h.add(s);}
    // eyes, glasses, brows
    this.eyes=[];this.brows=[];this.lids=[]; for(const s of [-1,1]){const e=new T.Group();e.position.set(s*.145,.055,.315);e.add(mesh(new T.SphereGeometry(.088,24,18),white,0,0,0,false));const p=new T.Group();const iris=mesh(new T.CircleGeometry(.047,24),m('#3a2415',.3),0,0,.0885,false);const pu=mesh(new T.CircleGeometry(.028,20),dark,0,0,.0895,false);const gl=mesh(new T.CircleGeometry(.011,12),new T.MeshBasicMaterial({color:'#fff'}),.016,.018,.0905,false);p.add(iris,pu,gl);e.add(p);e.p=p;h.add(e);this.eyes.push(e);
      const lid=mesh(new T.SphereGeometry(.0935,24,12,0,6.284,0,1.57),this.skin,0,0,0,false);e.add(lid);this.lids.push(lid);
      const r=mesh(new T.TorusGeometry(.125,.011,10,36),dark,s*.15,.05,.405);h.add(r);const b=mesh(new T.CapsuleGeometry(.018,.12,4,10),this.hair,s*.15,.225,.36);b.rotation.z=Math.PI/2;h.add(b);this.brows.push(b);const arm=mesh(new T.CylinderGeometry(.008,.008,.36,6),dark,s*.325,.06,.24);arm.rotation.x=Math.PI/2;arm.rotation.z=s*-.35;h.add(arm);}
    const br=mesh(new T.TorusGeometry(.028,.010,8,14,Math.PI),dark,0,.055,.412);h.add(br); const nose=this.nose=mesh(new T.SphereGeometry(.052,18,14),this.skin,0,-.045,.385);nose.scale.set(.9,1.05,1);h.add(nose);
    // mouth: a curve that bends from smile to frown, and an open mouth
    this.mouthG=new T.BufferGeometry();this.mouthP=new Float32Array(3*2*13);this.mouthG.setAttribute('position',new T.BufferAttribute(this.mouthP,3));const ix=[];for(let i=0;i<12;i++){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);}this.mouthG.setIndex(ix);this.mouth=mesh(this.mouthG,new T.MeshBasicMaterial({color:'#3a130e',side:T.DoubleSide}),0,-.19,0,false);this.mouth.frustumCulled=false;h.add(this.mouth);
    const ch=m('#d4574a',.8,{transparent:true,opacity:.0});this.cheeks=[-1,1].map(s=>{const c=mesh(new T.SphereGeometry(.06,14,10),ch,s*.22,-.1,.30,false);c.scale.z=.3;h.add(c);return c;});
    // arms and hands
    this.arm=[-1,1].map(s=>{const o={s,up:mesh(new T.CapsuleGeometry(.115,1,6,16),this.coat),lo:mesh(new T.CapsuleGeometry(.10,1,6,16),this.coat),hand:new T.Group(),p:V(s*.6,.1,.6)};const pg=new T.SphereGeometry(.105,18,14);const palm=mesh(pg,this.skin);palm.scale.set(.9,1,.55);o.hand.add(palm);o.f=[];for(let i=0;i<4;i++){const f=mesh(new T.CapsuleGeometry(.027,.10,4,8),this.skin,(i-1.5)*.052,.13-Math.abs(i-1.4)*.012,.0);o.hand.add(f);o.f.push(f);}const th=mesh(new T.CapsuleGeometry(.03,.07,4,8),this.skin,-s*.11,.03,.01);th.rotation.z=s*.7;o.hand.add(th);o.elbow=mesh(new T.SphereGeometry(.112,18,14),this.coat);o.sh=mesh(new T.SphereGeometry(.125,18,14),this.coat);g.add(o.elbow,o.sh);const cuff=mesh(new T.CylinderGeometry(.115,.12,.09,16),this.coat,0,-.12,0);o.hand.add(cuff);g.add(o.up,o.lo,o.hand);return o;});
    this.now=JSON.parse(JSON.stringify(MOODS.peek));this.want=MOODS.idle;this.mood='idle';this.until=0;this.soot=0;this.sootTo=0;this.look=V(0,.8,1);this.gx=0;this.blink=2;this.a=V();this.b=V();this.c=V();this.up=V(0,1,0);this.q=new T.Quaternion();this.cs=new T.Color();this.kc=[new T.Color('#a9704b'),new T.Color('#201b19'),new T.Color('#f6f7f5'),new T.Color('#8d8a85')];
  }
  set(mood,sec=2.6){this.mood=mood;this.want=MOODS[mood];this.until=TIME.value+sec;}
  hold(p){this.fixed=p;}
  blacken(){this.sootTo=1;this.sootEnd=TIME.value+6.5;}
  place(x,z,s=1){this.g.position.set(x,0,z);this.g.scale.setScalar(s);this.g.rotation.y=-x*.07;}
  update(dt){
    const t=TIME.value,n=this.now;let w=this.fixed||this.want; if(!this.fixed&&t>this.until&&this.mood!=='idle'){this.mood='idle';w=this.want=MOODS.idle;}
    const k=1-Math.exp(-dt*(this.mood==='duck'?16:7)); for(const p of ['y','x','z','tilt','brow','open','smile','lid'])n[p]+=(w[p]-n[p])*k; for(const p of ['L','R'])for(let i=0;i<3;i++)n[p][i]+=(w[p][i]-n[p][i])*k;
    if(this.sootTo&&t>this.sootEnd)this.sootTo=0;this.soot+=(this.sootTo-this.soot)*(this.sootTo?1-Math.exp(-dt*12):1-Math.exp(-dt*1.2));this.smut.opacity=this.soot*.62;this.coat.color.copy(this.kc[2]).lerp(this.kc[3],this.soot*.35);
    this.zapped=(this.zapped||0)+((this.zap?1:0)-(this.zapped||0))*(1-Math.exp(-dt*(this.zap?20:.7)));const br=Math.sin(t*1.7)*.012,sh=w.shiver?Math.sin(t*46)*.012:this.zap?Math.sin(t*61)*.028*this.zap:0;this.body.position.set(n.x*.8+sh,n.y*.92+br,n.z*.6);this.body.rotation.z=-n.tilt*.4;this.head.position.set(n.x+sh,1.18+n.y+br*1.5,.04+n.z);
    this.head.rotation.z=n.tilt+(w.wag?Math.sin(t*9)*.05:0);const lx=Math.max(-.6,Math.min(.6,(this.look.x-this.g.position.x-n.x)*.32));this.gx+=(lx-this.gx)*(1-Math.exp(-dt*5));this.head.rotation.y=this.gx*.75+(w.wag?Math.sin(t*9)*.22:0);this.head.rotation.x=.10+n.y*.02-(w===MOODS.cheer?.12:0);
    this.blink-=dt;if(this.blink<-.13)this.blink=1.6+((t*7.3)%1)*3;const bl=this.blink<0?1:0; for(const e of this.eyes){e.p.rotation.set(.16,this.gx*.7,0);} for(const l of this.lids)l.rotation.x=-1.05+Math.max(bl*1.45,n.lid*1.15)-(this.soot>.5?.35:0);
    this.brows.forEach((b,i)=>{const s=i?1:-1;b.position.y=.225+n.brow*.05;b.rotation.z=Math.PI/2+s*n.brow*.45*(n.brow<0?1:-.35);}); {const q=Math.min(1,Math.max(this.soot*1.6,this.zapped)),wb=1+.04*Math.sin(t*9);for(const l of this.locks)l.scale.set(Math.max(.001,q),Math.max(.001,q*wb),Math.max(.001,q));for(const u of this.quiff)u.visible=q<.35;}
    const P=this.mouthP,W=.115-.03*n.open+.02*Math.max(0,n.smile);for(let i=0;i<=12;i++){const u=i/6-1,y=n.smile*.045*(u*u-.5)*1.3,o=(.009+n.open*.085*Math.sqrt(Math.max(0,1-u*u))),z=.385-.12*u*u*W/.11-.02*Math.abs(n.smile);P.set([u*W,y+o*(n.smile>0?.35:1),z, u*W,y-o*1.15,z-.004],i*6);}this.mouthG.attributes.position.needsUpdate=true;
    for(const o of this.arm){const p=o.s<0?n.L:n.R,wv=(w.wave&&o.s<0)?Math.sin(t*11)*.12*w.wave:(w.wave===.6)?Math.sin(t*9+1)*.08:0;o.p.set(p[0]+(this.mood==='nose'&&o.s>0?n.x-.0:(p[1]>.4?n.x*.9:0))+wv+(w.wag&&o.s>0?Math.sin(t*9)*.16:0)+sh,p[1]+(p[1]>.4&&this.mood!=='duck'?n.y*.9:0)-(this.mood==='duck'?.95:0),p[2]);
      const S=this.a.set(o.s*.50+n.x*.8,.50+n.y*.92,.02+n.z*.6),H=this.b.copy(o.p),d=S.distanceTo(H),L=.66,mid=this.c.copy(S).add(H).multiplyScalar(.5),bend=Math.sqrt(Math.max(.0,L*L-d*d*.25));mid.x+=o.s*bend*.75;mid.y-=bend*.45;
      (o.S||(o.S=V())).copy(S);(o.M||(o.M=V())).copy(mid);o.elbow.position.copy(mid);o.sh.position.copy(S);this.limb(o.up,S,mid);this.limb(o.lo,mid,H);o.hand.position.copy(H);const flat=p[1]<.2&&!this.fixed;o.hand.rotation.set(flat?-1.35:-.1,0,flat?o.s*.15:-o.s*.12);o.f.forEach((f,i)=>{const curl=w.wag&&o.s>0&&i!==1?1.7:this.mood==='nose'&&o.s>0?1.1:0;f.rotation.x+=(curl-f.rotation.x)*k;f.scale.y+=((curl>1.2?.6:1)-f.scale.y)*k;});}
  }
  limb(o,a,b){const d=a.distanceTo(b);o.position.copy(a).add(b).multiplyScalar(.5);o.scale.y=Math.max(.15,d/1.22);this.dir=(this.dir||V()).copy(b).sub(a).normalize();o.quaternion.setFromUnitVectors(this.up,this.dir);}
}

// The room: light, wall, bench, shelves of bottles, tools and the camera.
import * as T from '../vendor/three.js';
import {CHEMICALS} from './content.js';
import {LIT,TIME,flame} from './fx.js';
import {glassMat} from './glass.js';

const V=(x,y)=>new T.Vector2(x,y);
export const lathe=(pts,seg=32)=>new T.LatheGeometry(pts.map(p=>V(...p)),seg);
const std=(color,roughness=.6,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
export const mesh=(g,m,x=0,y=0,z=0,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;return o;};
const cyl=(r1,r2,h,s=24)=>new T.CylinderGeometry(r1,r2,h,s), box=(w,h,d,r=.02,s=2)=>new T.RoundedBoxGeometry(w,h,d,s,r);
export const MAT={steel:std('#c3c9cd',.28,.95),dark:std('#33383b',.5,.7),brass:std('#c79a4b',.32,.95),wood:std('#b98a58',.62),pale:std('#e9ecea',.55),red:std('#c8321f',.42),black:std('#17191a',.55),rubber:std('#9b3b2a',.75),cork:std('#b88a5b',.9),white:std('#f4f5f3',.5),clamp:std('#5a6367',.45,.8),yellow:std('#f3b61f',.5)};

function canvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
const tex=(c,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};

// ---------- labels: one picture holds them all
const COLS=8, CW=256, CH=176, ROWSN=8;
const CELL={}; CHEMICALS.forEach((c,i)=>CELL[c.id]=i);
export const cellUV=i=>[(i%COLS)/COLS,1-(Math.floor(i/COLS)+1)/ROWSN];
let atlasCanvas, atlasTex;
function fit(g,s,w,size,weight,width='condensed'){ do{g.font=`${weight} ${size}px Anek`;size-=2;}while(g.measureText(s).width>w&&size>12); return size; }
export function drawLabel(i,o){ const g=atlasCanvas.getContext('2d'), x=(i%COLS)*CW, y=Math.floor(i/COLS)*CH; g.save();g.translate(x,y);g.beginPath();g.rect(0,0,CW,CH);g.clip();
  g.fillStyle=o.mystery?'#16191a':'#f7f8f5';g.fillRect(0,0,CW,CH); g.fillStyle=o.mystery?'#f3b61f':o.warn?'#e0301e':'#1d2f2b'; g.fillRect(0,0,CW,14);
  g.fillStyle=o.mystery?'#fff':'#15201d';g.textAlign='center';g.textBaseline='alphabetic'; fit(g,o.f,CW-(o.warn?74:28),62,700); g.fillText(o.f,CW/2-(o.warn?22:0),84);
  const words=o.name.split(' '); let a=o.name,b=''; if(o.name.length>15&&words.length>1){let k=Math.ceil(words.length/2);a=words.slice(0,k).join(' ');b=words.slice(k).join(' ');} fit(g,a.length>b.length?a:b,CW-22,32,500); g.fillText(a,CW/2,b?122:134); if(b)g.fillText(b,CW/2,155);
  if(o.warn){g.translate(CW-36,60);g.rotate(Math.PI/4);g.lineWidth=5;g.strokeStyle='#e0301e';g.fillStyle='#fff';g.fillRect(-17,-17,34,34);g.strokeRect(-17,-17,34,34);g.rotate(-Math.PI/4);g.fillStyle='#15201d';g.font='800 30px Anek';g.fillText('!',0,11);}
  g.restore(); if(atlasTex) atlasTex.needsUpdate=true; }

// ---------- bottles
const B={ // outline of each bottle and of what is inside it
  bottle:{glass:[[0,0],[.17,0],[.19,.02],[.19,.36],[.17,.43],[.075,.50],[.07,.58],[.09,.6]],inner:[[0,.02],[.168,.02],[.172,.33],[0,.33]],cap:()=>{const g=lathe([[0,.56],[.055,.56],[.06,.6],[.05,.63],[.085,.66],[.095,.70],[.07,.74],[0,.75]],20);return g;},r:.193,ly:.19,lh:.21},
  jar:{glass:[[0,0],[.19,0],[.21,.02],[.21,.4],[.19,.45],[.16,.47],[.16,.52]],inner:[[0,.02],[.188,.02],[.192,.27],[.10,.31],[0,.30]],cap:()=>lathe([[0,.50],[.175,.50],[.185,.52],[.185,.59],[.17,.61],[0,.62]],24),r:.213,ly:.2,lh:.22},
  dropper:{glass:[[0,0],[.13,0],[.145,.02],[.145,.26],[.12,.31],[.06,.34],[.055,.38]],inner:[[0,.02],[.126,.02],[.13,.22],[0,.22]],cap:()=>lathe([[0,.37],[.07,.37],[.075,.44],[.05,.45],[.042,.52],[.045,.58],[.03,.63],[0,.64]],16),r:.148,ly:.145,lh:.16},
};
for(const k in B){const b=B[k];b.g=lathe(b.glass,28);b.i=lathe(b.inner,24);b.c=b.cap();const a=k==='dropper'?1.15:.95;const p=new T.CylinderGeometry(b.r+.003,b.r+.003,b.lh,14,1,true,-a,a*2);p.translate(0,b.ly,0);b.l=p;}
export const kindOf=c=>c.shelf==='drops'?'dropper':c.liq?'bottle':'jar';
const capMat={bottle:()=>glassMat('#e8f4f2',.35,.7),jar:()=>std('#2b3033',.45),dropper:()=>std('#22272a',.7)};
const inMat=c=>new T.MeshPhysicalMaterial({color:c.liq||c.col,roughness:c.liq?.12:.85,metalness:!c.liq&&c.shelf==='metal'?.6:0,transparent:!!c.gas,opacity:c.gas?.55:1,emissive:c.liq||c.col,emissiveIntensity:.05});
let labelMat;
function labelled(cells){ // label material that reads one cell of the atlas for each copy
  const m=std('#ffffff',.75);m.map=atlasTex;m.onBeforeCompile=s=>{s.vertexShader='attribute vec2 aCell;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>\nvMapUv=uv*vec2(${(1/COLS).toFixed(5)},${(1/ROWSN).toFixed(5)})+aCell;`);};return m; }

export class Hand { // one bottle that can leave the shelf
  constructor(){this.g=new T.Group();this.g.visible=false;this.parts={};for(const k in B){const b=B[k],h=new T.Group();h.glass=mesh(b.g,glassMat('#dcebea',.10,.6),0,0,0,false);h.glass.renderOrder=7;h.inner=mesh(b.i,std('#fff'));h.cap=mesh(b.c,capMat[k]());h.label=mesh(b.l.clone(),std('#fff',.75,0,{map:atlasTex}));h.add(h.inner,h.glass,h.cap,h.label);h.visible=false;this.g.add(h);this.parts[k]=h;}}
  set(c,cell=CELL[c.id]){const k=kindOf(c),h=this.parts[k];for(const j in this.parts)this.parts[j].visible=j===k;h.inner.material=inMat(c);h.cap.visible=true;const [u,v]=cellUV(cell),src=B[k].l.attributes.uv,a=h.label.geometry.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,src.getX(i)/COLS+u,src.getY(i)/ROWSN+v);a.needsUpdate=true;this.h=k==='bottle'?.6:k==='jar'?.52:.4;this.kind=k;this.cur=h;return this;}
}

// ---------- tools on the bench, each with its working point at the origin
export function burner(){const g=new T.Group();g.add(mesh(lathe([[0,0],[.26,0],[.27,.03],[.2,.07],[.09,.1],[.075,.13],[0,.13]],28),MAT.dark));g.add(mesh(cyl(.055,.055,.42,20),MAT.brass,0,.33,0));const collar=mesh(cyl(.078,.078,.09,20),MAT.steel,0,.21,0);g.add(collar);g.add(mesh(cyl(.062,.058,.04,20),MAT.brass,0,.55,0));const hose=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.06,.09,0),new T.Vector3(.35,.07,.1),new T.Vector3(.7,.035,-.2),new T.Vector3(1.2,.035,-.9),new T.Vector3(1.5,.035,-1.6)]),30,.03,8);g.add(mesh(hose,MAT.rubber));
  const f=g.flame=flame('#2f6dff','#8ec2ff');f.position.y=.56;f.scale.set(.42,.6,1);g.add(f);return g;}
export function tripod(){const g=new T.Group(),H=1.02;const ring=mesh(new T.TorusGeometry(.42,.022,10,36),MAT.dark,0,H,0);ring.rotation.x=Math.PI/2;g.add(ring);for(let i=0;i<3;i++){const a=i*2.094+.52;const l=mesh(cyl(.017,.017,H+.02,8),MAT.dark,Math.cos(a)*.5,H/2,Math.sin(a)*.5);l.rotation.z=Math.cos(a)*.15;l.rotation.x=-Math.sin(a)*.15;g.add(l);}
  const c=canvas(128,128,(x,w)=>{x.clearRect(0,0,w,w);x.strokeStyle='#aab0b2';x.lineWidth=2;for(let i=0;i<=w;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,w);x.moveTo(0,i);x.lineTo(w,i);x.stroke();}x.fillStyle='#e8e6df';x.beginPath();x.arc(64,64,38,0,7);x.fill();});const m=mesh(new T.PlaneGeometry(1.15,1.15),std('#fff',.7,.2,{map:tex(c),transparent:true,side:T.DoubleSide}),0,H+.026,0);m.rotation.x=-Math.PI/2;g.add(m);g.top=H+.04;return g;}
function bowl(m){return mesh(lathe([[0,0],[.45,0],[.62,.06],[.74,.3],[.76,.46],[.79,.47],[.79,.49],[.74,.49],[.71,.3],[.59,.09],[0,.05]],40),m,0,0,0,false);}
export function iceBath(){const g=new T.Group();const b=bowl(glassMat('#cfe9f3',.08,.7));b.renderOrder=8;g.add(b);const im=new T.InstancedMesh(box(.17,.17,.17,.035,2),new T.MeshPhysicalMaterial({color:'#e9f7ff',roughness:.12,transparent:true,opacity:.62,envMapIntensity:2}),46);const o=new T.Object3D();for(let i=0;i<46;i++){const a=i*2.4,r=.52+.12*Math.sin(i*7.3);const y=.12+(i%4)*.115;o.position.set(Math.cos(a)*(r+y*.16),y,Math.sin(a)*(r+y*.16));o.rotation.set(i,i*2.1,i*.7);o.updateMatrix();im.setMatrixAt(i,o.matrix);}im.renderOrder=7;g.add(im);return g;}
export function hotBath(){const g=new T.Group();const b=bowl(std('#b9c1c5',.25,.95));b.castShadow=true;g.add(b);const w=mesh(new T.CircleGeometry(.72,40),new T.MeshPhysicalMaterial({color:'#9fc6cf',roughness:.05,transparent:true,opacity:.75,envMapIntensity:2}),0,.38,0,false);w.rotation.x=-Math.PI/2;w.renderOrder=2;g.add(w);return g;}
export function splint(){const g=new T.Group();const s=mesh(box(.05,1.5,.025,.008),MAT.wood,0,.75,0);g.add(s);const tip=mesh(box(.052,.1,.027,.008),MAT.black,0,.04,0);g.add(tip);const f=g.flame=flame('#ff9a2a','#ffd97a');f.position.y=0;f.scale.set(.24,.42,1);f.userData.uCore.value=.15;g.add(f);return g;}
export function loopTool(){const g=new T.Group();const r=mesh(new T.TorusGeometry(.05,.009,8,20),MAT.steel);g.add(r);g.add(mesh(cyl(.008,.008,.6,6),MAT.steel,0,.35,0));g.add(mesh(cyl(.035,.03,.7,12),glassMat('#e6f4f3',.2,.7),0,.98,0));const f=g.flame=flame('#fff','#fff');f.scale.set(.75,1.35,1);f.position.y=-.16;f.userData.uCore.value=0;g.add(f);return g;}
export function burette(){const g=new T.Group();g.add(mesh(box(.9,.06,.6,.02),MAT.dark,-.75,.03,-.25));g.add(mesh(cyl(.026,.026,4.3,12),MAT.steel,-1,2.15,-.35));const cl=mesh(cyl(.02,.02,1,10),MAT.clamp,-.5,3.4,-.17);cl.rotation.z=Math.PI/2;cl.rotation.y=-.34;g.add(cl);g.add(mesh(box(.14,.16,.14,.03),MAT.clamp,-.98,3.4,-.34));g.add(mesh(cyl(.085,.085,.12,16),MAT.clamp,0,3.4,0));
  const t=mesh(cyl(.062,.062,2,20),glassMat('#e3f1f0',.07,.7),0,3.1,0,false);t.renderOrder=7;g.add(t);const liq=g.liq=mesh(cyl(.048,.048,1.9,18),new T.MeshPhysicalMaterial({color:'#d7e9ee',roughness:.1,transparent:true,opacity:.55}),0,3.08,0,false);liq.geometry.translate(0,.95,0);liq.position.y=2.12;liq.renderOrder=6;g.add(liq);
  const c=canvas(32,512,(x,w,h)=>{x.strokeStyle='#17211f';for(let i=0;i<=50;i++){x.lineWidth=i%5?1.5:3;x.beginPath();x.moveTo(0,4+i*10);x.lineTo(i%5?12:24,4+i*10);x.stroke();}});const mk=mesh(new T.CylinderGeometry(.064,.064,1.85,16,1,true,-.7,1.4),std('#fff',.8,0,{map:tex(c),transparent:true,depthWrite:false}),0,3.12,0,false);mk.renderOrder=8;g.add(mk);
  g.add(mesh(lathe([[.062,.28],[.05,.18],[.028,.12],[.022,0],[.012,-.12],[0,-.12]].map(([a,b])=>[a,b]),14),glassMat('#e3f1f0',.2,.8),0,1.84,0,false));const tap=g.tap=mesh(cyl(.03,.03,.24,10),MAT.white,0,1.94,0);tap.rotation.z=Math.PI/2;g.add(tap);g.tip=new T.Vector3(0,1.7,0);return g;}
export function straw(){const g=new T.Group();const c=canvas(16,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#e0301e';for(let i=0;i<8;i++)x.fillRect(0,i*16,w,8);});const s=mesh(cyl(.035,.035,1.9,12),std('#fff',.6,0,{map:tex(c)}),0,.95,0);g.add(s);return g;}
export function stillHead(){const g=new T.Group();g.add(mesh(cyl(.17,.13,.2,18),MAT.cork,0,.02,0));g.tubeMat=glassMat('#e3f1f0',.14,.8);return g;}
export function battery(){const g=new T.Group();const b=mesh(box(.75,.85,.45,.04),std('#23282b',.5),-1.05,.43,-.3);g.add(b);g.add(mesh(box(.76,.22,.46,.03),MAT.yellow,-1.05,.72,-.3));for(const [x,m,cx] of [[-.17,MAT.red,-1.25],[.17,MAT.black,-.85]]){const rod=mesh(cyl(.035,.035,1.25,12),std('#3a3d40',.5,.3),x,.95,.02);g.add(rod);const w=new T.CatmullRomCurve3([new T.Vector3(cx,.86,-.3),new T.Vector3(cx+.05,1.7,-.2),new T.Vector3(x-.2,1.9,0),new T.Vector3(x,1.56,.02)]);g.add(mesh(new T.TubeGeometry(w,24,.022,8),m));g.add(mesh(cyl(.05,.05,.1,12),MAT.steel,cx,.88,-.3));}return g;}
export function funnel(){const g=new T.Group();const f=mesh(lathe([[.5,.55],[.05,0],[.045,-.45],[.03,-.45],[.035,.0],[.48,.55]],36),glassMat('#e3f1f0',.1,.8),0,0,0,false);f.renderOrder=7;f.material.side=T.DoubleSide;g.add(f);const p=mesh(new T.ConeGeometry(.44,.47,32,1,true),std('#fbfaf5',.95,0,{side:T.DoubleSide}),0,.28,0);p.rotation.x=Math.PI;g.add(p);const cake=g.cake=mesh(new T.ConeGeometry(.24,.24,24),std('#fff',.9),0,.17,0);cake.rotation.x=Math.PI;cake.visible=false;g.add(cake);return g;}
export function lidTool(){const g=new T.Group();const l=mesh(lathe([[0,.05],[.3,.02],[.62,.06],[.65,.08],[.62,.09],[.3,.05],[0,.08]],36),MAT.steel);g.add(l);g.add(mesh(new T.SphereGeometry(.07,16,12),MAT.black,0,.14,0));return g;}
export function bucket(){const g=new T.Group();g.add(mesh(lathe([[0,0],[.3,0],[.42,.62],[.45,.63],[.45,.66],[.4,.66],[.29,.03],[0,.03]],32),MAT.red));const s=mesh(new T.SphereGeometry(.39,24,10,0,6.3,0,1.2),std('#d9b77c',1),0,.32,0);s.scale.y=.72;g.add(s);const h=mesh(new T.TorusGeometry(.42,.015,8,24,Math.PI),MAT.steel,0,.64,0);g.add(h);return g;}
export function extinguisher(){const g=new T.Group();g.add(mesh(lathe([[0,0],[.2,0],[.22,.03],[.22,.8],[.17,.93],[.07,.99],[.06,1.05],[0,1.05]],28),MAT.red));g.add(mesh(cyl(.222,.222,.16,28),MAT.black,0,.55,0));g.add(mesh(box(.12,.1,.12,.02),MAT.black,0,1.08,0));const l=mesh(box(.3,.03,.06,.012),MAT.black,-.1,1.17,0);l.rotation.z=.2;g.add(l);const c=new T.CatmullRomCurve3([new T.Vector3(.05,1.08,0),new T.Vector3(.35,1.05,.05),new T.Vector3(.4,.7,.1),new T.Vector3(.36,.45,.12)]);g.add(mesh(new T.TubeGeometry(c,20,.025,8),MAT.black));const horn=mesh(cyl(.035,.1,.36,18),MAT.black,.36,.3,.12);g.add(horn);return g;}
const shaker=()=>{const g=new T.Group();const m=mesh(lathe([[0,0],[.4,0],[.42,.04],[.42,.9],[.46,.95],[.42,.95],[.4,.9],[.4,.05],[0,.05]],30),glassMat('#dff0ee',.16,.9),0,0,0,false);g.add(m);const l=mesh(cyl(.39,.39,.45,30),new T.MeshPhysicalMaterial({color:'#2d8fe0',roughness:.1,transparent:true,opacity:.8}),0,.28,0);g.add(l);g.rotation.z=.4;return g;};
const gasTube=()=>{const g=new T.Group();const c=new T.CatmullRomCurve3([new T.Vector3(-.6,.1,0),new T.Vector3(-.55,.9,0),new T.Vector3(0,1.1,0),new T.Vector3(.55,.9,0),new T.Vector3(.6,.1,0)]);g.add(mesh(new T.TubeGeometry(c,40,.06,10),MAT.rubber));g.add(mesh(cyl(.14,.11,.18,16),MAT.cork,-.6,.2,0));return g;};
const sink=()=>{const g=shaker();g.rotation.z=1.9;g.position.set(-.3,.7,0);const o=new T.Group();o.add(g);return o;};
const keepJar=()=>{const g=new T.Group();g.add(mesh(B.jar.g,glassMat('#dcebea',.14,.8),0,0,0,false),mesh(B.jar.i,std('#f3b61f',.8)),mesh(B.jar.c,std('#2b3033',.45)));g.scale.setScalar(2);return g;};
const stillIcon=()=>{const g=new T.Group();const f=mesh(lathe([[0,0],[.35,.0],[.45,.15],[.4,.4],[.12,.7],[.1,1],[0,1]],28),glassMat('#dff0ee',.16,.9),-.45,0,0,false);const l=mesh(lathe([[0,.02],[.33,.02],[.42,.15],[.4,.3],[0,.3]],28),std('#2d8fe0',.2),-.45,0,0);const t=mesh(cyl(.05,.05,1.1,12),glassMat('#dff0ee',.3,.9),.05,.78,0,false);t.rotation.z=1.05;g.add(f,l,t);g.add(mesh(new T.SphereGeometry(.07,12,10),std('#7cc4e8',.1),.55,.32,0));return g;};
export const TOOLMODEL={burner:()=>{const g=burner();g.flame.set(1);g.scale.setScalar(1.15);return g;},bath:hotBath,splint:()=>{const g=splint();g.flame.set(1);g.scale.set(2.2,1,2.2);g.rotation.z=2.5;g.flame.rotation.z=-2.5;g.flame.scale.set(.3,.8,1);const o=new T.Group();o.add(g);return o;},shake:shaker,loop:()=>{const g=loopTool();g.flame.set(1,'#1fe0a4','#7dffd6');g.rotation.z=-.5;g.scale.setScalar(.9);return g;},ice:iceBath,burette:()=>{const g=burette();g.scale.setScalar(.34);g.position.x=.25;const o=new T.Group();o.add(g);return o;},straw:()=>{const g=straw();g.rotation.z=.5;return g;},tube:gasTube,battery:()=>{const g=battery();g.position.x=.5;const o=new T.Group();o.add(g);return o;},filter:()=>{const g=funnel();g.position.y=.5;const o=new T.Group();o.add(g);return o;},still:stillIcon,keep:keepJar,empty:sink,lid:()=>{const g=lidTool();g.rotation.x=.75;const o=new T.Group();o.add(g);return o;},sand:bucket,co2:extinguisher,water:()=>{const g=shaker();return g;}};

// ---------- models shaped in Blender (tools/blender/parts.py). If one does not load, the game goes on without it.
export const model=name=>new Promise(res=>new T.GLTFLoader().load(new URL('../models/'+name+'.glb',import.meta.url).href,g=>{const o={};g.scene.traverse(m=>{if(m.isMesh)o[m.name]=m.geometry;});res(o);},undefined,e=>{console.info('no model',name,e?.message);res(null);}));

// ---------- the room
export class Lab {
  constructor(canvasEl) {
    const r=this.r=new T.WebGLRenderer({canvas:canvasEl,antialias:true,powerPreference:'high-performance'}); r.toneMapping=T.ACESFilmicToneMapping; r.toneMappingExposure=.98; r.shadowMap.enabled=true; r.shadowMap.type=T.PCFShadowMap; r.setClearColor('#0c1112');
    this.scene=new T.Scene(); this.cam=new T.PerspectiveCamera(34,1,.5,60); this.focus=new T.Vector3(0,1,0); this.focusTo=new T.Vector3(0,1,0); this.zoom=1; this.zoomTo=1; this.shake=0; this.lift=0; this.dpr=Math.min(2,devicePixelRatio||1);
    const pm=new T.PMREMGenerator(r); this.scene.environment=pm.fromScene(new T.RoomEnvironment(),.03).texture; this.scene.environmentIntensity=.05; pm.dispose();
    this.key=new T.SpotLight('#ffe2b8',90,24,.36,.75,1.7); this.key.position.set(-3.2,7.4,5.4); this.key.target.position.set(0,.2,.2); this.key.castShadow=true; this.key.shadow.mapSize.set(1024,1024); this.key.shadow.bias=-.0006; this.key.shadow.normalBias=.02; this.key.shadow.radius=5; this.key.shadow.camera.near=3; this.key.shadow.camera.far=16; this.scene.add(this.key,this.key.target);
    this.hemi=new T.HemisphereLight('#eef6f4','#5b625c',0); this.scene.add(this.hemi); this.flash=new T.PointLight('#fff2d8',0,16,1.6); this.flash.position.set(0,1.2,1); this.glow=new T.PointLight('#ffb45a',0,4.5,1.8); this.scene.add(this.flash,this.glow);
    this.on=0; this.room(); this.bottles(); this.tw=[]; this.v3=new T.Vector3();
  }
  room() { const s=this.scene;
    const tile=canvas(512,512,(g,w)=>{g.fillStyle='#5f7d74';g.fillRect(0,0,w,w);const n=4,z=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=((i*7+j*13)%5)*1.6;g.fillStyle=`rgb(${142+k},${172+k},${163+k})`;g.beginPath();g.roundRect(i*z+3,j*z+3,z-6,z-6,5);g.fill();const gr=g.createLinearGradient(0,j*z,0,j*z+z);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.12,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(20,50,45,.10)');g.fillStyle=gr;g.fillRect(i*z+3,j*z+3,z-6,z-6);}});
    const tt=tex(tile);tt.wrapS=tt.wrapT=T.RepeatWrapping;tt.repeat.set(9,2.6); const wall=mesh(new T.PlaneGeometry(26,7.6),std('#ffffff',.34,0,{map:tt,envMapIntensity:.5}),0,2.2,-3,false); s.add(wall);
    const paint=mesh(new T.PlaneGeometry(26,8),std('#3f6e64',.9),0,10,-3.001,false); s.add(paint);
    // bench: black stone on white cupboards
    const noise=canvas(256,256,(g,w)=>{const d=g.createImageData(w,w);for(let i=0;i<w*w;i++){const v=150+Math.random()*50+(Math.random()>.985?60:0);d.data.set([v,v,v,255],i*4);}g.putImageData(d,0,0);}); const nt=tex(noise,false);nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.repeat.set(9,3);
    const top=mesh(box(15,.18,3.9,.05,3),new T.MeshStandardMaterial({color:'#262d2f',roughness:.42,roughnessMap:nt,metalness:.05,envMapIntensity:.9}),0,-.09,.45); s.add(top);
    const cup=this.cup=[std('#dfe4e1',.6),std('#eef1ef',.45)]; cup.forEach(m=>m.userData.c=m.color.clone()); s.add(mesh(new T.BoxGeometry(14.7,5,3.6),cup[0],0,-2.68,.4)); for(let i=-4;i<4;i++){s.add(mesh(box(1.7,2.5,.06,.03),cup[1],i*1.8+.9,-1.6,2.22));s.add(mesh(box(.5,.05,.06,.02),MAT.steel,i*1.8+.9,-.55,2.28));}
    // shelves with a light strip under each
    this.strips=[]; for(let k=0;k<4;k++){const y=1.78+k*.92;s.add(mesh(box(10.6,.07,.62,.02),std('#f2f4f2',.5),0,y-.035,-2.62));const l=mesh(new T.BoxGeometry(10.2,.02,.04),new T.MeshBasicMaterial({color:'#000'}),0,y-.08,-2.36,false);l.receiveShadow=false;s.add(l);this.strips.push(l);} for(const x of [-5.3,5.3])s.add(mesh(box(.08,4,.62,.02),std('#f2f4f2',.5),x,3.4,-2.62));
    const tube=this.tube=mesh(cyl(.06,.06,5,12),new T.MeshBasicMaterial({color:'#101312'}),0,6.35,-2.6,false);tube.rotation.z=Math.PI/2;s.add(tube);s.add(mesh(box(5.3,.12,.3,.03),MAT.white,0,6.48,-2.72,false));
    this.board(s);
    model('skull').then(o=>{ if(!o) return; const g=new T.Group(); g.add(mesh(o.bone,std('#e9dfc6',.62)),mesh(o.goggles,std('#f3b61f',.35))); g.scale.setScalar(1.05); g.position.set(-2.12,0,-1.08); g.rotation.y=.5; g.scale.setScalar(.92); s.add(g); this.skull=g; });
  }
  board(s){ const c=canvas(768,512,()=>{}); this.bc=c; this.bt=tex(c); const g=new T.Group(); g.add(mesh(box(3.5,2.36,.08,.03),MAT.wood,0,0,0,false)); g.add(mesh(new T.PlaneGeometry(3.3,2.16),std('#fff',.95,0,{map:this.bt}),0,0,.045,false)); g.position.set(-7.25,3.1,-2.9); s.add(g); this.chalk('DO NOT MIX',['anything']); }
  chalk(title,lines){ const g=this.bc.getContext('2d'),w=768,h=512; g.fillStyle='#1f3b33';g.fillRect(0,0,w,h); g.globalAlpha=.05;g.fillStyle='#fff';for(let i=0;i<9;i++){g.save();g.translate(w*((i*.37)%1),h*((i*.61)%1));g.rotate(-.3);g.fillRect(-150,-18,300,36);g.restore();}g.globalAlpha=1; g.fillStyle='#f3f6ef';g.textAlign='left'; let z=74;do{g.font=`700 ${z}px Anek`;z-=3;}while(g.measureText(title).width>w-90);g.fillText(title,44,120);g.fillStyle='#f6d65a';let y=205;for(const l of lines){let k=50;do{g.font=`500 ${k}px Anek`;k-=2;}while(g.measureText(l).width>w-90&&k>20);g.fillText(l,44,y);y+=70;g.fillStyle='#d8e3da';} this.bt.needsUpdate=true; }
  bottles() {
    atlasCanvas=canvas(COLS*CW,ROWSN*CH,()=>{}); atlasTex=tex(atlasCanvas); CHEMICALS.forEach((c,i)=>drawLabel(i,c)); drawLabel(CHEMICALS.length,{f:'?',name:'Mystery bottle',mystery:1}); this.mysteryCell=CHEMICALS.length; this.ownCell=CHEMICALS.length+1;
    const row=[CHEMICALS.filter(c=>c.shelf==='liquid').slice(0,13),CHEMICALS.filter(c=>c.shelf==='powder'),[...CHEMICALS.filter(c=>c.shelf==='liquid').slice(13),...CHEMICALS.filter(c=>c.shelf==='drops')],[...CHEMICALS.filter(c=>c.shelf==='metal'),...CHEMICALS.filter(c=>c.shelf==='cupboard')]];
    this.slot={}; const by={bottle:[],jar:[],dropper:[]}; row.forEach((cs,k)=>cs.forEach((c,i)=>{const n=cs.length;const s={c,x:(i-(n-1)/2)*Math.min(.72,9.4/n),y:1.78+k*.92,z:-2.55,kind:kindOf(c)};s.i=by[s.kind].push(s)-1;this.slot[c.id]=s;}));
    this.inst={}; const m=new T.Matrix4(),col=new T.Color();
    for(const k in by){const l=by[k],b=B[k],n=l.length;const mk=(g,mat,sh)=>{const im=new T.InstancedMesh(g,mat,n);im.castShadow=sh;im.receiveShadow=true;im.frustumCulled=false;this.scene.add(im);return im;};
      const glass=mk(b.g,glassMat('#dcebea',.10,.6),false);glass.renderOrder=5;const inner=mk(b.i,new T.MeshPhysicalMaterial({roughness:k==='jar'?.8:.14,envMapIntensity:.9}),false);const cap=mk(b.c,capMat[k](),false);const lg=b.l.clone();const cells=new Float32Array(n*2);l.forEach((s,i)=>cells.set(cellUV(CELL[s.c.id]),i*2));lg.setAttribute('aCell',new T.InstancedBufferAttribute(cells,2));const label=mk(lg,labelled(),false);
      l.forEach((s,i)=>{m.makeTranslation(s.x,s.y,s.z);for(const im of [glass,inner,cap,label])im.setMatrixAt(i,m);inner.setColorAt(i,col.set(s.c.liq||s.c.col));}); this.inst[k]=[glass,inner,cap,label]; }
    this.hands=[0,1,2,3].map(()=>{const h=new Hand();this.scene.add(h.g);return h;});
  }
  take(id,out){const s=this.slot[id];if(!s)return null;const m=new T.Matrix4();out?m.makeScale(0,0,0):m.makeTranslation(s.x,s.y,s.z);for(const im of this.inst[s.kind]){im.setMatrixAt(s.i,m);im.instanceMatrix.needsUpdate=true;}return s;}
  resize(w,h,bottom=0) { this.w=w;this.h=h;this.bottom=bottom; this.r.setPixelRatio(this.dpr); this.r.setSize(w,h,false); this.cam.aspect=w/h; const t=Math.tan(17*Math.PI/180), port=w/h<.8; this.dist=Math.max(2.75/t,(port?2.32:3.4)/(t*this.cam.aspect)); this.port=port; this.cam.setViewOffset(w,h,0,Math.round(bottom*.5-(port?h*.062:0)),w,h); this.cam.updateProjectionMatrix(); this.px=h*this.dpr/(2*t); }
  tween(dur,fn,delay=0){return new Promise(res=>this.tw.push({t:-delay,dur,fn,res}));}
  project(v,out){out.copy(v).project(this.cam);out.x=(out.x+1)/2*this.w;out.y=(1-out.y)/2*this.h;return out;}
  unproject(x,y,z,out){out.set(x/this.w*2-1,1-y/this.h*2,.5).unproject(this.cam).sub(this.cam.position).normalize();const k=(z-this.cam.position.z)/out.z;return out.multiplyScalar(k).add(this.cam.position);}
  update(dt) {
    TIME.value+=dt; for(let i=0;i<this.tw.length;i++){const w=this.tw[i];w.t+=dt;if(w.t<0)continue;const k=Math.min(1,w.t/w.dur);w.fn(k<1?1-(1-k)**3:1,k);if(k>=1){this.tw.splice(i--,1);w.res();}}
    this.focus.lerp(this.focusTo,1-Math.exp(-dt*3.2)); this.zoom+=(this.zoomTo-this.zoom)*(1-Math.exp(-dt*2.6)); this.shake*=Math.exp(-dt*4.2);
    const d=this.dist*this.zoom,a=.235,s=this.shake,t=TIME.value; this.cam.position.set(this.focus.x*.75+Math.sin(t*.21)*.05+Math.sin(t*71)*s*.16,this.focus.y+Math.sin(a)*d+Math.sin(t*83+1)*s*.16,this.focus.z+Math.cos(a)*d); this.cam.lookAt(this.focus.x+Math.sin(t*61)*s*.10,this.focus.y+Math.cos(t*67)*s*.10,this.focus.z);
    const L=this.on; LIT.value=.26+.66*L; this.scene.environmentIntensity=.07+.36*L; this.hemi.intensity=.78*L; this.key.intensity=230-142*L; this.key.angle=.25+.26*L; this.key.target.position.set(.45*(1-L),.2,.85-.65*L); this.key.color.setRGB(1,.82+.14*L,.62+.32*L); this.flash.intensity*=Math.exp(-dt*7);
    for(const m of this.cup)m.color.copy(m.userData.c).multiplyScalar(.10+.90*L); const g=.05+L*1.5; this.tube.material.color.setRGB(g,g*1.02,g); for(const l of this.strips) l.material.color.setRGB(L*1.4,L*1.32,L*1.1);
  }
  render(){this.r.render(this.scene,this.cam);}
  // one picture of every bottle and tool, cut up by the tray
  thumbs(extra) { const N=[...CHEMICALS.map(c=>({k:c.id,o:new Hand().set(c).g})),...extra.map(k=>({k,o:TOOLMODEL[k]()}))], cols=9, z=112, rows=Math.ceil(N.length/cols), sc=new T.Scene(); sc.environment=this.scene.environment; sc.environmentIntensity=.9; sc.background=new T.Color('#b9cbc4'); const L=new T.DirectionalLight('#fff',2.2);L.position.set(-3,6,6);sc.add(L); const keep=LIT.value; LIT.value=1;
    const cam=new T.OrthographicCamera(0,cols,0,-rows,-20,20), b=new T.Box3(), c=new T.Vector3(), q=new T.Vector3(); N.forEach((n,i)=>{const w=new T.Group();n.o.visible=true;w.add(n.o);w.rotation.x=.16;b.setFromObject(w);b.getCenter(c);b.getSize(q);if(n.o.flame||n.k==='burner'){}; const s=.80/Math.max(q.x,q.y,.001);const p=new T.Group();w.position.sub(c);p.add(w);p.scale.setScalar(s);p.position.set(i%cols+.5,-Math.floor(i/cols)-.5,0);sc.add(p);});
    this.r.setPixelRatio(1); this.r.setSize(cols*z,rows*z,false); this.r.render(sc,cam); const out=canvas(cols*z,rows*z,g=>g.drawImage(this.r.domElement,0,0)); LIT.value=keep; const map={}; N.forEach((n,i)=>map[n.k]=[i%cols,Math.floor(i/cols)]); return {url:out.toDataURL('image/png'),cols,rows,map}; }
}

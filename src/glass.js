// Vessels: the glass, the liquid that stays level inside it, and the solids lying in it.
import * as T from '../vendor/three.js';
import {LIT,TIME,NOISE} from './fx.js';
import {SPECIES} from './content.js';

const V=(x,y)=>new T.Vector2(x,y);
// Glass that is only edges and reflections: the middle stays clear, the rim and the lights show.
export function glassMat(tint='#d8efec',base=.05,edge=.62) {
  const m=new T.MeshPhysicalMaterial({color:'#ffffff',roughness:.04,metalness:0,envMapIntensity:1.5,transparent:true,depthWrite:false});
  m.premultipliedAlpha=true; const u={uTint:{value:new T.Color(tint)},uBase:{value:base},uEdge:{value:edge},uLitG:LIT};
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,u); s.fragmentShader='uniform vec3 uTint;uniform float uBase,uEdge,uLitG;\n'+s.fragmentShader
    .replace('#include <opaque_fragment>',`vec3 gs=reflectedLight.directSpecular+reflectedLight.indirectSpecular;float gf=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.4);
      gs=gs/(1.+gs*1.7);float nv=abs(dot(normalize(normal),normalize(vViewPosition)));float rim=pow(1.-nv,4.);float dark=smoothstep(.62,.40,nv)*smoothstep(.12,.30,nv);float ea=clamp(rim*uEdge*1.1,0.,.62),da=dark*.30*uEdge;gs=min(gs*(.20+.80*rim),vec3(.55));float al=1.-(1.-ea)*(1.-da)*(1.-uBase*.45);gl_FragColor=vec4(uTint*.80*uLitG*ea+vec3(.20,.29,.28)*uLitG*da*(1.-ea)+uTint*uBase*.22*uLitG+gs*.55,al);`)
    .replace('#include <premultiplied_alpha_fragment>',''); };
  m.customProgramCacheKey=()=>'glass'; m.userData.u=u; return m;
}

// Inner shape of each vessel: radius at height, in bench units (1 = 10 cm).
export const SHAPES={
  beaker:{h:1.3,full:1.12,wall:.022,r:h=>h<.09?.40+.10*Math.sqrt(Math.max(0,1-(1-h/.09)**2)):.5,mouth:.5},
  flask:{h:1.62,full:.98,wall:.022,r:h=>h<.1?.52+.12*Math.sqrt(Math.max(0,1-(1-h/.1)**2)):h<1.14?.64-(h-.1)*.425:.198,mouth:.2},
  tube:{h:1.55,full:1.3,wall:.016,r:h=>h<.2?.2*Math.sqrt(Math.max(.0004,1-(1-h/.2)**2)):.2,mouth:.2},
};
for (const s of Object.values(SHAPES)) { const N=60, a=[0]; for(let i=1;i<=N;i++){const h=s.full*(i-.5)/N;a.push(a[i-1]+s.r(h)**2);} s.height=f=>{ const t=Math.max(0,Math.min(1.12,f))*a[N]; let i=1; while(i<N&&a[i]<t) i++; return s.full*(i-1+(t-a[i-1])/(a[i]-a[i-1]))/N; }; }

function glassGeo(kind) {
  const s=SHAPES[kind], p=[V(.001,-s.wall)], N=26; for(let i=0;i<=N;i++){const h=s.h*(i/N)**1.25; p.push(V(s.r(h)+s.wall,h-(h<.02?s.wall:0)));}
  const R=s.r(s.h)+s.wall; p.push(V(R+.035,s.h+.012),V(R+.045,s.h+.032),V(R+.02,s.h+.05),V(R-s.wall,s.h+.03));
  for(let i=N;i>=0;i--){const h=s.h*(i/N)**1.25; p.push(V(Math.max(.001,s.r(h)),h+.006));}
  const g=new T.LatheGeometry(p,kind==='tube'?28:48); g.rotateY(Math.PI); // the seam goes to the back
  if(kind==='beaker'){ const a=g.attributes.position; for(let i=0;i<a.count;i++){ const x=a.getX(i),y=a.getY(i),z=a.getZ(i),an=Math.atan2(z,x); const d=Math.abs(Math.atan2(Math.sin(an-Math.PI),Math.cos(an-Math.PI))); if(d<.42&&y>s.h-.22){ const k=(1-d/.42)**2*((y-s.h+.22)/.27)**2*.13; a.setX(i,x-k); } } g.computeVertexNormals(); }
  return g;
}
function innerGeo(kind){ const s=SHAPES[kind],p=[V(.001,.008)],N=40; for(let i=0;i<=N;i++){const h=.008+(s.h-.03)*(i/N)**1.2;p.push(V(Math.max(.002,s.r(h)-.004),h));} return new T.LatheGeometry(p,40); }
const GEO={}; const geo=(k,f)=>GEO[k]||(GEO[k]=f());

const HEAD=`varying vec3 vW;varying vec3 vN;varying vec3 vL;uniform vec3 uP,uN,uA,uB;uniform float uR,uMix,uSwirl,uTime,uWave,uCloudy,uSettle,uH,uShow,uRad;uniform vec3 uCloud;${NOISE}
  vec3 toQ(vec3 d,out float t){t=dot(uP-cameraPosition,uN)/dot(d,uN);return cameraPosition+d*t;}
  vec3 absorb(vec3 l){float n=fbm(l.xz*2.6+vec2(l.y*1.8,uTime*.35))*.65+fbm(vec2(atan(l.z,l.x)*1.4,l.y*2.4-uTime*.5))*.5;float m=clamp(uMix*(1.+uSwirl)-uSwirl*(n*.7+(1.-l.y/max(uH,.05))*.45),0.,1.);return mix(uA,uB,m);}
  float wave(vec3 w){return uWave*(sin(w.x*9.+uTime*6.)+sin(w.z*11.-uTime*7.3))*.5;}
  float cloudAt(vec3 l){float n=fbm(l.xy*3.1+vec2(l.z*2.,-uTime*.12));float low=smoothstep(uH*1.02,uH*.0,l.y);float d=mix(.72+.5*n,low*low*2.4,uSettle);return clamp(uCloudy*d,0.,1.)*mix(1.,.0,uSettle*smoothstep(.35,.6,l.y/max(uH,.05)));}`;
const VERT=`varying vec3 vW;varying vec3 vN;varying vec3 vL;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;

export class Vessel {
  constructor(kind,state) {
    this.kind=kind; this.s=state; this.shape=SHAPES[kind]; const g=this.g=new T.Group();
    this.body=new T.Group(); g.add(this.body); // body tilts and shakes; g stands on the bench
    this.glass=new T.Mesh(geo('g'+kind,()=>glassGeo(kind)),glassMat()); this.glass.material.side=T.DoubleSide; this.glass.renderOrder=6; this.body.add(this.glass);
    const u=this.u={uP:{value:new T.Vector3()},uN:{value:new T.Vector3(0,1,0)},uA:{value:new T.Vector3()},uB:{value:new T.Vector3()},uMix:{value:1},uSwirl:{value:0},uR:{value:.5},uRad:{value:.5},uTime:TIME,uWave:{value:0},uCloudy:{value:0},uCloud:{value:new T.Color('#fff')},uSettle:{value:0},uH:{value:.1},uShow:{value:0},uLit:LIT,uGlow:{value:0}};
    const ig=geo('i'+kind,()=>innerGeo(kind));
    // pass 1 takes light out of what is behind, as real coloured liquid does
    this.la=new T.Mesh(ig,new T.ShaderMaterial({uniforms:u,vertexShader:VERT,side:T.BackSide,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:200,blendDst:202,
      fragmentShader:HEAD+`void main(){if(dot(vW-uP,uN)-wave(vW)>0.)discard;vec3 d=normalize(vW-cameraPosition);float t;vec3 q=toQ(d,t);float far=distance(cameraPosition,vW);bool top=t<far&&length(q-uP)<uR*1.02;
        float th=top?distance(q,vW):2.*uRad*abs(dot(normalize(vN),d))+.05;vec3 a=absorb(vL)+vec3(.26,.07,.05);vec3 tr=exp(-a*th*1.25);float c=cloudAt(vL);gl_FragColor=vec4(mix(vec3(1.),tr*(1.-c),uShow),1.);}`}));
    this.la.renderOrder=3;
    // pass 2 adds the light the liquid gives back: body colour, cloud, surface, rim
    this.lb=new T.Mesh(ig,new T.ShaderMaterial({uniforms:u,vertexShader:VERT,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
      fragmentShader:'uniform float uLit,uGlow;'+HEAD+`void main(){float s=dot(vW-uP,uN)-wave(vW);if(s>0.||uShow<.01)discard;vec3 d=normalize(vW-cameraPosition);vec3 n=normalize(vN);
        vec3 a=absorb(vL);vec3 hue=exp(-a*1.05);hue/=max(max(hue.r,hue.g),max(hue.b,.10));hue=pow(hue,vec3(1.25));float depth=max(max(exp(-a.r*.5),exp(-a.g*.5)),exp(-a.b*.5));hue*=mix(.10,1.,depth);float dens=1.-dot(exp(-a*1.3),vec3(.333));vec3 col=hue*dens*.74*uLit;float al=dens*.62;float c=cloudAt(vL);
        if(!gl_FrontFacing){float t;vec3 q=toQ(d,t);float far=distance(cameraPosition,vW);float r=length(q-uP)/uR;if(t>=far||r>1.02)discard;
          vec3 l=q-uP;vec3 wn=normalize(uN+vec3(cos(q.x*9.+uTime*6.),0.,cos(q.z*11.-uTime*7.3))*(uWave*7.+.012));float fr=pow(1.-max(0.,dot(-d,wn)),3.);
          float sp=pow(max(0.,dot(reflect(d,wn),normalize(vec3(-.35,.8,-.5)))),50.);float ring=smoothstep(.90,1.,r);
          col=hue*(.05+dens*.85)*uLit+vec3(.8,.92,.95)*(fr*.30+ring*.22+.015)*uLit+sp*.6*uLit;al=clamp(.06+dens*.72+fr*.22+ring*.2,0.,1.);
          float cs=uCloudy*(1.-uSettle);col=mix(col,uCloud*uLit*(.86+.14*fr),cs*.95);al=mix(al,1.,cs*.95);}
        else{float f=pow(1.-abs(dot(n,-d)),2.);float line=smoothstep(.030,.0,-s);col+=hue*f*.22*uLit+hue*line*.55*uLit;al+=f*.08+line*.25;
          col*=mix(.62,1.12,clamp(vL.y/max(uH,.05),0.,1.));float shade=.62+.38*max(0.,dot(n,normalize(vec3(-.45,.55,.7))));col=mix(col,uCloud*shade*uLit,c);al=mix(al,1.,c*.97);}
        col+=vec3(1.,.32,.05)*uGlow;gl_FragColor=vec4(col*uShow,al*uShow);}`}));
    this.lb.renderOrder=4; this.body.add(this.la,this.lb); this.la.visible=this.lb.visible=false;
    // colour thrown on the bench by lit liquid, and a soft contact shade
    this.shade=new T.Mesh(geo('sh',()=>{const p=new T.PlaneGeometry(1,1);p.rotateX(-Math.PI/2);return p;}),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uC:{value:new T.Color(0,0,0)},uLit:LIT,uD:{value:.72}},
      vertexShader:`varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 vU;uniform vec3 uC;uniform float uLit,uD;void main(){float r=length(vU);float s=smoothstep(1.,.35,r)*uD;vec2 c=vU-vec2(.30,.22);float k=smoothstep(.62,.0,length(c*vec2(1.,1.5)));gl_FragColor=vec4(uC*k*uLit*.55,s*.8);}`}));
    this.shade.renderOrder=1; this.shade.position.y=.006; const w=(this.shape.r(.1)+.05)*3.1; this.shade.scale.set(w,1,w); g.add(this.shade);
    this.solids=new Solids(this); this.body.add(this.solids.g);
    this.level=0; this.sl=new T.Vector2(); this.sv=new T.Vector2(); this.px=new T.Vector3(); this.pv=new T.Vector3(); this.tilt=0; this.first=true; this.wave=0; this.lift=0;
    this.tmp=new T.Vector3(); this.tgt=new T.Vector3(); this.col=new T.Color();
  }
  pour() { const m=this.u.uMix.value; this.u.uA.value.lerp(this.u.uB.value,m); this.u.uMix.value=0; this.u.uSwirl.value=.9; this.wave=Math.max(this.wave,.016); }
  mouth(out=new T.Vector3()) { return this.body.localToWorld(out.set(0,this.shape.h,0)); }
  surface(out=new T.Vector3()) { return this.body.localToWorld(out.set(0,this.level,0)); }
  get radius() { return this.shape.r(Math.max(.02,this.level)); }
  update(dt,lk) {
    const u=this.u, f=lk.vol/this.s.cap; const h=lk.vol>.02?this.shape.height(Math.max(.03,f)):0;
    this.level+=(h-this.level)*Math.min(1,dt*6); const show=this.level>.012; this.la.visible=this.lb.visible=show;
    // slosh: a damped spring pushed by how the glass moves
    this.g.updateWorldMatrix(true,true); this.body.localToWorld(this.tmp.set(0,.5,0)); if(this.first){this.px.copy(this.tmp);this.first=false;}
    const vx=(this.tmp.x-this.px.x)/Math.max(dt,.004), vz=(this.tmp.z-this.px.z)/Math.max(dt,.004); const ax=vx-this.pv.x, az=vz-this.pv.z; this.pv.set(vx,0,vz); this.px.copy(this.tmp);
    this.sv.x+=(-this.sl.x*150-this.sv.x*3.2)*dt-ax*.42; this.sv.y+=(-this.sl.y*150-this.sv.y*3.2)*dt-az*.42; this.sl.x=Math.max(-.42,Math.min(.42,this.sl.x+this.sv.x*dt)); this.sl.y=Math.max(-.42,Math.min(.42,this.sl.y+this.sv.y*dt));
    if (Math.abs(this.sl.x)>=.42) this.sv.x*=.5; this.wave=Math.max(this.wave*Math.exp(-dt*1.4),lk.boil*.02,lk.fizz*.012); if(!Number.isFinite(this.wave)) this.wave=0;
    if (show) {
      u.uN.value.set(this.sl.x,1,this.sl.y).normalize(); this.surface(u.uP.value); u.uR.value=this.radius; u.uRad.value=this.shape.r(this.level*.5); u.uH.value=this.level; u.uShow.value=Math.min(1,this.level*12);
      u.uMix.value=Math.min(1,u.uMix.value+dt/1.5); u.uSwirl.value*=Math.exp(-dt*(u.uMix.value>=1?6:.5)); u.uWave.value=this.wave;
      const b=u.uB.value; b.lerp(this.tgt.fromArray(lk.abs),Math.min(1,dt*5)); if(u.uMix.value>=1) u.uA.value.copy(b);
      u.uCloudy.value+=(lk.cloudy-u.uCloudy.value)*Math.min(1,dt*4); if(lk.cloudy>.01) u.uCloud.value.lerp(this.col.setRGB(...lk.cloud),Math.min(1,dt*(u.uCloudy.value<.1?30:5)));
      const set=Math.max(0,Math.min(1,(this.s.cloudAge-3)/16))*(lk.boil>.1||lk.fizz>.2||this.s.stir>0?0:1); u.uSettle.value+=(set-u.uSettle.value)*Math.min(1,dt*1.5);
      const tr=[0,1,2].map(i=>Math.exp(-lk.abs[i]*.8)*(1-lk.cloudy)), mx=Math.max(...tr,.001), dens=1-(tr[0]+tr[1]+tr[2])/3; this.shade.material.uniforms.uC.value.setRGB(tr[0]/mx*dens*.9+.05,tr[1]/mx*dens*.9+.06,tr[2]/mx*dens*.9+.06);
    } else this.shade.material.uniforms.uC.value.setRGB(0,0,0);
    this.shade.material.uniforms.uD.value=.72*Math.max(.15,1-this.lift*.8);
    this.glass.material.userData.u.uEdge.value=.50+(this.on?.12:0);
    this.solids.update(dt,lk);
  }
}

// --- solids lying in a vessel: a few shapes, many copies
const FORM={
  lump:()=>{const g=new T.IcosahedronGeometry(.15,2),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=1+.14*Math.sin(x*23+1)*Math.cos(z*19)+.08*Math.sin(y*31);a.setXYZ(i,x*k*1.15,y*k*.78,z*k);}g.computeVertexNormals();return g;},
  chunk:()=>{const g=new T.IcosahedronGeometry(.085,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const k=1+.28*Math.sin(a.getX(i)*71+a.getZ(i)*53)*Math.cos(a.getY(i)*47);a.setXYZ(i,a.getX(i)*k,a.getY(i)*k*.8,a.getZ(i)*k);}g.computeVertexNormals();return g;},
  grain:()=>new T.IcosahedronGeometry(.032,0),
  ribbon:()=>{const c=new T.CatmullRomCurve3([-.2,-.1,0,.1,.2].map((x,i)=>new T.Vector3(x,.03*Math.sin(i*2.1),.05*Math.cos(i*1.7))));const p=[],ix=[];for(let i=0;i<=16;i++){const q=c.getPoint(i/16);p.push(q.x,q.y+.028,q.z,q.x,q.y-.028,q.z);if(i<16){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g;},
  octa:()=>new T.OctahedronGeometry(.1,0),
  crystal:()=>{const g=new T.BoxGeometry(.13,.17,.09);g.applyMatrix4(new T.Matrix4().set(1,.28,.12,0,0,1,.18,0,.1,0,1,0,0,0,0,1));g.computeVertexNormals();return g;},
  flake:()=>new T.CylinderGeometry(.045,.045,.004,6),
  needle:()=>{const g=new T.ConeGeometry(.012,.2,5);g.translate(0,.1,0);return g;},
  pool:()=>new T.CylinderGeometry(.06,.07,.035,12), block:()=>new T.CylinderGeometry(.09,.1,.09,10),
};
const COUNT={lump:1,chunk:13,grain:120,ribbon:6,octa:15,crystal:24,flake:90,needle:70,pool:22,block:26}; // for one unit
const MAXC={lump:4,chunk:34,grain:170,ribbon:14,octa:60,crystal:44,flake:110,needle:90,pool:30,block:40};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export const solidMat=S=>new T.MeshPhysicalMaterial({color:S.col,roughness:S.metal?.38:S.form==='octa'||S.form==='crystal'?.08:S.form==='pool'?.15:.8,metalness:S.metal?.85:S.form==='flake'?.55:0,envMapIntensity:S.form==='octa'||S.form==='crystal'?1.8:1,clearcoat:S.form==='crystal'||S.form==='octa'?1:0,flatShading:['octa','crystal','grain'].includes(S.form),side:S.form==='ribbon'?T.DoubleSide:T.FrontSide,transparent:S.form==='octa',opacity:S.form==='octa'?.78:1,...(S.form==='octa'?{specularIntensity:1.4}:{})});
export const formGeo=f=>geo('f'+f,FORM[f]);
class Solids {
  constructor(v){this.v=v;this.g=new T.Group();this.m={};this.mx=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler();this.p=new T.Vector3();this.sc=new T.Vector3();this.hot=new T.Color('#ff5a14');}
  get(sp){ if(this.m[sp]) return this.m[sp]; const S=SPECIES[sp],n=MAXC[S.form]; const im=new T.InstancedMesh(formGeo(S.form),solidMat(S),n); im.count=0; im.castShadow=true; im.frustumCulled=false; im.renderOrder=2;
    const o={im,S,y:new Float32Array(n),vy:new Float32Array(n),on:0,sz:new Float32Array(n),id:Object.keys(this.m).length}; this.g.add(im); return this.m[sp]=o; }
  update(dt,lk){
    const v=this.v, sh=v.shape; for(const k in this.m) this.m[k].want=0; let base=0;
    for(const [sp,x] of lk.solids){ const S=SPECIES[sp]; if(this.skip===sp) continue; const o=this.get(sp); o.want=Math.min(MAXC[S.form],Math.max(1,Math.round(COUNT[S.form]*Math.min(1.6,x)))); o.x=x; }
    for(const k in this.m){ const o=this.m[k],S=o.S,im=o.im; if(!o.want&&!o.on){im.count=0;continue;}
      while(o.on<o.want){ const i=o.on++; const grown=S.form==='octa'||S.form==='crystal'||S.form==='needle'; o.y[i]=grown||lk.instant?0:sh.h*.9+rnd(i)*.25; if(S.form==='flake') o.y[i]=v.level*(.3+.7*rnd(i+3)); o.vy[i]=0; o.sz[i]=grown?.02:1; } if(o.on>o.want) o.on=Math.max(o.want,o.on-Math.ceil(dt*60));
      const few=S.form==='octa'?(lk.fast>.5?.45:1.75):S.form==='crystal'?1:1; const shrink=S.form==='lump'?Math.max(.35,Math.cbrt(Math.min(1,o.x))):1;
      for(let i=0;i<o.on;i++){ const a=rnd(i+o.id*50)*6.283, layer=Math.floor(i/(S.form==='grain'?34:S.form==='octa'||S.form==='crystal'?9:S.form==='flake'?40:S.form==='lump'?2:8)); const rest=.03+base+layer*(S.form==='grain'?.03:S.form==='chunk'?.10:S.form==='lump'?.17:S.form==='flake'?.012:S.form==='needle'?.05:.085); const R=Math.max(.02,(sh.r(rest+.03)-({lump:.17,chunk:.09,ribbon:.16,octa:.11,crystal:.11,pool:.07,block:.1}[S.form]||.04))); const rr=Math.sqrt(rnd(i*3+7+o.id))*R;
        if(o.y[i]>rest){ const wet=o.y[i]<v.level; o.vy[i]=wet?(S.form==='flake'?-.16-.1*rnd(i):-.9):o.vy[i]-9*dt; if(S.form==='flake'&&(lk.boil>.1||v.wave>.02)) o.vy[i]=.1*(rnd(i+9)-.4); o.y[i]=Math.max(rest,o.y[i]+o.vy[i]*dt); } else o.y[i]+=(rest-o.y[i])*Math.min(1,dt*6);
        o.sz[i]+=(1-o.sz[i])*Math.min(1,dt*(S.form==='needle'?.9:.45)); const s=o.sz[i]*few*shrink*(.7+.6*rnd(i+21)); const falling=o.y[i]>rest+.01;
        this.e.set(rnd(i+1)*6+(falling?TIME.value*3*(rnd(i)-.3):0),rnd(i+2)*6,S.form==='needle'?(rnd(i+4)-.5)*2.2:S.form==='flake'?(falling?TIME.value*2.5+i:rnd(i)*.5):rnd(i+3)*(S.form==='ribbon'||S.form==='pool'||S.form==='block'?.3:6)); if(S.form==='needle'||S.form==='pool'||S.form==='block'||S.form==='ribbon') this.e.x=(rnd(i+1)-.5)*(S.form==='needle'?2:.3);
        const spread=S.form==='pool'||S.form==='block'?1.6:1; this.p.set(Math.cos(a)*rr,o.y[i]+(S.form==='lump'?.08:0),Math.sin(a)*rr); im.setMatrixAt(i,this.mx.compose(this.p,this.q.setFromEuler(this.e),this.sc.set(s*spread,s,s*spread))); }
      im.count=o.on; im.instanceMatrix.needsUpdate=true; const T1=lk.T; const gl=Math.max(0,Math.min(1,(T1-480)/420))+(lk.glow||0)*.8; if(S.form==='octa')im.material.emissive.setRGB(.10,.17,.20);else im.material.emissive.copy(this.hot).multiplyScalar(gl*1.6); base+=S.form==='grain'?Math.ceil(o.on/34)*.02:0; }
  }
}

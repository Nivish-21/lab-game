// Smoke, sparks, bubbles, drops and flames. One draw call for every particle; no garbage per frame.
import * as T from '../vendor/three.js';

export const LIT = {value:.1}; // how bright the room is; every shader reads this one object
export const TIME = {value:0};
export const PUFF=0, WHITE=.25, SPARK=1, BUBBLE=2, TONGUE=3, DROP=4;

const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s/.875;}`;
export {NOISE};

export class Particles {
  constructor(max=1500) {
    this.max=max; this.n=0;
    const f=k=>new Float32Array(max*k);
    this.p=f(3); this.v=f(3); this.c=f(3); this.d=f(4); // d: size, alpha, kind, spin
    this.x=f(1); // additive share
    this.life=f(1); this.age=f(1); this.s0=f(1); this.grow=f(1); this.a0=f(1); this.grav=f(1); this.drag=f(1); this.top=f(1); this.wob=f(1); this.floor=f(1);
    const g=new T.BufferGeometry(), at=(n,a,k)=>{const b=new T.BufferAttribute(a,k);b.setUsage(T.DynamicDrawUsage);g.setAttribute(n,b);return b;};
    this.at=[at('position',this.p,3),at('aC',this.c,3),at('aD',this.d,4),at('aX',this.x,1)];
    g.boundingSphere=new T.Sphere(new T.Vector3(),1e4);
    this.mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
      uniforms:{uScale:{value:800},uLit:LIT},
      vertexShader:`attribute vec3 aC;attribute vec4 aD;attribute float aX;uniform float uScale;varying vec3 vC;varying vec4 vD;varying float vX;
        void main(){vC=aC;vD=aD;vX=aX;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(700.,aD.x*uScale/-m.z);}`,
      fragmentShader:`uniform float uLit;varying vec3 vC;varying vec4 vD;varying float vX;${NOISE}
        void main(){vec2 q=gl_PointCoord*2.-1.;float s=sin(vD.w),c=cos(vD.w);vec2 p=mat2(c,-s,s,c)*q;float r=length(p),a=vD.y;vec3 col=vC;float k=vD.z;
          if(k<.5){float n=fbm(p*1.7+vD.w*3.);float d=smoothstep(1.,.15,r+(n-.5)*.95);a*=d*d;col*=mix(k>.1?.84:.62,k>.1?1.04:1.12,clamp(.5-q.y*.45+(n-.5)*.5,0.,1.));}
          else if(k<1.5){float d=max(0.,1.-r);a*=d*d*d*1.6;}
          else if(k<2.5){float ring=smoothstep(1.,.9,r)*(.10+.75*smoothstep(.62,.95,r));float hi=smoothstep(.28,.0,length(q-vec2(-.35,-.4)));a*=ring+hi;}
          else if(k<3.5){vec2 t=q;t.y=t.y*.9;float w=mix(.62,.05,smoothstep(.55,-1.,t.y));float d=smoothstep(w,w*.2,abs(t.x+(vn(vec2(q.y*3.,vD.w*9.))-.5)*.35))*smoothstep(1.,.5,t.y)*smoothstep(-1.,-.4,t.y);a*=d;}
          else{a*=smoothstep(1.,.8,r);col+=smoothstep(.35,.0,length(q-vec2(-.3,-.35)))*.7;}
          if(a<.004)discard;vec3 o=col*mix(k>.1&&k<.5?1.:uLit,1.,vX)*a;gl_FragColor=vec4(o,a*(1.-vX));}`}); // white smoke does not dim with the room: it must stay white beside a flame
    this.mesh=new T.Points(g,this.mat); this.mesh.frustumCulled=false; this.mesh.renderOrder=20;
  }
  emit(kind,x,y,z,vx,vy,vz,life,size,grow,r,g,b,a,add=0,grav=0,drag=.8,top=1e3,floor=-1e3) {
    let i=this.n; if (i>=this.max) i=(Math.random()*this.max)|0; else this.n++;
    const j=i*3,k=i*4; this.p[j]=x;this.p[j+1]=y;this.p[j+2]=z;this.v[j]=vx;this.v[j+1]=vy;this.v[j+2]=vz;this.c[j]=r;this.c[j+1]=g;this.c[j+2]=b;
    this.d[k]=size;this.d[k+1]=0;this.d[k+2]=kind;this.d[k+3]=kind===TONGUE?Math.random()*.4-.2:kind>1?0:Math.random()*6.28;
    this.x[i]=add;this.life[i]=life;this.age[i]=0;this.s0[i]=size;this.grow[i]=grow;this.a0[i]=a;this.grav[i]=grav;this.drag[i]=drag;this.top[i]=top;this.floor[i]=floor;this.wob[i]=Math.random()*6.28;
  }
  copy(a,b) { const {p,v,c,d}=this; for(let k=0;k<3;k++){p[a*3+k]=p[b*3+k];v[a*3+k]=v[b*3+k];c[a*3+k]=c[b*3+k];} for(let k=0;k<4;k++)d[a*4+k]=d[b*4+k];
    for (const q of [this.x,this.life,this.age,this.s0,this.grow,this.a0,this.grav,this.drag,this.top,this.floor,this.wob]) q[a]=q[b]; }
  update(dt) {
    const {p,v,d}=this;
    for (let i=0;i<this.n;i++) {
      const age=(this.age[i]+=dt), L=this.life[i], j=i*3, k=i*4, kind=d[k+2];
      if (age>=L || p[j+1]>this.top[i]) { if(--this.n>i){this.copy(i,this.n);i--;} continue; }
      const dr=Math.exp(-this.drag[i]*dt); v[j]*=dr;v[j+2]*=dr;v[j+1]=v[j+1]*dr+this.grav[i]*dt;
      if (kind<.5||kind===BUBBLE) { const w=this.wob[i]+age*(kind===BUBBLE?9:1.6), m=kind===BUBBLE?.10:.22; p[j]+=Math.sin(w)*m*dt; p[j+2]+=Math.cos(w*.8)*m*dt; }
      p[j]+=v[j]*dt;p[j+1]+=v[j+1]*dt;p[j+2]+=v[j+2]*dt;
      if (p[j+1]<this.floor[i]) { p[j+1]=this.floor[i]; if (kind===SPARK) { v[j+1]*=-.35; v[j]*=.6; v[j+2]*=.6; } else { v[j]=v[j+1]=v[j+2]=0; this.life[i]=Math.min(L,age+.25); } }
      const t=age/L; d[k]=this.s0[i]+this.grow[i]*age; d[k+1]=this.a0[i]*Math.min(1,t*8)*(kind<.5?(1-t)*(1-t*.3):Math.min(1,(1-t)*3)); if(kind<.5) d[k+3]+=dt*.25;
    }
    this.mesh.geometry.setDrawRange(0,this.n); for (const a of this.at) a.needsUpdate=true;
  }
}

// A flame drawn on a card: colour, height and fierceness can all change while it burns.
const flameGeo=new T.PlaneGeometry(1,1,1,1); flameGeo.translate(0,.5,0);
export function flame(col='#3a7bff',tip='#8fc3ff') {
  const u={uC:{value:new T.Color(col)},uT:{value:new T.Color(tip)},uTime:TIME,uPow:{value:0},uSeed:{value:Math.random()*9},uCore:{value:.5}};
  const m=new T.Mesh(flameGeo,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
    vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vU;uniform vec3 uC,uT;uniform float uTime,uPow,uSeed,uCore;${NOISE}
      void main(){float y=vU.y,x=(vU.x-.5)*2.;float n=fbm(vec2(x*1.6+uSeed,y*2.2-uTime*(1.6+uPow*2.4)))-.5;x+=n*y*1.15;
        float w=.52*pow(max(0.,1.-y),.62)*(1.-exp(-y*14.))+.04*(1.-y);float e=abs(x)/max(w,.001);
        float body=smoothstep(1.,.25,e)*smoothstep(1.,.72,y+n*.5);
        float yc=y/.42;float wc=.24*max(0.,1.-yc)*(1.-exp(-yc*8.));float core=smoothstep(1.,.5,abs(x)/max(wc,.001))*step(yc,1.);float edge=smoothstep(.45,.95,e)*body;
        float inner=smoothstep(.62,.0,e)*smoothstep(.75,.05,y+n*.3);float glow=exp(-abs(x)*2.6)*smoothstep(1.,.2,y)*smoothstep(0.,.12,y)*.25;vec3 c=mix(uC,uT,smoothstep(.1,.9,y))*(body*.80+edge*.50+glow)+mix(uT,vec3(1.),.6)*inner*.55+vec3(.75,.93,1.)*core*uCore;float a=clamp(uPow*1.4,0.,1.);gl_FragColor=vec4(c*a,body*.18*a);}`}));
  m.renderOrder=18; m.userData=u; m.visible=false; m.frustumCulled=false;
  m.set=(p,c,t)=>{u.uPow.value=p;m.visible=p>.01;if(c){u.uC.value.set(c);u.uT.value.set(t||c);}return m;};
  return m;
}

// Foam and the sugar snake: soft balls that push out of the mouth, slump and stay a while.
export class Blobs {
  constructor(max=340) {
    this.max=max; this.n=0; this.o=[]; for(let i=0;i<max;i++) this.o.push({p:new T.Vector3(),v:new T.Vector3(),s:0,ts:0,age:0,rest:false,stack:0});
    this.mesh=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),new T.MeshStandardMaterial({roughness:.75,color:'#ffffff'}),max); this.mesh.castShadow=true; this.mesh.count=0; this.mesh.frustumCulled=false;
    this.m=new T.Matrix4(); this.c=new T.Color(); this.q=new T.Quaternion(); this.sv=new T.Vector3(); this.life=9;
  }
  spawn(x,y,z,vx,vy,vz,size,col) { if(this.n>=this.max) return; const b=this.o[this.n]; b.p.set(x,y,z);b.v.set(vx,vy,vz);b.ts=size;b.s=size*.3;b.age=0;b.rest=false; this.mesh.setColorAt(this.n,this.c.set(col)); if(this.mesh.instanceColor)this.mesh.instanceColor.needsUpdate=true; this.n++; }
  clear() { this.n=0; this.mesh.count=0; }
  update(dt,mouths) {
    for (let i=0;i<this.n;i++) { const b=this.o[i]; b.age+=dt; b.s+=(b.ts-b.s)*Math.min(1,dt*5);
      if (!b.rest) { b.v.y-=4.6*dt; b.v.multiplyScalar(Math.exp(-2.1*dt)); b.p.addScaledVector(b.v,dt);
        for (const m of mouths) { const dx=b.p.x-m.x,dz=b.p.z-m.z,r=Math.hypot(dx,dz); if (r<m.r+b.s*.4&&b.p.y<m.y+b.s*.4&&b.p.y>m.b) { if (r>m.r*.55||b.v.y<0) { const k=(m.r+b.s*.42-r)*6*dt; b.p.x+=dx/(r+.01)*k*2; b.p.z+=dz/(r+.01)*k*2; if(r<m.r) { b.p.y=Math.max(b.p.y,m.y+b.s*.25); b.v.y=Math.max(b.v.y,0); } } } }
        if (b.p.y<b.s*.55) { b.p.y=b.s*.55; b.v.x*=.8;b.v.z*=.8;b.v.y=0; if(b.age>1.6) b.rest=true; } }
      if (b.age>this.life) b.ts=Math.max(0,b.ts-dt*.05);
      if (b.age>this.life+1 && b.s<.02) { const l=this.o[--this.n]; this.o[i]=l; this.o[this.n]=b; if(this.mesh.instanceColor){this.mesh.getColorAt(this.n,this.c);this.mesh.setColorAt(i,this.c);this.mesh.instanceColor.needsUpdate=true;} i--; continue; }
      this.m.compose(b.p,this.q,this.sv.set(b.s,b.s*.92,b.s)); this.mesh.setMatrixAt(i,this.m); }
    this.mesh.count=this.n; this.mesh.instanceMatrix.needsUpdate=true;
  }
}

// Marks on the bench: soot, spilled liquid, sand.
export class Marks {
  constructor(parent,max=12) { this.i=0; this.list=[]; const g=new T.PlaneGeometry(1,1); g.rotateX(-Math.PI/2);
    for(let i=0;i<max;i++){ const u={uC:{value:new T.Color()},uA:{value:0},uSeed:{value:0},uSoot:{value:0},uLit:LIT};
      const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2-i*.1,
        vertexShader:`varying vec2 vU;varying vec3 vW;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader:`varying vec2 vU;varying vec3 vW;uniform vec3 uC;uniform float uA,uSeed,uSoot,uLit;${NOISE}
          void main(){float r=length(vU);vec2 d=vU/(r+.001);float n=fbm(d*1.6+uSeed)*.5+fbm(vU*3.+uSeed)*.5;float a;vec3 c=uC;
            if(uSoot>.5){float st=fbm(vec2(atan(vU.y,vU.x)*5.+uSeed,r*1.3));a=smoothstep(1.,.15,r+(n-.5)*.7+(st-.5)*.25)*uA;c*=.6+.4*n;c*=uLit;}
            else{float e=r+(n-.5)*.75;a=smoothstep(.74,.70,e)*uA;float rim=smoothstep(.56,.70,e);c=c*(.75+.25*rim)*uLit;float hi=smoothstep(.10,.0,abs(e-.62))*max(0.,-vU.y+.1);c+=hi*.5*uLit;}
            if(a<.004)discard;gl_FragColor=vec4(c,a);}`})); m.renderOrder=1; m.position.y=.004+i*.0004; m.visible=false; m.userData=u; parent.add(m); this.list.push(m); } }
  put(x,z,size,col,soot=0,a=.9) { const m=this.list[this.i++%this.list.length]; m.visible=true; m.position.x=x;m.position.z=z;m.scale.set(size*.2,1,size*.2);m.grow=size;m.userData.uC.value.set(col);m.userData.uA.value=a;m.userData.uSoot.value=soot;m.userData.uSeed.value=Math.random()*20;m.wipe=0; return m; }
  update(dt) { for(const m of this.list) if(m.visible){ const s=m.scale.x+(m.grow-m.scale.x)*Math.min(1,dt*7); m.scale.set(s,1,s); if(m.wipe){ m.userData.uA.value-=dt*2.2; if(m.userData.uA.value<=0) m.visible=false; } } }
  wipe() { for(const m of this.list) m.wipe=1; }
  get any() { return this.list.some(m=>m.visible&&!m.wipe); }
}

// Broken glass
export class Shards {
  constructor(max=130) { this.max=max; this.o=[]; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.4,0,.5,-.3,.06,.05,.6,-.04,-.5,-.4,0,.05,.6,-.04,.5,-.3,.06],3)); g.computeVertexNormals();
    this.mesh=new T.InstancedMesh(g,new T.MeshPhysicalMaterial({color:'#dff2f2',roughness:.05,metalness:.1,transparent:true,opacity:.5,side:T.DoubleSide,envMapIntensity:2.2}),max); this.mesh.count=0; this.mesh.frustumCulled=false; this.mesh.renderOrder=6;
    for(let i=0;i<max;i++) this.o.push({p:new T.Vector3(),v:new T.Vector3(),r:new T.Euler(),w:new T.Vector3(),s:0,on:false,age:0}); this.m=new T.Matrix4();this.q=new T.Quaternion();this.sv=new T.Vector3(); }
  burst(x,y,z,power,count) { let c=0; for(const o of this.o) { if(c>=count) break; if(o.on&&o.age<2) continue; c++; const a=Math.random()*6.28,u=Math.random(); o.on=true;o.sweep=0;o.age=0;o.p.set(x+Math.cos(a)*.35,y+u*.8,z+Math.sin(a)*.35);o.v.set(Math.cos(a)*(1+u*2)*power,(1.4+Math.random()*3)*power,Math.sin(a)*(1+u*1.6)*power);o.r.set(a,u*6,a*2);o.w.set((u-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);o.s=.07+Math.random()*.16; } }
  sweep(x) { for(const o of this.o) if(o.on) o.sweep=x||.01; }
  get any() { return this.o.some(o=>o.on&&!o.sweep); }
  update(dt) { let n=0; for(const o of this.o){ if(!o.on) continue; o.age+=dt; if(o.v.lengthSq()>.0001){ o.v.y-=9*dt; o.p.addScaledVector(o.v,dt); o.r.x+=o.w.x*dt;o.r.y+=o.w.y*dt; if(o.p.y<.02&&o.p.z<2.3){ o.p.y=.02; if(Math.abs(o.v.y)>1.2){o.v.y*=-.3;o.v.x*=.55;o.v.z*=.55;o.w.multiplyScalar(.4);} else {o.v.set(0,0,0);o.r.x=Math.PI/2;} } } if(o.sweep){o.s-=dt*.5;o.p.x+=(o.sweep-o.p.x)*Math.min(1,dt*6);} /* what is broken lies there until it is swept up */ if(o.s<=0||o.p.y<-4){o.on=false;continue;} this.m.compose(o.p,this.q.setFromEuler(o.r),this.sv.setScalar(o.s)); this.mesh.setMatrixAt(n++,this.m);} this.mesh.count=n; if(n) this.mesh.instanceMatrix.needsUpdate=true; }
}

// The comic sign for a smell: three thin wavy lines that rise from the glass and drift toward the assistant. Clearly a sign, never a gas.
export class SmellLines {
  constructor(arch=2.2){ this.g=new T.Group(); this.on=0; this.u=[0,1,2].map(i=>{ const u={uT:{value:0},uA:{value:0},uP:{value:i*2.1},uH:{value:arch},uC:{value:new T.Color()},uTo:{value:new T.Vector3()}}; const geo=new T.PlaneGeometry(1,1,1,44); geo.translate(0,.5,0); const m=new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:'uniform float uT,uP,uH;uniform vec3 uTo;varying float v;void main(){v=position.y;float w=sin(v*12.-uT*3.+uP)*.075*smoothstep(0.,.22,v);vec3 p=vec3(w+uTo.x*v*v+position.x*.034,uTo.y*v+uH*v*(1.-v),uTo.z*v*v);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader:'uniform vec3 uC;uniform float uA;varying float v;void main(){gl_FragColor=vec4(uC,uA*smoothstep(0.,.08,v)*(1.-smoothstep(.86,1.,v)));}'})); m.frustumCulled=false; m.renderOrder=9; m.position.x=(i-1)*.20; this.g.add(m); return u; }); this.g.visible=false; }
  show(col,sec){ this.till=TIME.value+sec; for(const u of this.u) u.uC.value.set(col).convertLinearToSRGB(); }
  update(dt,from,to){ this.on+=((TIME.value<(this.till||0)?1:0)-this.on)*(1-Math.exp(-dt*4)); this.g.visible=this.on>.02; if(!this.g.visible) return; this.g.position.copy(from); this.u.forEach((u,i)=>{u.uT.value=TIME.value;u.uA.value=this.on*.92;u.uTo.value.set((to.x-from.x)*.93-(i-1)*.12,to.y-from.y+(i-1)*.07,(to.z-from.z)*.80);}); }
}

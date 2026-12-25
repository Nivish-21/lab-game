// What the browser kept for us. Each field is taken only if it is still the right kind of thing, so a damaged notebook opens with the rest of it whole.
export const fresh=()=>({pages:{},n:{bang:0,covered:0,mystery:0,chain:0,glass:0,tiles:0,clock:0,swept:0,best:0,big:0,sorted:0,spotless:0,jar:0},streak:0,clean:0,awards:[],mute:false,days:{},best:0,seen:false,dared:0});
const isMap=x=>!!x&&typeof x==='object'&&!Array.isArray(x), maps=x=>Object.fromEntries(Object.entries(x).filter(([,v])=>isMap(v)));
const like=(a,b)=>Array.isArray(a)?Array.isArray(b):isMap(a)?isMap(b):typeof a==='number'?Number.isFinite(b)&&b>=0:typeof a===typeof b;
export function read(text){ const out=fresh(); let s; try{s=JSON.parse(text);}catch{return out;} if(!isMap(s)) return out;
  for(const k in out) if(like(out[k],s[k])) out[k]=k==='n'?Object.fromEntries(Object.entries(out.n).map(([i,d])=>[i,like(d,s.n[i])?s.n[i]:d])):k==='pages'||k==='days'?maps(s[k]):k==='awards'?s[k].filter(x=>typeof x==='string'):s[k]; return out; }

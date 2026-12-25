// A phone sends a click only for the first finger down. While a thumb holds a bottle, a tap with another finger on any button is lost.
// So this gives every button, link and box its click for each later finger, once, wherever the button is made.
export const CONTROL='button,a[href],input,summary';
const SLOP=14; // how far a finger may slide and still be a tap
export function secondFinger({doc=document,own=()=>false,after=()=>{}}={}){ const down=new Map();
  doc.addEventListener('pointerdown',e=>{ if(e.pointerType!=='touch'||e.isPrimary) return; const b=e.target.closest?.(CONTROL); if(b) down.set(e.pointerId,{b,x:e.clientX,y:e.clientY}); },true);
  doc.addEventListener('pointercancel',e=>down.delete(e.pointerId),true);
  doc.addEventListener('pointerup',e=>{ const d=down.get(e.pointerId); if(!d) return; down.delete(e.pointerId); if(own(e)||d.b.disabled||!d.b.isConnected||Math.hypot(e.clientX-d.x,e.clientY-d.y)>SLOP) return;
    const again=c=>{ if(c.isTrusted&&d.b.contains(c.target)){c.stopImmediatePropagation();c.preventDefault();} }; doc.addEventListener('click',again,true); setTimeout(()=>doc.removeEventListener('click',again,true),400); // a browser that does send one must not count twice
    d.b.click(); after(); },true); }

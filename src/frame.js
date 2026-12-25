// Where the camera stands so that the bench meets the tray and a shelf board meets the header: no bottle on show is ever half covered.
export const HALF=Math.tan(17*Math.PI/180), TILT=.235, SHELF=k=>1.78+k*.92; // half the lens angle, how far the camera looks down, the top of shelf k
const FRONT=[-.02,1.72], EDGE=k=>[SHELF(k)-.09,-2.34]; // the bench just in front of the glasses; the front edge of a shelf board
export const spot=([y,z],fy,d)=>((y-fy)*Math.cos(TILT)-z*Math.sin(TILT))/((d-(y-fy)*Math.sin(TILT)-z*Math.cos(TILT))*HALF); // height on screen, -1 to 1, before the shift
export function fit(w,h,top,bottom){ const room=Math.max(60,h-top-bottom), port=w/(h-top-bottom)<1.25, fy=port?1.38:1.32, near=(port?2.32:3.4)*h/(HALF*w); // near: any closer and the outer glasses leave the sides
  const tall=(k,d)=>(spot(EDGE(k),fy,d)-spot(FRONT,fy,d))*h/2; let k=1,d=0;
  for(;k<=4;k++){ let a=3,b=60; for(let i=0;i<40;i++){ d=(a+b)/2; tall(k,d)>room?a=d:b=d; } if(d>=near) break; }
  if(k>4){ k=0; d=near; } const shift=k?h/2-spot(EDGE(k),fy,d)*h/2-top:h/2-spot(FRONT,fy,d)*h/2-(h-bottom); return {d,shift,fy,port,k}; }

export type Point = [number,number];
export type Contact = {frame:number; target:Point; bend:number; dwell:number};

// All points share the parent plane. Move that plane to animate the camera.
export function contactTrack(start:Point, contacts:Contact[]) {
  const valid=(p:Point)=>p.length===2 && p.every(Number.isFinite);
  if(!valid(start)) throw Error("Invalid cursor origin");
  let ready=0;
  for(const c of contacts){
    if(!Number.isSafeInteger(c.frame)||c.frame<=ready||!valid(c.target)||
       !Number.isFinite(c.bend)||!Number.isSafeInteger(c.dwell)||c.dwell<0)
      throw Error("Check coordinates, order and dwell of cursor contacts");
    ready=c.frame+c.dwell;
  }
  return (frame:number):Point=>{
    let from=start, at=0;
    for(const c of contacts){
      if(frame<c.frame){
        const u=Math.max(0,(frame-at)/(c.frame-at));
        const t=u*u*u*(10+u*(-15+6*u));
        const [dx,dy]=[c.target[0]-from[0],c.target[1]-from[1]];
        const side=4*c.bend*t*(1-t);
        return [from[0]+dx*t-dy*side,from[1]+dy*t+dx*side];
      }
      if(frame<=c.frame+c.dwell)return c.target;
      from=c.target;
      at=c.frame+c.dwell;
    }
    return from;
  };
}

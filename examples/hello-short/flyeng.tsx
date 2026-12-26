import "@fontsource/barlow-condensed/latin-800.css";
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from "remotion";
import {studioSnap,whipInOut} from "../../engine/primitives/curves";
import timing from "./flyeng.json";

const {values,press,contacts,resolve,brand}=timing;
const cap=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>whipInOut(cap(x)),pop=(x:number)=>studioSnap(cap(x));
const {sin,cos,PI}=Math;
const ink="#101117",paper="#f5f1e7",acid="#dbff41",blue="#2345f6";
const move=(x:number,y:number,z=0)=>`translate3d(${x}px,${y}px,${z}px)`;
const states=[values.slice()];
for(let end=values.length-1;end>0;end--){
 for(let i=0;i<end;i++){
  const row=states[states.length-1].slice();
  if(row[i]>row[i+1]){
   [row[i],row[i+1]]=[row[i+1],row[i]];states.push(row);
  }
 }
}
if(states.length!==contacts.length+1)throw Error("Supply one contact per adjacent swap");
const sorted=states[states.length-1];
function Shot({f}:{f:number}){
 const t=f/44;
 const start=ease((f-76)/28),open=ease((f-press)/32),close=ease((f-resolve)/28),end=ease((f-brand+15)/24);
 const count=contacts.filter(n=>n<=f).length;
 const next=contacts[count]??999;
 const mix=ease((f-next+23)/23);
 const drift=sin(t),last=contacts[count-1]??-100;
 const glow=1-ease((f-last)/12);
 const tracks=states[count],dest=states[count+1]??tracks;
 const result=sorted.join("   ");
 return <AbsoluteFill style={{background:ink,color:paper,fontFamily:"Barlow Condensed",fontWeight:800,overflow:"hidden",perspective:1700}}>
 <AbsoluteFill style={{background:"radial-gradient(ellipse at 55% 52%,#313461 0%,#12131d 49%,#090a10 82%)",transform:`scale(${1.1+.08*drift})`}}/>
 <AbsoluteFill style={{backgroundImage:"radial-gradient(#ffffff39 1.4px,transparent 1.7px)",backgroundSize:"38px 38px",transform:move(10*drift,15*cos(t))+" scale(1.08)"}}/>
 <AbsoluteFill style={{background:paper,transform:move(0,-2010*(start-open+close-end))}}/>
 <AbsoluteFill style={{background:blue,transform:move(0,1990*(1-end))}}/>
 <div style={{position:"absolute",top:134,left:78,right:78,display:"flex",justifyContent:"space-between",fontSize:46,letterSpacing:2,color:f<92||f>=202&&f<570?ink:paper,opacity:1-end}}>
 <span>Flyeng Career</span><span>{f<94?"01 / CHALLENGE":f<203?"02 / RUNFORGE":f<570?"03 / SIGNAL LAB":"04 / OUTPUT"}</span></div>
 {f<105&&<div style={{position:"absolute",left:65,top:320,color:ink,fontSize:207,lineHeight:.88,letterSpacing:-5,transform:move(0,-770*start+8*drift)}}>
 HOW MANY<br/><span style={{color:blue,fontSize:282}}>SWAPS?</span></div>}
 {f>=76&&f<217&&<div style={{position:"absolute",left:58,top:380,width:964,height:1010,background:"linear-gradient(132deg,#2c3041,#0d1016 58%)",border:"3px solid #ffffff44",borderRadius:58,boxShadow:"0 42px 100px #000b",transform:move(0,1450*(1-start)-1320*open,55*drift)+` rotateX(${8*cos(t)}deg) rotateY(${-10*drift}deg)`}}>
 <div style={{fontSize:86,padding:60,color:acid}}>Runforge</div>
 <div style={{padding:"45px 60px",fontSize:64,letterSpacing:1,borderTop:"2px solid #ffffff30"}}>
 <span style={{color:"#87a9ff"}}>values</span> = [{values.join(", ")}]<br/><br/>
 <span style={{color:acid}}>{"bubble_sort(values)".slice(0,Math.floor(19*cap((f-109)/37)))}</span>
 </div>
 <div style={{position:"absolute",top:770,left:66,width:828,borderRadius:30,background:acid,color:ink,textAlign:"center",fontSize:80,padding:20,transform:`scale(${1-.08*Math.exp(-(((f-press)/4)**2))})`}}>Run</div>
 <svg width="116" height="140" viewBox="0 0 90 110" style={{position:"absolute",top:848,left:602,transform:move(520*(1-pop((f-141)/43)),500*(1-pop((f-141)/43)))}}><path d="M6 7L77 62L44 66L26 98Z" fill="white" stroke={ink} strokeWidth="5"/></svg>
 </div>}
 {f>=188&&f<588&&<div style={{position:"absolute",top:270,left:65,color:ink,transform:move(0,-770*(1-open+close)+drift*8)}}>
 <div style={{fontSize:80}}>BUBBLE SORT</div>
 <div style={{fontSize:268,letterSpacing:-9,lineHeight:.96,transformOrigin:"left",transform:`scale(${1+.045*glow})`}}><span style={{color:blue}}>0{count}</span> <span style={{fontSize:146,letterSpacing:-3}}>{count===1?"SWAP":"SWAPS"}</span></div>
 </div>}
 <div style={{position:"absolute",inset:0,transformStyle:"preserve-3d",transform:move(0,508*(start-open)-85*close+3*drift)+` rotateY(${(1-open)*-8*cos(t)+4*drift}deg) rotateX(${5*cos(t)}deg)`,opacity:1-end}}>
 {values.map((v,i)=>{
  const x=tracks.indexOf(v),y=dest.indexOf(v),side=y-x;
  const arch=sin(PI*mix),height=160+v*86;
  const lift=side>0?-125*arch:side<0?112*arch:0;
  const hit=states[Math.max(0,count-1)].indexOf(v)!==x?glow:0;
  const active=side!==0&&f>=next-24;
  const face=active?ink:count===contacts.length?blue:v===5?blue:ink;
  const pos=78+(x+side*mix)*190;
  return <div key={v} style={{position:"absolute",width:154,height,left:0,top:0,transformOrigin:"bottom",transformStyle:"preserve-3d",
   transform:move(pos,1470-height+lift+10*sin(i+t)+600*(1-pop((f+25-i*4)/33))+1200*end,side*arch*85)+` rotateZ(${side*arch*10}deg) scaleY(${1-.08*hit})`}}>
  <AbsoluteFill style={{background:"#080914",borderRadius:28,transform:move(7,14,-7),boxShadow:"0 30px 32px #16132836"}}/>
  <AbsoluteFill style={{borderRadius:28,background:`linear-gradient(115deg,${active?"#f0ff9e":face===blue?"#587bff":"#424658"},${active?acid:face} 45%)`,border:"2px solid #ffffff4a",boxShadow:"inset 0 4px 4px #ffffff44",textAlign:"center",color:active?ink:paper,fontSize:111}}>
  {v}<div style={{position:"absolute",bottom:36,left:42,width:70,height:8,borderRadius:8,background:active?ink:acid}}/></AbsoluteFill>
  </div>})}
 </div>
 {f>=212&&f<570&&<div style={{position:"absolute",top:1640,left:76,width:920,display:"flex",gap:12,transform:move(0,400*close)}}>
 {contacts.map(c=><div key={c} style={{flex:1,height:16,background:"#c5c4c0",borderRadius:10}}><div style={{height:16,background:blue,transformOrigin:"left",transform:`scaleX(${pop((f-c)/12)})`}}/></div>)}</div>}
 {f>=556&&f<646&&<div style={{position:"absolute",width:"100%",textAlign:"center",top:371,transform:move(0,-670*(1-close+end))}}>
 <div style={{fontSize:201,color:acid,letterSpacing:-5}}>SORTED.</div>
 <div style={{fontSize:76,letterSpacing:8,whiteSpace:"pre"}}>{result}</div></div>}
 {f>=621&&<AbsoluteFill style={{justifyContent:"center",alignItems:"center",transform:move(0,1440*(1-end)+12*drift)}}>
 <div style={{fontSize:196,letterSpacing:-6,transform:`scale(${.84+.16*pop((f-632)/28)})`}}>Flyeng Career</div>
 <div style={{background:acid,borderRadius:90,color:ink,fontSize:75,padding:"15px 70px",transform:move(0,65*(1-pop((f-648)/25)))}}>Try Signal Lab</div>
 <div style={{marginTop:59,fontSize:52}}>flyeng-career.vercel.app</div>
 </AbsoluteFill>}
 </AbsoluteFill>
}
const Film=()=> <Shot f={useCurrentFrame()}/>;
const Board=()=> <AbsoluteFill>
 {[30,press,contacts[0]-11,contacts[1]-11,contacts[3],contacts[6],resolve+40,brand+42].map((f,i)=>
  <div key={i} style={{position:"absolute",left:i%4*270,top:Math.floor(i/4)*480,width:1080,height:1920,transformOrigin:"top left",transform:"scale(.25)",overflow:"hidden"}}>
   <Shot f={f}/>
  </div>)}
</AbsoluteFill>;
registerRoot(()=> <>
 <Composition id="Flyeng" component={Film} width={1080} height={1920} fps={60} durationInFrames={720}/>
 <Composition id="FlyengBoard" component={Board} width={1080} height={960} fps={60} durationInFrames={1}/>
</>);

import "@fontsource/barlow-condensed/latin-800.css";
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from "remotion";
import {BezierCursor} from "../../engine/primitives/ui_choreography/BezierCursor";
import {contactTrack,Point} from "../../engine/primitives/ui_choreography/contactTrack";
import {whipInOut} from "../../engine/primitives/curves";
import {beats,frames} from "./splice.json";

const ink="#12121c",milk="#fff9e9",hot="#ff5035",aqua="#95f6eb";
const labels=["RECORD","SLICE","LOOP","RESET"];
const targets:Point[]=[[210,1440],[430,1440],[650,1440],[870,1440]];
const origin:Point=[890,1520];
const pointer=contactTrack(origin,beats.map((frame,i)=>({
  frame,target:targets[i],bend:i===0?.28:-.57,dwell:90
})));
const clamp=(t:number)=>Math.max(0,Math.min(1,t));
const {sin,cos,PI}=Math;
function Splice(){
 const f=useCurrentFrame(), phase=2*PI*f/frames;
 const stage=beats.filter(b=>b<=f).length%4;
 const color=[hot,aqua,"#c4ff4c","#ffb5df"][stage];
 const punch=beats.reduce((n,b)=>n+Math.exp(-(((f-b)/11)**2)),0);
 const [x,y]=pointer(f);
 const ret=whipInOut(clamp((f-540)/60));
 const cx=x+(origin[0]-x)*ret,cy=y+(origin[1]-y)*ret;
 const plane=`translate3d(${12*sin(phase)}px,${-52*punch}px,0) rotateY(${5*sin(phase)}deg) rotateX(${3*cos(phase)}deg) rotateZ(${-2*cos(phase)}deg) scale(${.96+.074*punch})`;
 return <AbsoluteFill style={{background:ink,fontFamily:"Barlow Condensed",fontWeight:800,color:milk,perspective:2300}}>
  <AbsoluteFill style={{transform:plane,transformStyle:"preserve-3d"}}>
   <div style={{position:"absolute",top:174,left:83,right:83,display:"flex",justifyContent:"space-between",fontSize:38,letterSpacing:5}}>
    <span>NJ STUDIO</span><span style={{color}}>TAPE / 01</span>
   </div>
   <div style={{position:"absolute",top:258,width:"100%",textAlign:"center",fontSize:198,letterSpacing:-5,lineHeight:1,transform:`translateY(${punch*24}px)`}}>
    {["ONE TAKE","CAPTURE","CUT IT","ON LOOP"][stage]}
   </div>
   <svg viewBox="0 0 1080 950" width="1080" height="950" style={{position:"absolute",top:455}}>
    <defs><linearGradient id="glaze" x2="100%" y2="80%"><stop stopColor={milk}/><stop offset=".32" stopColor={color}/><stop offset=".69" stopColor={color}/><stop offset="1" stopColor={milk}/></linearGradient></defs>
    {Array.from({length:100},(_,j)=>{
      const u=j/100,theta=u*PI*2+phase*2;
      const mix=(v:number[])=>beats.reduce((s,b,i)=>s+(v[(i+1)%4]-v[i])*whipInOut(clamp((f-b-13*u)/45)),v[0]);
      const h=55+205*(.5+.5*cos(37*u+phase*8))*sin(PI*u);
      const a=mix([300*cos(theta),880*(u-.5),880*(u-.5),245*cos(theta)]);
      const b=mix([300*sin(theta),44*sin(u*11+phase*3),j<50?-120:120,245*sin(2*theta)]);
      const angle=mix([theta*180/PI,0,-25,theta*360/PI]);
      const height=mix([130+98*cos(theta*3+phase*3),h*2,h,213+110*cos(theta*3)]);
      return <rect key={j} x="-5" y={-height/2} width="10" height={height} rx="5" fill="url(#glaze)" opacity={.75+.25*sin(theta*2)}
       transform={`translate(${540+a} ${450+b}) rotate(${angle})`}/>;
    })}
   </svg>
   {targets.map(([tx,ty],i)=>{
    const down=Math.exp(-(((f-beats[i])/6)**2));
    const active=i===stage;
    return <div key={i} style={{position:"absolute",left:tx-99,top:ty-75,width:198,height:150,borderRadius:34,
      background:active?color:"#292936",color:active?ink:milk,fontSize:45,textAlign:"center",lineHeight:"150px",
      boxShadow:"0 13px #08080f, inset 0 3px #ffffff44",transform:`scale(${1-.13*down})`}}>{labels[i]}</div>
   })}
   <div style={{position:"absolute",top:1615,left:110,right:110,height:5,background:"#383847"}}>
    <div style={{height:5,background:color,transformOrigin:"left",transform:`scaleX(${.5-.5*cos(phase)})`}}/>
   </div>
   <div style={{position:"absolute",left:cx-14,top:cy-2,width:1,height:1,transformOrigin:"0 0",transform:`scale(${3.4-.6*punch})`}}>
    <BezierCursor p0={[0,0]} p1={[0,0]} p2={[0,0]}/>
   </div>
  </AbsoluteFill>
 </AbsoluteFill>;
}
registerRoot(()=> <Composition id="Splice" component={Splice} durationInFrames={frames} width={1080} height={1920} fps={60}/>);

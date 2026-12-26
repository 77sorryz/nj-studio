import type {ReactNode} from "react";
import {AbsoluteFill} from "remotion";
import {studioSnap} from "../../engine/primitives/curves";

const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export function MaskedLine({frame,text}:{frame:number;text:string}){
 return <div style={{overflow:"hidden",whiteSpace:"pre",paddingBottom:6}}>
  {Array.from(text,(letter,i)=>{
   const p=studioSnap(clamp((frame-i*2)/26));
   return <span key={i} style={{display:"inline-block",transform:`translate3d(0,${(1-p)*100}%,0) rotate(${-9*(1-p)}deg)`}}>{letter}</span>
  })}
 </div>
}
export function MachinedKey({height,lit,blue,phase,children}:{
 height:number;lit:boolean;blue:boolean;phase:number;children:ReactNode;
}){
 const accent=lit?"#d4ff45":blue?"#3658ff":"#272b38";
 const edge=lit?"#859539":blue?"#182575":"#11141c";
 return <>
  <AbsoluteFill style={{borderRadius:32,background:edge,transform:"translate3d(5px,18px,-9px)",boxShadow:"0 24px 32px #15172940,0 5px 9px #17173056"}}/>
  <AbsoluteFill style={{borderRadius:31,background:"linear-gradient(110deg,#fff,#7c8390 15%,#dde1e7 36%,#454858 68%,#e7ebf2)",padding:3}}>
   <div style={{position:"relative",height:"100%",overflow:"hidden",borderRadius:28,background:`linear-gradient(105deg,#ffffff22,transparent 33%,#0001 74%,#0003),${accent}`,boxShadow:"inset 0 4px 5px #ffffff55,inset 0 -9px 12px #0003"}}>
    <div style={{position:"absolute",left:13,right:13,top:165,height:height-247,background:"repeating-linear-gradient(0deg,#ffffff25 0 2px,#0003 3px 6px,transparent 7px 11px)",borderRadius:10}}/>
    <div style={{position:"absolute",width:300,height:270,background:"linear-gradient(0deg,transparent,#ffffff20,transparent)",transform:`translate3d(-50px,${.65*height*(1+Math.sin(phase))-160}px,0) rotate(-23deg)`}}/>
    <div style={{position:"relative",textAlign:"center",fontSize:114,color:lit?"#10111a":"#fff"}}>{children}</div>
    <div style={{position:"absolute",bottom:34,left:38,width:72,height:10,borderRadius:8,background:lit?"#121510":"#d4ff45",boxShadow:lit?"none":"0 0 16px #d4ff4585"}}/>
   </div>
  </AbsoluteFill>
 </>
}

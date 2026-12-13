"use client";
import {useEffect,useState,type ReactNode} from "react";
import s from "./Sequence.module.css";

export function ramp(x:number,a:number,b:number){
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)));
 return u*u*(3-2*u);
}

export function Sequence({title,steps,draw,note,box="0 0 600 400"}:{
 title:string;steps:string[][];draw:(time:number)=>ReactNode;note:string;box?:string
}){
 const [time,seek]=useState(0);
 const [playing,set]=useState(false);
 const end=steps.length;
 useEffect(()=>{
  if(!playing)return;
  const start=performance.now(),base=time;
  let frame=0;
  function tick(now:number){
   const next=Math.min(end,base+(now-start)/2500);
   seek(next);
   if(next<end)frame=requestAnimationFrame(tick);else set(false);
  }
  frame=requestAnimationFrame(tick);
  return ()=>cancelAnimationFrame(frame);
  // Capture the playhead only on resume.
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[playing,end]);
 const current=Math.min(end-1,Math.floor(time));
 return <section aria-label={title} className={s.scene}>
  <div>
   <svg viewBox={box} role="img" aria-label={steps[current].join(". ")}>{draw(time)}</svg>
   <div className={s.transport}>
    <button onClick={()=>{if(time>=end)seek(0);set(!playing)}}>{playing?"Pause":time>=end?"Replay":"Play"}</button>
    <input aria-label={title+" timeline"} type="range" min={0} max={end} step=".01" value={time} onChange={e=>{set(false);seek(+e.target.value)}}/>
   </div>
  </div>
  <div><h2>{title}</h2>
   {steps.map(([name,body],i)=><button key={name} className={s.step} aria-pressed={i===current} onClick={()=>{set(false);seek(i+.96)}}>
     <b>0{i+1}　{name}</b><span>{body}</span></button>)}
   <small>{note}</small>
  </div>
 </section>
}

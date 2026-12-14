"use client";
import {useEffect,useRef} from "react";
import s from "./GlassPointer.module.css";

export function GlassPointer(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=ref.current;
  if(!el)return;
  const allowed=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)");
  let frame=0,x=0,y=0;
  const hide=()=>{cancelAnimationFrame(frame);frame=0;el.hidden=true};
  const move=(e:PointerEvent)=>{
   const item=e.target;
   if(!allowed.matches||e.pointerType!=="mouse"||e.buttons||!(item instanceof Element)||item.closest("input,textarea,select,iframe,canvas,[contenteditable=true]")){hide();return}
   x=e.clientX;y=e.clientY;
   const mode=item.closest("a,button,summary,[role=button],[role=link],label")?"glass":"ring";
   if(el.dataset.mode!==mode)el.dataset.mode=mode;
   if(!frame)frame=requestAnimationFrame(()=>{
    el.style.transform="translate3d("+x+"px,"+y+"px,0)";
    el.hidden=false;frame=0;
   });
  };
  document.addEventListener("pointermove",move,{passive:true});
  document.addEventListener("pointerleave",hide);
  document.addEventListener("pointerdown",hide);
  document.addEventListener("keydown",hide);
  window.addEventListener("blur",hide);
  allowed.addEventListener("change",hide);
  return ()=>{
   hide();document.removeEventListener("pointermove",move);
   document.removeEventListener("pointerleave",hide);
   document.removeEventListener("pointerdown",hide);
   document.removeEventListener("keydown",hide);
   window.removeEventListener("blur",hide);
   allowed.removeEventListener("change",hide);
  }
 },[]);
 return <div ref={ref} hidden aria-hidden="true" className={s.pointer}/>;
}
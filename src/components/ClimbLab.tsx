"use client";
import { useState, useEffect } from "react";
import ui from "./Lab.module.css";

export function ClimbLab(){
  const [angle,setAngle]=useState(55);
  const [radius,setRadius]=useState(38);
  const [running,run]=useState(false);
  useEffect(()=>{
    if(!running)return;
    const timer=window.setInterval(()=>setAngle(a=>Math.min(225,a+1)),32);
    return ()=>clearInterval(timer);
  },[running]);
  useEffect(()=>{if(angle>=225)run(false)},[angle]);
  const rad=angle*Math.PI/180;
  const x=230+120*Math.sin(rad),y=197+120*Math.cos(rad);
  const arm=radius*Math.sin(rad);
  const torque=-9.81*arm/100;
  const stage=angle===0?"Hanging":angle<90?"Lifting":angle===90?"Peak moment":angle<180?"Approaching center":angle===180?"Over the pivot":"Past center";
  return <section className={ui.lab} aria-label="V1 climb mechanics">
    <div className={ui.graph}>
      <svg viewBox="0 0 460 402" role="img" aria-label={stage+" at "+angle+" degrees"}>
        <circle cx="230" cy="197" r="120" fill="none" stroke="#687383" strokeDasharray="2 6"/>
        <path d="M230 20V378" stroke="#8996aa" strokeDasharray="4 6"/>
        <path d={`M230 317 A120 120 0 ${angle>180?1:0} 0 ${x} ${y}`} fill="none" stroke="#fb5b64" strokeWidth="3"/>
        <g transform={`rotate(${-angle} 230 197)`}>
          <path d="M225 216V299M235 216V299" stroke="#e03042" strokeWidth="7"/>
          <path d="M230 218A21 21 0 1 1 250 192" fill="none" stroke="#cbd3db" strokeWidth="9" strokeLinecap="round"/>
          <rect x="161" y="294" width="138" height="46" rx="5" fill="#381019" stroke="#ff6167" strokeWidth="3"/>
          <path d="M166 336L194 299L229 336L266 299L294 336" fill="none" stroke="#eb4653" strokeWidth="4"/>
          {[174,286].map(cx=><circle key={cx} cx={cx} cy="339" r="13" fill="#0b0f17" stroke="#b8c0cb" strokeWidth="4"/>)}
        </g>
        <circle cx="230" cy="197" r="12" fill="#e6f2ff" stroke="#536777" strokeWidth="4"/>
        <path d={`M230 197H${x}`} stroke="#6ecfff" strokeWidth="4"/>
        <path d={`M${x} 28V376`} stroke="#ffcf70" strokeDasharray="6 5"/>
        <path d={`M${x} ${y}v54m-7 -9l7 9 7 -9`} stroke="#ffcf70" fill="none" strokeWidth="4"/>
        <circle cx={x} cy={y} r="7" fill="#ffcf70" stroke="black" strokeWidth="2"/>
        <text x="15" y="25" fill="#b7d6f7" fontSize="13">SIDE VIEW / {angle}°</text>
        <text x="15" y="385" fill="#ffcf70" fontSize="14">● Center of mass ↓ Weight</text>
        <text x="444" y="385" textAnchor="end" fill="#6ecfff" fontSize="14">━ Lever arm</text>
      </svg>
    </div>
    <div className={ui.controls}>
      <small>V1 principle · idealized geometry</small>
      <h3>{stage}</h3>
      <p>The hook catches the rung. As the drive rotates the chassis, the center of mass traces an arc. Watch the gold line cross the white pivot.</p>
      <div className={ui.buttons}>
        <button onClick={()=>{if(angle>=225)setAngle(0);run(!running)}}>{running?"Pause":angle>=225?"Replay":"Play climb"}</button>
        {[0,90,180,210].map(n=><button key={n} aria-pressed={angle===n} onClick={()=>{run(false);setAngle(n)}}>{n}°</button>)}
      </div>
      <label>Rotation from hanging · {angle}°<input type="range" min="0" max="225" value={angle} onChange={e=>{run(false);setAngle(+e.target.value)}}/></label>
      <label>Assumed pivot distance · {radius} cm<input type="range" min="20" max="60" value={radius} onChange={e=>setRadius(+e.target.value)}/></label>
      <output>τ / m = −g r sin θ = {Math.abs(torque)<.001?"0.00":torque.toFixed(2)} N·m/kg</output>
      <p>{angle===180?"At the top the lever arm vanishes. The balance is unstable. A small rotation to either side changes which way gravity pulls.":angle>180?"The mass has crossed the pivot. Gravity now helps the chassis rotate in the same direction.":angle===0?"The weight acts straight through the rung. The drive must start the swing.":"Gravity resists the climb. At 90° the lever arm equals the full pivot distance, so the opposing torque is greatest."}</p>
    </div>
    <p className={ui.note}>Gravity only, per kilogram. The radius changes the torque calculation. The drawing stays normalized. The sketch illustrates the motion. It omits motor gearing, friction and inertia.</p>
  </section>;
}

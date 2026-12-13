"use client";
import {Sequence,ramp} from "./Sequence";

export function PoolComparison(){
 return <Sequence title="How close was the melt pool?" steps={[
 ["Compare widths","Hunter Sanford’s simulation gave a width of 200 µm. The measured width was 201.5 µm. On this scale the edges almost line up."],
 ["Trace the cross section","The blue outline uses the measured depth of about 64 µm. The gold simulation reaches 90 µm."],
 ["Measure the gap","The prediction is only 1.5 µm narrower but about 26 µm deeper. Looking down from above would hide that difference."]
 ]} note="Illustrative half-ellipses using dimensions from Hunter Sanford’s presentation. My own report examines the flow and surface temperature." draw={t=>{
 const u=ramp(t,1,2);
 return <>
 <text x="50" y="52" fill="#83ceff">Measured · 201.5 µm</text>
 <text x="550" y="52" textAnchor="end" fill="#ffd385">Simulation · 200 µm</text>
 <path d="M30 104H570" stroke="#9cadc7"/>
 {[[201.5,64],[200,90]].map(([w,d],i)=><g key={i} stroke={i?"#ffd385":"#83ceff"} strokeWidth="3">
 <path d={"M"+(300-w)+" 85v-12h"+2*w+"v12"} fill="none" transform={"translate(0 "+i*15+")"}/>
 <path d={"M"+(300-w)+" 104a"+w+" "+(2*d*u)+" 0 0 0 "+2*w+" 0"} fill={i?"#ffd3851a":"#83ceff22"}/>
 </g>)}
 <g opacity={ramp(t,2,2.5)}>
 <path stroke="#fff" d="M290 232h20m-10 0v52m-10 0h20"/>
 <text x="318" y="263">26 µm</text><text x="300" y="351" textAnchor="middle">Depth overestimate ≈ 41%</text></g>
 </>}}/>
}
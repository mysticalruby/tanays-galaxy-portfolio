"use client";
import {Sequence,ramp} from "./Sequence";

export function ClimbLab(){
 return <Sequence box="0 0 600 540" title="How the two catches work" steps={[
 ["Catch the first rung","The bar seats in the first semicircular cutout. Contact trips the over-center latch and closes the opening."],
 ["Rotate around the first bar","The robot swings up with the plate. The second cutout follows a circular path toward the next rung."],
 ["Catch the second rung","The second bar trips its own catch. Both ends of the plate now hold onto the tower."],
 ["Flip the chassis","The plate stays on the two bars as the robot turns upside down. The goal was to clear the third bar by just a little."]
 ]} note="Side view of the intended climb. The latch symbols, chassis linkage and clearances are schematic." draw={t=>{
 const x=238+95*(1-ramp(t,0,.49)),turn=-90*ramp(t,1,1.94),flip=-90*ramp(t,3,3.94);
 return <>
 <rect x="205" y="60" width="66" height="462" fill="#243244"/>
 <path d="M205 60V520H271V60" stroke="#617389" strokeWidth="4" fill="none"/>
 {[1,2,3].map(i=><g key={i} transform={"translate(238 "+(435-i*125)+")"}>
 <path d="M-135 0H0" stroke="#90a3bd" strokeDasharray="4 5"/><text x="-210" y="6">Bar {i}</text></g>)}
 <path d="M363 310A125 125 0 0 0 238 185" fill="none" stroke="#f79090" strokeDasharray="5 6" strokeWidth="2"/>
 <g transform={"translate("+x+" 310) rotate("+turn+")"}>
 <g transform={"translate(125 0) rotate("+flip+")"}>
 <path d="M0 0L-65 142H65ZM0 0V147" fill="none" stroke="#93a4b7" strokeWidth="7" strokeLinejoin="round"/>
 <rect x="-85" y="140" width="170" height="48" rx="6" fill="#d62032" stroke="#ff8888" strokeWidth="2"/>
 <text y="170" textAnchor="middle" style={{fontSize:31,fontWeight:700}}>190</text>
 {[-60,60].map(a=><rect key={a} x={a-16} y="180" width="32" height="15" rx="5" fill="#080a0e" stroke="#bbc6d6"/>)}
 </g>
 <path d="M-8 -24H111V0A14 14 0 0 0 139 0V-24H152V24H-8V14H0A14 14 0 0 0 0 -14H-8Z" fill="#a82a39" stroke="#ff7b83" strokeWidth="3"/>
 {[0,1].map(i=><g key={i} transform={i?"translate(125 0) rotate(90)":""}>
 <path d="M-13 -17v34" stroke="#ffd575" strokeLinecap="round" strokeWidth="7" transform={"rotate("+((1-ramp(t,i?2:.5,i?2.6:.9))*100)+" -13 -17)"}/>
 </g>)}
 </g>
 {[0,1,2].map(i=><circle key={i} cx="238" cy={310-125*i} r="10" strokeWidth="3" stroke={i===0&&t>=.9||i===1&&t>=2.6?"#ffd575":"white"} fill="#667991"/>)}
 {t>3.88&&<path d="M255 48H480" stroke="#ffd575" strokeDasharray="4 3"/>}
 </>}}/>
}
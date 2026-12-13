"use client";
import {Sequence,ramp} from "./Sequence";
import {useState} from "react";

function Chip({x,y}:{x:number;y:number}){
 return <g transform={"translate("+x+" "+y+")"}>
 <rect x="-27" y="-18" width="54" height="36" rx="4" fill="#126966" stroke="#82f2d9" strokeWidth="2"/>
 {[-20,-10,0,10,20].map(i=><circle key={i} cx={i} cy="-13" r="2" fill="#ffd884"/>)}
 <text textAnchor="middle" y="9" fontSize="16">IMU</text></g>
}

export function Wrist(){
 const [sign,dir]=useState(-1);
 return <><button className="underline text-blue" onClick={()=>dir(-sign)}>Reverse bend direction</button>
 <Sequence title="What the brace feels" steps={[
 ["Set neutral","I zeroed one IMU on my hand and one on my forearm. Turning both together leaves the relative angle unchanged."],
 ["Detect a bend","The hand sensor turns away from the forearm sensor. A small deviation starts a vibration cue."],
 ["Give a directional cue","For a larger deviation, the brace uses four servos to signal which way to move. The gold marks show the cue."],
 ["Return to neutral","The wearer responds and the readings line up again. The feedback stops."]
 ]} note="Illustrative angles and timing. The motors cue the wearer. They don’t force the joint into position." draw={t=>{
 const a=sign*(16*ramp(t,1,1.8)+20*ramp(t,2,2.45))*(1-ramp(t,3,3.9));
 const base=8*Math.sin(Math.PI*Math.min(1,t)),buzz=Math.abs(a)>8,servo=Math.abs(a)>25;
 return <>
 <text x="30" y="38">Forearm {Math.round(base)}°</text><text x="570" y="38" textAnchor="end">Hand {Math.round(base+a)}°</text>
 <g transform={"rotate("+base+" 285 210)"}>
 <path d="M22 146L285 172V248L22 274" fill="#805956" stroke="#efc5ac" strokeWidth="2"/>
 <path d="M285 210H575" stroke="white" strokeDasharray="6 6"/>
 <g transform={"rotate("+a+" 285 210)"}>
 <path d="M275 172Q324 125 395 149L475 157Q499 161 484 176L522 180Q544 189 524 201L535 206Q547 222 521 226L504 226Q519 245 491 248L377 265Q339 269 275 248" fill="#96635d" stroke="#efc5ac" strokeWidth="2"/>
 <path d="M414 175L486 176M414 200L524 201M414 225L505 226" stroke="#583d44" strokeWidth="3"/>
 <rect x="328" y="149" width="60" height="113" rx="8" fill="#462339"/>
 <Chip x={358} y={205}/>
 <path d="M285 210H442" stroke="#ffc75c" strokeDasharray="6 6"/>
 </g>
 <rect x="132" y="155" width="100" height="110" rx="10" fill="#462339"/>
 <Chip x={182} y={210}/>
 {[0,1,2,3].map(i=><g key={i} transform={"translate("+(130+i*35)+" 287)"}>
 <rect width="29" height="29" rx="4" fill="#304a78" stroke="#87aff4"/>
 <path d="M14 14v-20" stroke={servo?"#ffcb58":"white"} strokeWidth="5" transform={"rotate("+(servo?-sign*55:0)+" 14 14)"}/></g>)}
 <text x="128" y="341">4 servos</text>
 {buzz&&[1,2,3].map(i=><circle key={i} cx="184" cy="210" r={28+i*8+3*Math.sin(40*t)} fill="none" stroke="#ffd060" opacity=".85"/>)}
 </g><text x="570" y="382" textAnchor="end" fill="#ffce68">Bend {Math.round(a)}° · {servo?"Direction":buzz?"Vibration":"Neutral"}</text>
 </>}}/></>
}

export function Balance(){
 const [mode,choose]=useState(0);
 return <><div className="flex flex-wrap gap-4">{["Fall-like motion","Slow lean","Quick stand"].map((x,i)=><button className="border-b-2 p-2 aria-pressed:text-blue" aria-pressed={mode===i} key={x} onClick={()=>choose(i)}>{x}</button>)}</div>
 <Sequence key={mode} title="What did the glasses miss?" steps={[
 ["Read three IMUs","We tried one sensor first. Ordinary movements kept setting it off, so we tested three."],
 ["Compare motion",["A fast change in orientation gives the classifier a clear signal.","The frame tilts gradually. We saw slow sideways leans slip through.","The frame rises quickly even though the person is standing up."][mode]],
 ["Classify",["Correct detection. We caught 18 of 22 fall-like motions.","Missed detection. Four fall-like trials went unflagged.","False alarm. Two of the 28 ordinary movements triggered a flag."][mode]],
 ["Test feedback separately","We tested whether a person could feel the GVS cue in a separate experiment. The tester reported a sensation in 25 of 25 active trials and 3 of 10 inactive trials."]
 ]} note="Motion is illustrated. Counts come from our controlled trials. We didn’t test whether the glasses prevented falls." draw={t=>{
 const u=ramp(t,1,mode===1?2.5:1.65);
 return <>
 <g transform={"translate(300 "+(183-(mode===2?75*u:0))+") rotate("+(mode===2?0:u*22)+")"}>
 {[-1,1].map(d=><g key={d} transform={"scale("+d+" 1)"}>
 <path d="M207 -43L144 -105H92" stroke="#a7bccc" strokeWidth="12" fill="none"/>
 <path d="M18 -32Q64 -65 203 -43Q218 64 126 66Q20 78 18 -32Z" fill="#60e8ce22" stroke="#84e4d1" strokeWidth="10"/></g>)}
 <path d="M-24 -22Q0 -45 24 -22" stroke="#84e4d1" fill="none" strokeWidth="9"/>
 {[-196,0,196].map(x=><Chip key={x} x={x} y={-39}/>)}</g>
 <text x="300" y="318" textAnchor="middle" fill="#7df8d4">{t<2?"IMUs → ESP32":mode===1?"No flag":"Fall flag"}</text>
 <text x="300" y="363" textAnchor="middle">{t>=3?"GVS sensation test · separate trials":t>=2?["Correct detection","Miss","False alarm"][mode]:"Motion classification"}</text>
 </>}}/></>
}

export function Repair(){
 return <Sequence title="A laptop that won’t boot" steps={[
 ["Check the symptom","The laptop powers on, but it can’t find a boot drive. In this example, the storage device has failed."],
 ["Open the case","The back cover lifts away. The blue strip is the removable solid-state drive."],
 ["Replace the drive","The failed module slides out. A compatible replacement seats in the same connector."],
 ["Test it again","After reinstalling the system, check that it boots and recognizes the replacement drive."]
 ]} note="An example repair for a workshop. My role at Tech Awareness was co-founding the group, planning programs and promoting our e-waste drive." draw={t=>{
 const open=ramp(t,1,1.9)-ramp(t,3,3.6);
 return <>
 <rect x="100" y="60" width="400" height="265" rx="18" fill="#c3dae8"/>
 <rect x="112" y="73" width="376" height="240" rx="10" fill="#153d5a"/>
 {[0,1,2].map(i=><rect key={i} x={131+i*115} y="224" width="110" height="72" rx="6" fill="#0a1724" stroke="#6d8596"/>)}
 <circle cx="190" cy="145" r="53" fill="#122239" stroke="#90bbd6"/>
 {Array.from({length:12},(_,i)=><path key={i} d="M190 145q-15 -25 0 -46l8 5Z" fill="#7495b0" transform={"rotate("+i*30+" 190 145)"}/>)}
 <path d="M255 102H386V129H274V201" stroke="#cf9366" strokeWidth="9" fill="none"/>
 <rect x="290" y="155" width="14" height="50" fill="#060e18"/>
 <g transform={"translate("+(138*(ramp(t,2,2.42)-ramp(t,2.54,3)))+" 0)"}>
 <rect x="304" y="160" width="138" height="40" fill={t<2.5?"#0673dd":"#16ae89"} stroke="white"/>
 {[0,1,2].map(i=><rect key={i} x={316+i*29} y="167" width="23" height="26" fill="#102234"/>)}
 <text x="407" y="187">SSD</text></g>
 <g opacity={1-open} transform={"translate(0 "+(-60*open)+")"}>
 <rect x="106" y="66" width="388" height="253" rx="14" fill="#092f53"/>
 <text x="300" y="201" textAnchor="middle" fontSize="25" fill={t>3?"#77efce":"#ffbd83"}>{t>3?"✓ System ready":"Boot drive missing"}</text></g>
 <text x="300" y="372" textAnchor="middle">{["Diagnosis","Inside the case","Storage replacement","Boot test"][Math.min(3,Math.floor(t))]}</text>
 </>}}/>
}
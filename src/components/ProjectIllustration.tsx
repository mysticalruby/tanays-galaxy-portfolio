"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./ProjectIllustration.module.css";

type Entry = [string, string, string, string, string];
const entries: Record<string, Entry> = {
  "frc-team-190": ["chassis", "Inside the drive base", "Separate the layers", "Assembled", "Exploded"],
  "robotics-design-manufacturing": ["frame", "From a sketch to a frame", "Separate the rails", "Together", "Apart"],




  "us-taekwondo-instructor": ["formation", "Timing a team routine", "Move through the choreography", "Opening", "Final count"],



  "autonomous-vehicles-boston-emissions": ["traffic", "When cleaner trips add up", "Extra distance driven", "0%", "100%"],
  "himcm-graph-diffusion": ["diffusion", "Pollution across a network", "Diffusion steps", "Source", "Spread"],
  "penny-phase-out-model": ["cash", "Rounding a cash total", "Last digit in cents", "0¢", "9¢"],
  "etosha-wildlife-optimization": ["park", "What counts as protected?", "Change the scenario", "Fewer staff", "Technology outage"],
  "etosha-rhino-patrol-routing": ["route", "Two routes, one time limit", "Select a route", "Shorter", "More coverage"],
  "m3c-sports-gambling": ["budget", "The same loss, a different burden", "Monthly spending money", "$100", "$1,000"],
  "imc-prosperity-trading": ["trade", "What a backtest can hide", "Replay the simulation", "Start", "Finish"],
};

const gold = "#ffd385", blue = "#77d9ff", pale = "#e5f4ff", ink = "#0a1324";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const round = (x: number) => Math.round(x * 100) / 100;
const money = (n: number) => "$" + n.toFixed(2);
const points = (p: number[][]) => p.map(([x,y]) => round(x) + "," + round(y)).join(" ");
function label(x: number, y: number, text: string, color = pale) {
  return <text x={x} y={y} textAnchor="middle" fontSize="17" fill={color}>{text}</text>;
}

// Orthographic projection of rectangular frame members in assembly coordinates.
function Frame({ t, robot,p }: { p:number; t: number; robot: boolean }) {
  const a=p*Math.PI/180;
  const project = (x: number,y: number,z: number) => [260 + (x*Math.cos(a)-y*Math.sin(a))*1.24, 126 + (x*Math.sin(a)+y*Math.cos(a))*.52-z];
  function block(x:number,y:number,z:number,w:number,d:number,h:number,color:string) {
    const corners = [[x,y],[x+w,y],[x+w,y+d],[x,y+d]];
    const vertices = [z,z+h].flatMap(level => corners.map(([a,b]) => project(a,b,level)));
    return [[1,2,6,5],[2,3,7,6],[4,5,6,7]].map((face,i) => <polygon key={i}
      points={points(face.map(j=>vertices[j]))} stroke={robot?"#ffacac":pale} strokeWidth=".8"
      fill={color} fillOpacity={[.6,.82,1][i]} />);
  }
  const s = robot ? 0 : 38*t;
  const rails = robot ? "#cb2537" : "#588db2";
  return <>
    {block(-90,-74-s,0,180,12,17,rails)}
    {block(-90-s,-62,0,12,124,17,rails)}
    {robot && block(-77,-61,-12*t,154,122,5,"#37465b")}
    {block(78+s,-62,0,12,124,17,rails)}
    {block(-90,62+s,0,180,12,17,rails)}
    {robot && range(4).map(i=><g key={i}>
      {block(i%2?45:-73,i<2?-58:30,17+27*t,28,28,9,"#828c9c")}
    </g>)}
    {robot && range(2).map(i=><g key={i}>
      {block(-98,i?75:-91,2+34*t,196,16,22,"#ed3646")}
    </g>)}
  </>;
}

// The illustrations use normalized geometry and synthetic examples unless labeled.
const controls: Record<string,[string,number,number,number,string]> = {
  traffic:["Emissions reduction per mile",10,60,30,"%"],
  budget:["Loss",5,100,50," USD"],
  cash:["Identical purchases",1,100,10,""],


  formation:["Row depth",22,39,31," units"],
  route:["Shift duration",30,65,48," min"],
  diffusion:["Transfer per connection",1,25,20,"%"],



  park:["Comparison threshold",30,85,70,"%"],
  trade:["Fee per trade",0,100,25," hundredths of a token"],
  frame:["View angle",20,70,45,"°"], chassis:["View angle",20,70,45,"°"],

};
function explain(kind:string,t:number,p:number){
  const n=Math.round(t*9);
  switch(kind){
    case "traffic":return "Break-even at "+(100*p/(100-p)).toFixed(1)+"% extra mileage. The new total multiplies distance by emissions per mile.";
    case "budget":return "$"+((n+1)*100-p)+" left after the loss.";
    case "cash":return "Total rounding difference across these purchases: "+money((5*Math.round(n/5)-n)*p/100);


    case "formation":return "Outer performers move "+((3*p-53)/8).toFixed(1)+" stage units per count. The center moves 6.6 in the opposite direction.";
    case "route":return "At 10 drawing units per minute, travel takes "+(t?"47.8":"46.0")+" minutes. "+(p>=(t?47.8:46.0)?"Within shift.":"Over time.");
    case "diffusion":return "Each connection transfers "+p+"% of the concentration difference. Total mass remains 1.";
    case "park":return "The paper uses 0.70. With your threshold the score is "+(Math.abs((t?45:37)-p)/100).toFixed(2)+((t?45:37)>=p?" at or above target.":" below target.");
    case "trade":return "Cumulative fees: "+((1+Math.round(t*13))*p/100).toFixed(2)+" tokens";

    default:return "Rotate the view and separate the parts to inspect the corner joints.";
  }
}
function scene(kind:string,t:number,p:number):[ReactNode,string,string] {
  if(kind==="frame" || kind==="chassis") {
    const robot=kind==="chassis";
    return [<Frame p={p} t={t} robot={robot}/>, robot?"Pull the bumpers and corner modules away from the frame to see how they fit around the drive base.":"Separate the four rails to see where the ends meet. A small change in a rail’s length can shift the entire assembly.",Math.round(t*100)+"%"];
  }
  if(kind==="formation"){
    const beat=Math.round(t*8), u=beat/8;
    return [<><path d="M52 32H468V193H52Z" stroke={blue} fill="#102641"/>
      {range(7).map(i=>{
        const d=i-3, x=260+53*d, y=62+p*Math.abs(d);
        return <g key={i}><path d={"M"+x+" 115V"+y} stroke={pale} strokeDasharray="3 4"/>
          <circle cx={x} cy={115+(y-115)*u} r="15" fill={i===3?gold:blue}/>{label(x,121+(y-115)*u,String(i+1),ink)}</g>;
      })}{label(260,222,"Audience",gold)}</>,"Move through eight counts to turn a line into a V. In this example, each performer has the same eight counts to reach a different mark.","Count "+beat];
  }
  if(kind==="route"||kind==="diffusion"){
    const route=kind==="route", step=route?Math.round(t):Math.round(t*6);
    const nodes=[[58,122],[149,54],[157,161],[258,112],[337,51],[372,183],[461,119]];
    const edges=[[0,1],[0,2],[1,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6]];
    const path=step?[0,1,3,4,6]:[0,2,3,4,6];
    let mass=nodes.map((_,i)=>Number(i===0));
    for(let j=0;j<step;j++){
      const next=[...mass];
      for(const [a,b] of edges){const flow=(mass[a]-mass[b])*p/100;next[a]-=flow;next[b]+=flow}
      mass=next;
    }
    return [<>{edges.map(([a,b])=><polyline key={a+"-"+b} points={points([nodes[a],nodes[b]])} stroke="#607897" strokeWidth="3"/>)}
      {route&&<polyline points={points(path.map(i=>nodes[i]))} fill="none" stroke={gold} strokeWidth="5"/>}
      {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={route?([1,4].includes(i)?25:11):10+32*Math.sqrt(mass[i])} fill={route?[1,4].includes(i)?gold:blue:blue} opacity=".35"/><circle cx={x} cy={y} r="7" fill={route&&[1,4].includes(i)?gold:pale}/></g>)}
      {label(260,224,route?"Gold circles mark priority areas":"Circle size tracks concentration")}</>,
      route?"The longer path reaches both priority areas. Whether it fits a shift depends on the travel time along each road.":"Each step moves a fraction of the difference between neighboring locations along their shared connection. The total stays constant in this example.",route?["Short","Coverage"][step]:"Step "+step];
  }
  if(kind==="cash"){
    const n=Math.round(t*9),rounded=5*Math.round(n/5);
    return [<>{range(3).map(i=><g key={i}><circle cx={114+i*146} cy="98" r="53" fill={rounded===i*5?gold:"#263951"} stroke={gold} strokeWidth="2"/><circle cx={114+i*146} cy="98" r="46" fill="none" stroke="#907a49"/>{label(114+i*146,104,i*5+"¢",rounded===i*5?ink:pale)}</g>)}
      {label(260,199,money(2+n/100)+"   →   "+money(2+rounded/100))}</>,"Round the final cash total to the nearest five cents. A difference of one cent can flip the direction of rounding.",n+"¢"];
  }
  if(kind==="trade"){
    const values=[0,4,3,11,9,17,23,22,9,-3,4,8,16,12,18].map((v,i)=>v-i*p/100),n=Math.round(13*t)+1;
    const path=values.slice(0,n+1).map((v,i)=>[50+30*i,166-v*5]);
    return [<><path d="M50 166H470M260 26V196" stroke={blue} strokeDasharray="5 6"/>{label(150,220,"Backtest")}{label(370,220,"Later trades")}
      <polyline points={points(path)} fill="none" stroke={gold} strokeWidth="4"/><circle cx={50+30*n} cy={166-values[n]*5} r="7" fill={pale}/></>,"These sample trades show why I check the drop from an earlier peak as well as the final return. The dashed line separates the two periods.",values[n].toFixed(2)+" tokens"];
  }
  const park=kind==="park", traffic=kind==="traffic", n=Math.round(t*9)*100+100;
  const value=park?(t<.5?37:45):traffic?Math.round((100-p)*(1+t)):Math.round(100*p/n);
  const ref=park?p:traffic?100:100;
  return [<>{[ref,value].map((v,i)=><g key={i}>
    <text x="44" y={55+i*91} fill={pale} fontSize="18">{(park?["Target","Modeled protection"]:traffic?["Original emissions","With cleaner trips"]:["Available money","Share lost"])[i]}</text>
    <rect x="44" y={71+i*91} width="426" height="24" fill="#1c344f"/>
    <rect x="44" y={71+i*91} width={426*v/(traffic?180:100)} height="24" fill={i?gold:blue}/>
    <text x="470" y={55+i*91} fill={pale} fontSize="18" textAnchor="end">{park?(v/100).toFixed(2):v+"%"}</text>
  </g>)}</>,park?"Compare the two modeled scenarios with a threshold you choose. These rounded scores come from the IMMC scenario chart.":traffic?"Suppose emissions per mile fall by "+p+"%. Increase the distance traveled to see when the extra miles cancel that gain.":"Keep the loss fixed at $"+p+" and change the amount available. The same loss can take half a budget or just a small share.",park?(t<.5?"Staff":"Outage"):traffic?Math.round(t*100)+"%":"$"+n];
}

export function ProjectIllustration({slug}:{slug:string}){
  const entry=entries[slug];
  const [position,setPosition]=useState<number|null>(null);
  const [override,setOverride]=useState<number|null>(null);
  const [play,run]=useState(false);
  const limit:Record<string,number>={park:1,route:1,formation:8,diffusion:6,cash:9,budget:9,trade:13};
  const count=limit[entry?.[0]]??100;
  useEffect(()=>{
    if(!play)return;
    if((position??0)>=count){run(false);return}
    const id=setTimeout(()=>setPosition((position??0)+1),Math.min(1700,7000/count));
    return ()=>clearTimeout(id);
  },[play,count,position]);
  if(!entry) return null;
  const [kind,title,control,low,high]=entry;
  const max=count;
  const value=position??0;
  const config=controls[kind];
  const p=override??config?.[3]??0;
  const [drawing,caption,reading]=scene(kind,value/max,p);
  const choices: Record<string,string[]> = {
    voice:["Original","First model","Revision"], ewaste:["Idea","Outreach","Collection"],
    route:["Shorter path","More coverage"], park:["Fewer staff","Tech outage"],
    orbital:["Ground state","n = 1","n = 2"], cash:range(10).map(n=>n+"¢")
  };
  const options=choices[kind];
  return <section data-study={kind} className={styles.panel} aria-label={title}>
    <svg key={options?value:kind} className={styles.canvas} role="img" aria-label={title+" · "+reading} viewBox="0 0 520 244">
      <defs><pattern id={"grid-"+slug} width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" stroke="#799fc7" opacity=".14" fill="none"/>
      </pattern></defs>
      <rect width="520" height="244" fill={"url(#grid-"+slug+")"}/>
      {drawing}
    </svg>
    <div className={styles.copy}>
      <span className={styles.eyebrow}>{kind==="park"?"IMMC · Model results":kind==="orbital"?"Analytical solution":kind==="voice"?"ClaraVox · Test case":"Interactive illustration"}</span>
      <h2>{title}</h2>
      <p aria-live={options?"polite":"off"}>{caption}</p>
      <button className="my-3 underline underline-offset-4" onClick={()=>{if(value===max)setPosition(0);run(!play)}}>{play?"Pause":value===max?"Replay":"Play sequence"}</button>
      {options ? <div className={styles.steps} role="group" aria-label={control}>
        {options.map((option,i)=><button key={option} type="button" aria-pressed={value===i} onClick={()=>{run(false);setPosition(i)}}>{option}</button>)}
      </div> : <><label className={styles.control}>
        <span>{control} <output>{reading}</output></span>
        <input type="range" min={0} max={max} step={1} value={value} aria-label={control}
          aria-valuetext={reading} onChange={event=>{run(false);setPosition(event.currentTarget.valueAsNumber)}}/>
      </label>
      <div className={styles.ends}><span>{low}</span><span>{high}</span></div></>}
      {config&&<><label className={styles.control} style={{marginTop:"1rem"}}>
        <span>{config[0]} <output>{kind==="orbital"?(p?"On":"Off"):p+config[4]}</output></span>
        <input type="range" min={config[1]} max={config[2]} value={p} onChange={e=>setOverride(e.currentTarget.valueAsNumber)}/>
      </label><p aria-live="polite">{explain(kind,value/max,p)}</p></>}
    </div>
  </section>;
}

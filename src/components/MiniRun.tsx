"use client";
import {useState} from "react";
import {fleet,allocate,route,stops} from "./miniModels";
import s from "./MiniRun.module.css";

function Slider({title,value,set,min=0,max=100,unit="%",step=1}:{title:string;value:number;set:(v:number)=>void;min?:number;max?:number;unit?:string;step?:number}){
 return <label><output>{value}{unit}</output>{title}<input type="range" aria-label={title} aria-valuetext={value+unit} min={min} max={max} step={step} value={value} onChange={e=>set(+e.target.value)}/></label>
}
const start={electric:60,automated:70,turnover:4.5,extra:20};
const fixed=fleet({...start,electric:10,automated:0,extra:0});
const pct=(x:number)=>(100*x).toFixed(1)+"%";

export function Boston(){
 const [p,change]=useState(start),[i,year]=useState(30);
 const run=fleet(p),now=run[i],base=fixed[i];
 const top=Math.ceil(Math.max(...[...run,...fixed].map(d=>d.tonnes))/5)*5;
 const y=(v:number)=>215-188*v/top;
 const total=run.slice(1,i+1).reduce((sum,d,j)=>sum+fixed[j+1].tonnes-d.tonnes,0);
 return <section className={s.lab}>
 <small>Boston　/　2025–2055</small>
 <h2>Can extra driving cancel out cleaner cars?</h2>
 <p>Try the same mix of new cars twice. First leave travel unchanged, then let automated cars drive more miles. Watch where the two emissions curves meet.</p>
 <div className={s.grid}><div>
 <Slider title="New sales that are electric" value={p.electric} set={electric=>change({...p,electric})}/>
 <Slider title="New sales that are automated" value={p.automated} set={automated=>change({...p,automated})}/>
 <Slider title="Extra miles per automated car" value={p.extra} set={extra=>change({...p,extra})}/>
 <Slider title="Fleet replaced each year" value={p.turnover} min={1} max={12} step={.5} set={turnover=>change({...p,turnover})}/>
 <button onClick={()=>change({...p,extra:0})}>No extra miles</button>
 <button onClick={()=>change({...p,extra:80})}>80% more miles</button>
 <button onClick={()=>{change(start);year(30)}}>Reset</button>
 </div><div>
 <strong>{now.tonnes.toFixed(2)} tonnes of PM₂.₅ in {now.year}</strong>
 <small>Dashed reference · {base.tonnes.toFixed(2)} tonnes</small>
 <svg viewBox="0 0 470 250" role="img" aria-label="Annual traffic PM2.5 emissions in metric tonnes">
 {[0,.5,1].map(m=><g key={m}><text x="34" y={y(top*m)+5} textAnchor="end">{top*m}</text><path stroke="currentColor" opacity=".2" d={"M43 "+y(top*m)+"H448"}/></g>)}
 {[fixed,run].map((series,k)=><polyline key={k} fill="none" stroke={k?"var(--blue)":"currentColor"} strokeDasharray={k?undefined:"5 6"} strokeWidth={k?3:2} points={series.map((d,j)=>(43+j*13.5)+","+y(d.tonnes)).join(" ")}/>)}
 <path d={"M"+(43+13.5*i)+" 18V215"} stroke="currentColor" opacity=".4"/>
 <circle cx={43+13.5*i} cy={y(now.tonnes)} r="5" fill="var(--blue)"/>
 <text x="43" y="239">2025</text><text x="222" y="239">2040</text><text x="448" y="239" textAnchor="end">2055</text></svg>
 <Slider title="Inspect year" min={2025} max={2055} value={now.year} set={v=>year(v-2025)} unit=""/>
 <p aria-live="polite">{pct(now.z)} of cars are electric and {pct(now.av)} are automated. {i>0&&<>From 2026 through {now.year}, this run produces <b>{Math.abs(total).toFixed(1)} tonnes {total>0?"less":"more"}</b> than the reference.</>}</p>
 </div></div>
 <details><summary>What does this run calculate?</summary>
 Each year a fraction of the fleet retires. New sales replace it at the shares you choose. Electric cars can also be automated. Hybrid sales take up to 20% of new sales, subject to remaining space. The reference keeps electric sales at 10%, annual turnover at 4.5% and automation at zero. Both runs start with the same 2025 fleet.
 <br/><br/>I adapted the non-spatial model’s fleet update and mileage growth. This version fixes emission factors for exhaust, tires and brakes, and applies extra mileage to the automated share independently of fuel type. It skips policy costs, traffic routing and atmospheric transport. The output is emitted mass, distinct from the ZIP-code concentrations in the paper.<br/>
 <a href="https://github.com/TanayMangal/AV-Non-Spacial-Modeling">See the full Boston model</a></details>
 </section>
}

const normal=[9,6,100,50];
export function Etosha(){
 const [p,change]=useState(normal);
 const [teams,air,up,priority]=p;
 const run=allocate(teams,air,up,priority);
 const baseline=allocate(9,6,100,priority);
 return <section className={s.lab}><small>Etosha　/　Resource allocation</small>
 <h2>Where should the next patrol go?</h2>
 <p>Give three example zones a shared pool of teams and drone flights. Each change tries every possible split and keeps the one with the highest weighted protection score.</p>
 <div className={s.grid}><div>
 {["Patrol teams","Drone flights","Equipment uptime","Zone A priority"].map((title,i)=><Slider key={title} title={title} value={p[i]} min={i===3?10:0} max={[18,15,100,90][i]} unit={i<2?"":"%"} set={v=>change(p.map((x,j)=>i===j?v:x))}/>)}
 <button onClick={()=>change([5,6,100,priority])}>Staff shortage</button>
 <button onClick={()=>change([9,6,0,priority])}>Equipment outage</button>
 <button onClick={()=>change(normal)}>Reset</button></div>
 <div><strong aria-live="polite">{run.best.toFixed(3)} weighted protection</strong>
 <small>{run.tested.toLocaleString("en-US")} allocations tested · {baseline.best.toFixed(3)} at default resources</small><hr/>
 {run.rows.map((r,i)=><div key={i}><output>{r.score.toFixed(3)}</output><b>Zone {"ABC"[i]}</b> · {pct(r.weight)} weight<br/>
 <small>Teams {r.teams}　/　Flights {up?r.flights:0}</small><div className={s.bar}><div style={{width:pct(r.score)}}/></div></div>)}
 <small>{up===0?"All flights grounded. ":""}The paper’s park-wide target was 0.70. These three zones are a smaller experiment.</small></div></div>
 <details><summary>How does a zone earn its score?</summary>
 I used the protection equation from Model 2. Patrol effort carries an exponent of 0.6 and technology effort 0.4. Each team contributes eight hours and each flight two hours. Uptime scales flights and cameras. Zones A, B and C have 4, 12 and 8 units of camera effort and structural benefits of 0.2, 0.4 and 0.1. B and C split the remaining priority 60/40. These are illustrative inputs. The full study also accounts for seasons and uncertainty.<br/>
 <a href="https://github.com/TanayMangal/Etosha-National-Park/blob/main/model2/m5_stage2.py">Read the zone equation in Python</a></details>
 </section>
}

export function Patrol(){
 const [hours,h]=useState(6),[speed,v]=useState(25),[risk,w]=useState(65);
 const r=route(hours,speed,risk);
 return <section className={s.lab}><small>Etosha　/　Patrol routing</small>
 <h2>Which stops fit into one shift?</h2><p>A patrol has to get back to camp. Shorten its shift or give habitat quality more weight and see which stops drop out.</p>
 <div className={s.grid}><div>
 <Slider title="Shift" value={hours} set={h} min={2} max={12} unit=" h" step={.5}/>
 <Slider title="Travel speed" value={speed} set={v} min={10} max={50} unit=" km/h"/>
 <Slider title="Risk weight" value={risk} set={w}/><small>Habitat weight {100-risk}%</small><br/>
 <button onClick={()=>{h(6);v(25);w(65)}}>Reset</button></div>
 <div><strong>{r.score.toFixed(1)} points · {r.time.toFixed(2)} h</strong>
 <svg viewBox="0 0 450 255" role="img" aria-label="Best round trip on an illustrative network">
 <polyline fill="none" stroke="var(--blue)" strokeWidth="3" points={r.path.map(i=>stops[i].join(",")).join(" ")}/>
 {stops.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="16" fill="var(--surface-navy)" strokeWidth="2" stroke={r.path.includes(i)?"var(--blue)":"var(--border-muted)"}/><text x={x} y={y+5} textAnchor="middle">{i||"C"}</text><text x={x} y={y+35} textAnchor="middle">{i?r.values[i].toFixed(1):"Camp"}</text></g>)}</svg>
 <p aria-live="polite">{r.score?r.path.map(i=>i||"Camp").join(" → "):"No stop fits this shift."}</p><small>{r.tested} feasible sequences including staying at camp</small></div></div>
 <details><summary>How does this compare to the paper?</summary>Each stop takes 20 minutes. The solver compares all feasible round trips on a fictional six-stop network, counting each stop once. It adds the weighted risk and habitat scores and breaks ties by travel time. The paper uses road data and several camps.</details></section>
}
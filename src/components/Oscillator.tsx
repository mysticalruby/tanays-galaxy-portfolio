"use client";
import {useState,useMemo} from "react";
import {Sequence,ramp} from "./Sequence";

// Linear hats on [-8,8]. Count negative LDL pivots of H - E M.
// Integrate the quadratic potential times each pair of hats analytically.
function level(n:number,N:number){
 const h=16/N;
 function below(E:number){
  let pivot=1,count=0;
  for(let i=1;i<N;i++){
   const x=-8+i*h;
   const diag=1/h+h*x*x/3+h**3/30-E*2*h/3;
   const off=-.5/h+h*(x-h/2)**2/12+h**3/240-E*h/6;
   pivot=diag-(i===1?0:off*off/pivot);
   if(Math.abs(pivot)<1e-14)pivot=-1e-14;
   if(pivot<0)count++;
  }
  return count;
 }
 let lo=0,hi=20;
 for(let j=0;j<48;j++){
  const m=(lo+hi)/2;
  if(below(m)>n)hi=m;else lo=m;
 }
 return (lo+hi)/2;
}

export function Oscillator(){
 const [n,pick]=useState(5);
 const exact=n+.5;
 const energies=useMemo(()=>Array.from({length:281},(_,i)=>level(n,20+i)),[n]);
 return <article className="space-y-12 text-lg leading-8">
 <header className="max-w-3xl"><p className="text-blue">WPI · Preliminary exercise</p>
 <h1 className="my-5 text-4xl sm:text-6xl">The quantum harmonic oscillator</h1>
 <p>Before I started research with Professor Ram-Mohan, I wanted to check my finite element code against a problem I could solve on paper. The sixth energy level gave me a useful test. I knew the answer should be 5.5. How close could I get?</p></header>
 <label className="block">Choose an energy level　<select className="bg-surface-navy p-2" value={n} onChange={e=>pick(+e.target.value)}>
 {Array.from({length:6},(_,i)=><option key={i} value={i}>n = {i} · E = {i+.5}</option>)}</select></label>
 <Sequence key={n} title="Watch the error shrink" steps={[
 ["Divide the interval","I split the interval from −8 to 8 into small elements. Each straight segment connects two neighboring values of the wavefunction."],
 ["Solve for energy","The element integrals give two matrices, H and M. The browser solves Hc = EMc for the energy level you picked."],
 ["Refine the mesh","Watch the gap between the computed energy and n + ½. A finer mesh gives the straight segments more freedom to follow the curve."]
 ]} note="Live linear FEM calculation in oscillator units. The lower plot traces the energy error as the mesh changes." draw={t=>{
 const N=20+Math.round(80*ramp(t,1,2)+200*ramp(t,2,3));
 const E=energies[N-20];
 const data=Array.from({length:57},(_,i)=>20+i*5).filter(v=>v<N).concat(N);
 const y=(v:number)=>Math.min(346,212-31*Math.log10(Math.max(1e-6,v-exact)));
 return <>
 <text x="40" y="44">Exact energy</text><text x="305" y="44">Linear FEM · N = {N}</text>
 <g fontSize="37"><text x="40" y="95">{exact.toFixed(6)}</text><text x="305" y="95" fill="#a9c7ff">{E.toFixed(6)}</text></g>
 <path stroke="#90a1b9" d="M40 135H560"/>
 {Array.from({length:N+1},(_,i)=><path key={i} stroke="#92c5ff" d={"M"+(40+520*i/N)+" 127v16"}/>)}
 <text x="40" y="183">Absolute error · {(E-exact).toFixed(6)}</text>
 {[0,1,2,3,4].map(j=><g key={j}><path d={"M92 "+(212+j*31)+"H560"} stroke="#415065"/><text x="84" y={218+j*31} textAnchor="end">{10**-j}</text></g>)}
 <polyline points={data.map(v=>(92+(v-20)*468/280)+","+y(energies[v-20])).join(" ")} stroke="#80ecd7" strokeWidth="3" fill="none"/>
 <circle cx={92+(N-20)*468/280} cy={y(E)} r="6" fill="#80ecd7"/>
 <text x="90" y="377">20</text><text x="300" y="377">Elements</text><text x="530" y="377">300</text>
 </>}}/>
 <section className="grid gap-10 border-t border-border-muted pt-10 md:grid-cols-2">
 <div><h2 className="mb-5 text-3xl">My sixth-level results</h2><p>I also tried cubic Hermite elements. They let me specify the slope at each node as well as the value. My cubic run came closer to 5.5 with fewer elements. The two methods use different numbers of unknowns per node.</p></div>
 <table className="w-full text-left text-sm sm:text-base"><thead><tr><th>Basis</th><th>Elements</th><th>Energy</th><th>Error</th></tr></thead><tbody>
 <tr className="border-t border-border-muted"><td>Linear</td><td>300</td><td>5.505417</td><td>0.005417</td></tr>
 <tr className="border-t border-border-muted"><td>Cubic</td><td>60</td><td>5.500021</td><td>0.000021</td></tr></tbody></table></section>
 <section className="grid gap-10 border-t border-border-muted py-10 md:grid-cols-[1fr_1.6fr]"><div><h2 className="mb-5 text-3xl">Quintic Hermite elements</h2>
 <p>I wrote up the higher-order version separately. The report covers the quintic basis. The table above compares my earlier linear and cubic runs.</p>
 <a className="mt-5 inline-block text-blue underline" href="/quantum-harmonic-oscillator-quintic-hermite.pdf">Open the report (PDF)</a></div>
 <iframe title="Quintic Hermite report" loading="lazy" className="w-full h-[65vh] border border-border-muted" src="/quantum-harmonic-oscillator-quintic-hermite.pdf#view=FitH"/></section>
 </article>
}
"use client";
import {useState} from "react";
// Week 2, Eq. 15. Solve the tridiagonal linear FEM system (K - k² M)u = f.
// The two boundary values stay zero. This is the direct check of the spectral sum.
function errorCurve(source:number,n:number) {
  const length = 10, k = 0.5;
  const h = length / n;
  const off = -1 / h - k * k * h / 6;
  const diag = Array<number>(n + 1).fill(2 / h - k * k * 2 * h / 3);
  const u = Array<number>(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    u[i] = Math.max(0, 1 - Math.abs(i - source / h));
    if (i > 1) {
      diag[i] -= off * off / diag[i - 1];
      u[i] -= off * u[i - 1] / diag[i - 1];
    }
  }
  for (let i = n - 1; i > 0; i--) {
    u[i] = (u[i] - off * u[i + 1]) / diag[i];
  }

  return Array.from({ length: 401 }, (_, j) => {
    const x = length * j / 400;
    const i = Math.min(n - 1, Math.floor(x / h));
    const t = x / h - i;
    const approx = u[i] * (1 - t) + u[i + 1] * t;
    const exact = Math.sin(k * Math.min(x, source)) * Math.sin(k * (length - Math.max(x, source)))
      / (k * Math.sin(k * length));
    return {x,approx,exact,error:Math.abs(approx-exact)};
  });
}

export function HelmholtzError(){
 const [source,move]=useState(3),[n,mesh]=useState(64),[gap,show]=useState(true);
 const samples=errorCurve(source,n),peak=Math.max(...samples.map(d=>d.error));
 return <figure className="min-w-0">
 <svg className="w-full rounded-lg bg-[#10192b]" viewBox="0 0 600 300" aria-label="Helmholtz solution on the interval zero to ten" role="img">
 <path d={gap?"M40 250H560":"M40 150H560"} stroke="#92a5bd"/>
 <path d={"M"+(40+52*source)+" 50V250"} stroke="#fff" strokeDasharray="4 6"/>
 {(gap?["error"] as const:["exact","approx"] as const).map(key=><polyline key={key} fill="none" stroke={key==="exact"?"#ffca74":"#81d2ff"} strokeWidth="3" strokeDasharray={key==="approx"?"7 5":undefined} points={samples.map(d=>(40+52*d.x)+","+(gap?250-192*d.error/peak:150-44*d[key])).join(" ")}/>)}
 <g fill="white" fontSize="19"><text x="40" y="32">{gap?"Peak absolute error "+peak.toFixed(5):"Exact (gold) and linear FEM (dashed)"}</text><text x="40" y="280">0</text><text x="270" y="280">x = {source}</text><text x="545" y="280">10</text></g></svg>
 <label className="block mt-3">Source position {source}<input className="w-full" type="range" min=".5" max="9.5" step=".1" value={source} onChange={e=>move(+e.target.value)}/></label>
 <div className="flex flex-wrap gap-4"><select aria-label="Mesh size" className="p-2 bg-surface-navy" value={n} onChange={e=>mesh(+e.target.value)}>{[16,32,64,128].map(v=><option key={v} value={v}>{v} elements</option>)}</select>
 <button className="underline text-blue" onClick={()=>show(!gap)}>{gap?"Compare solutions":"Show error"}</button></div>
 <figcaption className="text-sm mt-3">The dashed vertical line marks the source. The error plot rescales to the largest sampled gap on each run.</figcaption></figure>
}
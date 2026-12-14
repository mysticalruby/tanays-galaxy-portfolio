// Reduced, deterministic experiments. No park coordinates or live data.
export type Fleet = {electric:number; automated:number; turnover:number; extra:number};

// TanayMangal/AV-Non-Spacial-Modeling: scripts/fleet_model.R,
// scripts/acc2_branches.R and config/params.R. Fixed g/km factors here.
export function fleet(p:Fleet){
  let z=.049204/1.35, hybrid=.09611, av=0, growth=1;
  const r=p.turnover/100;
  return Array.from({length:31},(_,year)=>{
    if(year){
      z+=(p.electric/100-z)*r;
      hybrid+=(Math.min(.20,1-p.electric/100)-hybrid)*r;
      av+=(p.automated/100-av)*r;
      growth*=1+.034*Math.exp(-.10*year);
    }
    const ice=Math.max(0,1-z-hybrid);
    const gramsPerKm=(ice*.0055703+hybrid*.003943+1.35*z*.0019083)/(1+.35*z);
    const miles=3.043e9*growth*(1+av*p.extra/100);
    return {year:2025+year,z,hybrid,av,miles,tonnes:miles*1.609344*gramsPerKm/1e6};
  });
}

// TanayMangal/Etosha-National-Park: model2/m5_stage2.py::_zone_protection
// and model2/params.py. Use illustrative zones and exhaustively enumerate
// integer deployments in place of the full stochastic optimization.
export function protection(hours:number,drone:number,camera:number,structure:number){
  return 1-Math.exp(-((.04*hours)**.6)*(.06*drone+.025*camera+.10)**.4-.10*structure);
}
export function allocate(teams:number,flights:number,uptime:number,priority:number){
  const weights=[priority/100,(100-priority)*.006,(100-priority)*.004];
  const zones=[0,1,2].map(i=>Array.from({length:teams+1},(_,a)=>
    Array.from({length:flights+1},(_,b)=>protection(a*8,b*2*uptime/100,[4,12,8][i]*uptime/100,[.2,.4,.1][i]))));
  let best=-1, tested=0, rows:{teams:number;flights:number;score:number;weight:number}[]=[];
  for(let a=0;a<=teams;a++)for(let b=0;b<=teams-a;b++)
    for(let d=0;d<=flights;d++)for(let e=0;e<=flights-d;e++){
      tested++;
      const staff=[a,b,teams-a-b], air=[d,e,flights-d-e];
      const score=weights.reduce((sum,w,i)=>sum+w*zones[i][staff[i]][air[i]],0);
      if(score>best){
        best=score;
        rows=weights.map((weight,i)=>({teams:staff[i],flights:air[i],score:zones[i][staff[i]][air[i]],weight}));
      }
    }
  return {best,rows,tested};
}

// Fictional, complete network. Distances are in km. Each stop takes 20 min.
export const stops=[[48,134],[106,47],[200,96],[301,42],[403,110],[333,205],[184,212]];
export function route(hours:number,speed:number,risk:number){
  const values=stops.map((_,i)=>[0,8,2,6,10,3,4][i]*risk/100+[0,1,7,3,5,9,4][i]*(1-risk/100));
  let best={path:[0,0],time:0,score:0},tested=0;
  function travel(a:number,b:number){return Math.hypot(stops[a][0]-stops[b][0],stops[a][1]-stops[b][1])/5/speed}
  function visit(path:number[],time:number,score:number){
    const last=path[path.length-1],total=time+travel(last,0);
    if(total>hours)return;
    tested++;
    if(score>best.score+1e-8||(Math.abs(score-best.score)<1e-8&&total<best.time))best={path:[...path,0],time:total,score};
    for(let i=1;i<stops.length;i++)if(!path.includes(i))visit([...path,i],time+travel(last,i)+1/3,score+values[i]);
  }
  visit([0],0,0);
  return {...best,tested,values};
}

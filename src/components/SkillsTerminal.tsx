"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { getProjectBySlug, skillCategories } from "@/lib/content";
import css from "./SkillOrbit.module.css";

const colors = ["#7ce8ff","#52c9ff","#67a9ff","#88aaff","#af9fff","#94ceff","#76bbfa","#75e5ee","#7bc5ff"];
const names = ["AI", "Code", "Math", "Data", "Networks", "Spatial", "Design", "Devices", "Research"];
function xy(angle:number, radius:number) {
  const round = (v:number) => Math.round(v*100)/100;
  return [round(210+radius*Math.sin(angle)),round(210-radius*Math.cos(angle))];
}
function wedge(i:number,n:number) {
  const a=(i-.48)*2*Math.PI/n, b=(i+.48)*2*Math.PI/n;
  return ["M",...xy(a,196),"A 196 196 0 0 1",...xy(b,196),"L",...xy(b,101),"A 101 101 0 0 0",...xy(a,101),"Z"].join(" ");
}
const hint="Choose a sector or enter a number. Type help for commands.";
export function SkillsTerminal(){
  const [cat,setCat]=useState(-1);
  const [skill,setSkill]=useState(-1);
  const [hover,setHover]=useState(-1);
  const [cmd,setCmd]=useState("");
  const [notice,setNotice]=useState(hint);
  const [cleared,setCleared]=useState(false);
  const [cursor,setCursor]=useState(-1);
  const input=useRef<HTMLInputElement>(null);
  const category=skillCategories[cat];
  const selected=category?.skills[skill];
  const rows: Array<(typeof skillCategories)[number] | (typeof skillCategories)[number]["skills"][number]> = category?.skills ?? skillCategories;
  const links=(selected?.projectSlugs??[]).flatMap(id=>{
    const project=getProjectBySlug(id);
    return project?[project]:[];
  });
  const color=(i:number)=>colors[cat<0?i:(cat+i)%colors.length];
  function reset(){
    setCleared(false);setCursor(-1);setHover(-1);setNotice(hint);setCmd("");
  }
  function back(){
    reset();
    if(selected)setSkill(-1);
    else setCat(-1);
  }
  function choose(i:number){
    reset();
    if(!category)setCat(i);
    else { setSkill(i); if(window.innerWidth<760) input.current?.closest("section")?.scrollIntoView({block:"start"}); }
  }
  function run(){
    const value=cmd.toLowerCase().trim();
    reset();
    if(value==="help")setNotice("1–"+rows.length+" or open # · back · ls · skills (home) · clear · ↑ ↓ then Enter");
    else if(value==="clear")setCleared(true);
    else if(value==="back")back();
    else if(["skills","close","home"].includes(value)){setCat(-1);setSkill(-1)}
    else if(["ls","list"].includes(value))setSkill(-1);
    else {
      const q=value.replace(/^open\s+/,"");
      const i=!q ? cursor : /^\d+$/.test(q)?Number(q)-1:rows.findIndex(row=>row.name.toLowerCase().startsWith(q));
      if(i>=0 && i<rows.length)choose(i);
      else setNotice("Choose a number from 1 to "+rows.length+" or type help.");
    }
  }
  const origin = category ? xy(cat*2*Math.PI/skillCategories.length,146) : [210,210];
  const active=hover>=0?hover:cursor>=0?cursor:skill;
  return <div className={css.deck} onKeyDown={e=>{if(e.key==="Escape"){back();input.current?.focus()}}}>
    <section className={css.terminal} aria-label="Skills terminal">
      <div className={css.bar}>
        <span>tanay@galaxy ~ / skills</span>
        <button type="button" disabled={!category} onClick={back}>← back</button>
      </div>
      <div key={selected?.id??category?.id??"root"} className={css.lines} data-lenis-prevent>
        <div aria-live="polite"><h2>{selected?.name??category?.name??"Skill categories"}</h2></div>
        {!cleared && (selected ? <>
          <p>{selected.meaning}</p>
          <h3>Projects using this skill</h3>
          {links.map(p=><Link key={p.slug} href={"/experience/"+p.slug}>{p.title} ↗</Link>)}
          <button className={css.return} onClick={back}>← All skills in {category.name}</button>
        </>:rows.map((row,i)=><button type="button" key={row.id}
            className={css.row} data-lit={active===i} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(-1)}
            onFocus={()=>setHover(i)} onBlur={()=>setHover(-1)} onClick={()=>choose(i)}>
            <span style={{color:color(i)}}>{String(i+1).padStart(2,"0")}</span>
            <span>{row.name}</span>
            <span>{"skills" in row?row.skills.length:"↗"}</span>
          </button>))}
      </div>
      <p role="status" className={css.note}>{cleared?"Type ls to restore the list.":notice}</p>
      <form onSubmit={e=>{e.preventDefault();run()}}>
        <label htmlFor="skills-cmd">~ $</label>
        <input ref={input} id="skills-cmd" value={cmd} aria-label="Skill command" placeholder="help" spellCheck={false} autoComplete="off"
          onChange={e=>setCmd(e.target.value)} onKeyDown={e=>{
            if(e.key==="ArrowDown"||e.key==="ArrowUp"){
              e.preventDefault();setCleared(false);setSkill(-1);setHover(-1);
              setCursor(i=>e.key==="ArrowDown"?(i+1)%rows.length:i<=0?rows.length-1:i-1);
            }
          }}/>
        <button type="submit" aria-label="Run command">Enter ↵</button>
      </form>
    </section>
    <section className={css.map} aria-label="Skill wheel">
      <div className={css.ring}><svg viewBox="0 0 420 420" role="group" aria-label={category?.name??"Skill categories"}>
        <circle cx="210" cy="210" r="206" stroke="#3b5375" strokeDasharray="1 5" fill="none"/>
        <g key={category?.id??"root"} className={css.zoom} style={{transformOrigin:origin[0]+"px "+origin[1]+"px"}}>
          {rows.map((row,i)=>{
            const angle=i*2*Math.PI/rows.length;
            const [x,y]=xy(angle,146);
            const lit=i===active;
            return <g key={row.id} role="button" tabIndex={0} aria-label={row.name} className={css.slice}
              onFocus={()=>setHover(i)} onBlur={()=>setHover(-1)}
              onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(-1)}
              onClick={()=>choose(i)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose(i)}}}>
              <path d={wedge(i,rows.length)} fill={color(i)} fillOpacity={lit ? .44 : .12} stroke={color(i)}/>
              <text x={x} y={y-(category?0:8)} fill={color(i)} fontSize="19">{String(i+1).padStart(2,"0")}</text>
              {!category&&<text x={x} y={y+12} fill="#f5faff" fontSize="13">{names[i]}</text>}
              <title>{row.name}</title>
            </g>;
          })}
        </g>
      </svg>
      <button className={css.core} type="button" onClick={category?back:()=>input.current?.focus()}>
        <span>{category?"← BACK":"SKILLS"}</span>
        {rows[active]?.name??category?.name??"Choose a field"}
      </button>
      </div>
      {category && <div className={css.key}>{rows.map((row,i)=><button key={row.id} onClick={()=>choose(i)}><span style={{color:color(i)}}>{i+1}</span> {row.name}</button>)}</div>}
    </section>
  </div>;
}

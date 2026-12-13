"use client";
import {useState} from "react";
import ui from "./Lab.module.css";

const steps=[
 ["Record","Browser","The browser records a short clip. The server checks for silence and processes up to 30 seconds of audio."],
 ["Transcribe","Whisper","Our fine-tuned speech model returns several possible transcripts. The server keeps candidate sentences and their scores."],
 ["Edit","Flan-T5","The grammar model proposes edits for each candidate. Training it on conversation pairs introduced an unexpected habit of answering questions."],
 ["Check","Meaning","The backend ranks combined candidates and compares the leading correction with the original transcript. A check flags changes in meaning."],
 ["Review","Speaker","The interface marks uncertain words. The speaker can request alternatives from that part of the recording before playback."]
];
const examples=[
 ["Is the pharmacy open?","Yes, the pharmacy is open.","Is the pharmacy open?","An answer would imply knowledge the speaker never supplied."],
 ["want go park","I want go the park.","I want to go to the park.","Here adding a subject and connecting words makes the request easier to follow."]
];
export function ClaraLab(){
 const [step,set]=useState(2),[example,pick]=useState(0),[show,open]=useState(false);
 const [raw,early,final,why]=examples[example];
 return <section className={ui.lab} aria-label="ClaraVox interactive architecture">
  <div className={ui.full}>
   <small>ARTICULATE → ClaraVox</small>
   <h2>What happens between speaking and playback?</h2>
   <div className={ui.flow}>{steps.map(([name,layer],i)=><button key={name} aria-pressed={step===i} onClick={()=>set(i)}>
    <span>0{i+1} / {layer}</span>{name}</button>)}</div>
   <div className={ui.example} aria-live="polite"><small>{step===0||step===4?"Web interface":"Hugging Face · process_audio"}</small>
     <strong>{steps[step][0]}</strong><p>{steps[step][2]}</p></div>
  </div>
  <div className={ui.controls}>
    <h3>Try a test sentence</h3>
    <div className={ui.buttons}>{["Question","Request"].map((x,i)=><button key={x} aria-pressed={i===example} onClick={()=>pick(i)}>{x}</button>)}</div>
    <p>These examples come from our written checks. Switch to the live app below for microphone input.</p>
    <a className="text-blue underline" href="https://github.com/TanayMangal/ClaraVox/blob/main/backend/app.py">Inspect the backend code ↗</a>
  </div>
  <div className={ui.controls} aria-live="polite">
    <div><small>Input</small><p>{raw}</p></div>
    <div><small>Early grammar model</small><p>{early}</p></div>
    <div><small>Revised grammar model</small><p>{final}</p></div><p>{why}</p>
  </div>
  <div className={ui.full}>
   <div className={ui.buttons}><button aria-expanded={show} onClick={()=>open(!show)}>{show?"Close live app":"Load live ClaraVox"}</button>
     <a href="https://claravox-zeta.vercel.app/" target="_blank" rel="noreferrer">Open in a new tab ↗</a>
     <a href="https://www.youtube.com/watch?v=r26ZvZLGRdQ" target="_blank" rel="noreferrer">Watch demo · 2:42</a>
   </div>
   <p className="mt-3">Recording sends audio to the app’s server. Use a non-sensitive phrase. If your browser blocks the embedded microphone, open the app in a new tab.</p>
   {show&&<iframe src="https://claravox-zeta.vercel.app/" title="Live ClaraVox speech application" allow="microphone" referrerPolicy="no-referrer"/>}
  </div>
 </section>
}

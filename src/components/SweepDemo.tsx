"use client";

import { useEffect, useState } from "react";

const visits = [[1, 6], [2, 5], [3, 4], [6, 1], [5, 2], [4, 3]];
const notes = [
  "Two firefighters enter from opposite ends. Each room needs one check from A and one from B.",
  "A starts in room 1. B starts in room 6. A colored initial records a check.",
  "The two firefighters move toward the middle of the building.",
  "Every room has been visited once. Six independent checks are still missing.",
  "They switch rows. B checks room 1 and A checks room 6.",
  "The model tracks who visited each room, so a repeat visit by the same person cannot count twice.",
  "All six rooms now have both initials. That completes the fixed-time example.",
  "Now compare two possible next stops. Each search takes three seconds. Room 2 is faster to reach.",
  "Smoke doubles the travel time to room 2. Room 5 now takes less total time, even though the floor plan hasn’t changed.",
];
const last = notes.length - 1;
const colors = ["#f4bb61", "#65dce7"];
const button = "min-h-11 border border-border-muted px-3 text-sm enabled:hover:border-gold disabled:opacity-40";

export function SweepDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step + 1 === last) setPlaying(false);
      setStep(step + 1);
    }, step === 7 ? 6000 : 4400);
    return () => window.clearTimeout(timer);
  }, [step, playing]);

  function seek(n: number) {
    setPlaying(false);
    setStep(n);
  }

  return (
    <figure aria-label="Interactive building search example" className="mx-auto max-w-3xl">
      <svg viewBox="0 0 540 300" role="img" aria-label={notes[step]}
        className="block w-full bg-[#0b101d] font-mono" fill="#f4f6fb" textAnchor="middle">
        {step < 7 ? (
          <>
            <text x="270" y="29" fontSize="16">{step * 2} / 12 checks</text>
            <path d="M32 150H508 M112 80V220 M270 80V220 M428 80V220" stroke="#748399" strokeWidth="3"/>
            {[1, 2, 3, 4, 5, 6].map(n => {
              const x = 112 + ((n - 1) % 3) * 158;
              const y = n < 4 ? 78 : 222;
              return (
                <g key={n} transform={`translate(${x} ${y})`}>
                  <rect x="-59" y="-33" width="118" height="66" rx="6" fill="#182438" stroke="#617088"/>
                  <text y="-6" fontSize="17">Room {n}</text>
                  {colors.map((color, k) => {
                    const done = visits.slice(0, step).some(pair => pair[k] === n);
                    return <text key={k} x={k ? 19 : -19} y="20" fontSize="19" fill={color}>{done ? "AB"[k] : "·"}</text>;
                  })}
                </g>
              );
            })}
            {colors.map((color,k) => {
              const room = visits[step - 1]?.[k];
              const x = room ? 112 + ((room - 1) % 3) * 158 : k ? 508 : 32;
              const y = room ? room < 4 ? 132 : 168 : 150;
              return (
                <g key={k} className="motion-safe:transition-transform motion-safe:duration-700"
                  style={{ transform: `translate(${x}px, ${y}px)` }}>
                  <circle r="15" fill={color}/>
                  <text y="6" fontSize="18" fill="#070a12">{"AB"[k]}</text>
                </g>
              );
            })}
            <text x="270" y="284" fontSize="15">A and B · two independent checks per room</text>
          </>
        ) : (
          <>
            <text x="270" y="38" fontSize="19">{step === 7 ? "Before smoke spreads" : "After smoke spreads"}</text>
            {[step === 7 ? 4 : 8, 6].map((travel,k) => (
              <g key={k} transform={`translate(0 ${98 + 90*k})`}>
                <text x="68" y="6" fontSize="18">Room {k ? 5 : 2}</text>
                <rect x="130" y="-16" width={travel*24} height="32" fill={colors[k]}
                  className="motion-safe:transition-all motion-safe:duration-700"/>
                <rect x={130+travel*24} y="-16" width="72" height="32" fill="#abb8cd"
                  className="motion-safe:transition-all motion-safe:duration-700"/>
                <text x="462" y="6" fontSize="20">{travel+3} s</text>
                <text x="270" y="40" fontSize="16">{travel} s travel + 3 s search</text>
              </g>
            ))}
            <text x="270" y="275" fontSize="17">Faster stop · Room {step === 7 ? 2 : 5}</text>
          </>
        )}
      </svg>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <button type="button" className={button + " text-gold"} onClick={() => {
          if (step === last) setStep(0);
          setPlaying(!playing);
        }}>{playing ? "Pause" : step === last ? "Replay" : "Play"}</button>
        <button type="button" className={button} disabled={!step} onClick={() => seek(step-1)}>Back</button>
        <button type="button" className={button} disabled={step === last} onClick={() => seek(step+1)}>Next</button>
        <span className="ml-auto text-sm text-text-muted">{step+1} / {notes.length}</span>
      </div>
      <figcaption>
        <p aria-live="polite" className="min-h-24 leading-7">{notes[step]}</p>
        <p className="text-sm text-text-muted">Illustrative routes and times. The full simulation also accounts for hazard exposure.</p>
      </figcaption>
    </figure>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import styles from "./FeaturedWork.module.css";

type Feature = { href: string; title: string; kind: string; result: string; img: string; alt: string };

const FEATURES: Feature[] = [
  {
    href: "/experience/frc-team-190",
    title: "FRC Team 190",
    kind: "Mechanical design",
    result: "I designed our first robot’s climber and the drive bases and bumpers for the next two. Weight limits forced us to rethink the climb.",
    img: "/images/frc-190/designing-climber-cad.jpg",
    alt: "Working on the climber in Onshape in the robotics lab",
  },
  {
    href: "/experience/autonomous-vehicles-boston-emissions",
    title: "Autonomous vehicles and Boston air quality",
    kind: "MTFC",
    result: "Our team compared 11 scenarios to see when extra driving could offset the air quality benefits of a cleaner fleet.",
    img: "/images/mtfc/policy-heatmaps.png",
    alt: "Policy heatmaps from the MTFC autonomous vehicle model",
  },
  {
    href: "/experience/hiemcm-evacuation-sweep",
    title: "HiMCM 2025 · Searching a building",
    kind: "Math modeling",
    result: "I modeled how responders could search each room twice as conditions changed, implemented the model in Python and wrote the paper.",
    img: "/images/himcm/responder-graph-whiteboard.webp",
    alt: "Brainstorming a six-room building search on a whiteboard",
  },
  {
    href: "/experience/wpi-computational-physics-intern",
    title: "Finite element research at WPI",
    kind: "Computational physics",
    result: "I reproduced known physics results with finite elements and fine-tuned an OCR-based model to convert handwritten notes into LaTeX.",
    img: "/images/quantum-research/qho-energy-spectrum-fem-vs-exact.png",
    alt: "Energy spectrum of the quantum harmonic oscillator, finite elements compared with the exact values",
  },
];

/**
 * A short list of the work worth seeing first. Hovering a row highlights it;
 * on phones each row shows a small thumbnail.
 */
export function FeaturedWork() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="selected-work" style={{ scrollMarginTop: "6rem" }}
      className={styles.section}
      aria-labelledby="featured-title"
      data-rocket-park
      onPointerLeave={() => setHover(null)}
    >
      <Reveal>
        <p className={styles.kicker}>Engineering, modeling &amp; research</p>
        <h2 id="featured-title" className={styles.title}>Selected work</h2>
      </Reveal>

      <ol className={styles.list}>
        {FEATURES.map((f, i) => (
          <Reveal key={f.href} delay={i * 0.05}>
            <li>
              <Link
                href={f.href}
                className={`${styles.row} ${hover !== null && hover !== i ? styles.dim : ""}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
                onFocus={() => setHover(null)}
              >
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.thumb} aria-hidden>
                  <Image src={f.img} alt="" width={160} height={120} sizes="96px" />
                </span>
                <span className={styles.main}>
                  <span className={styles.rowTitle}>{f.title}</span>
                  <span className={styles.result}>{f.result}</span>
                </span>
                <span className={styles.kind}>{f.kind}</span>
                <span className={styles.arrow} aria-hidden>→</span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ol>

    </section>
  );
}

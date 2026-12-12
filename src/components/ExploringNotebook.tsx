"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { exploring } from "@/lib/content";
import styles from "./ExploringNotebook.module.css";

type Topic = (typeof exploring.topics)[number];

/** Notebook sections, in order. Topics not listed here go in "Other". */
const SECTIONS: { name: string; ids: string[] }[] = [
  { name: "In progress", ids: ["edf"] },
  { name: "Video projects", ids: ["breakthrough", "scudem"] },
  { name: "Modeling notes", ids: ["himcm-graph-diffusion","penny-phase-out-model","etosha-rhino-patrol-routing","m3c-sports-gambling","imc-prosperity-trading"] },
  { name: "Simulation exercises", ids: ["openrocket", "fem", "multiphysics"] },
  { name: "In the kitchen", ids: ["cooking"] },
];

export function ExploringNotebook() {
  const reduce = useSafeReducedMotion();
  const byId = new Map((exploring.topics as Topic[]).map((t) => [t.id, t]));
  const groups = SECTIONS.map((s) => ({ name: s.name, topics: s.ids.map((id) => byId.get(id)).filter((t): t is Topic => Boolean(t)) }));
  const leftover = (exploring.topics as Topic[]).filter((t) => !SECTIONS.some((s) => s.ids.includes(t.id)));
  if (leftover.length) groups.push({ name: "Other", topics: leftover });

  let n = 0;
  const numbered = groups.filter((group) => group.topics.length > 0).map((g) => ({ ...g, topics: g.topics.map((t) => ({ topic: t, num: ++n })) }));
  const [active, setActive] = useState<string>(numbered[0]?.topics[0]?.topic.id ?? "");

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-entry]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = Math.max(100, window.innerHeight * 0.35);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? els[els.length - 1] :
        els.filter((el) => el.getBoundingClientRect().top <= marker).pop() ?? els[0];
      if (current) setActive(current.id);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <label className={styles.mobileContents}>
        Jump to an entry
        <select value="" onChange={(event) => {
          if (event.target.value) window.location.hash = event.target.value;
        }}>
          <option value="" disabled>Choose a topic</option>
          {numbered.map((group) => (
            <optgroup key={group.name} label={group.name}>
              {group.topics.map(({ topic, num }) => (
                <option key={topic.id} value={topic.id}>{num}. {topic.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <nav data-lenis-prevent className={styles.toc} aria-label="Notebook contents">
        <p className={styles.tocTitle}>Contents</p>
        {numbered.map((g) => (
          <div key={g.name} className={styles.tocGroup}>
            <p className={styles.tocSection}>{g.name}</p>
            <ol>
              {g.topics.map(({ topic, num }) => (
                <li key={topic.id}>
                  <a href={`#${topic.id}`} aria-current={active === topic.id ? "true" : undefined}>
                    <span className={styles.tocNum}>{String(num).padStart(2, "0")}</span>
                    {topic.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </nav>

      <div className={styles.notebook}>
        {numbered.map((g) => (
          <section key={g.name} className={styles.group} aria-label={g.name}>
            <h2 className={styles.groupTitle}>{g.name}</h2>
            {g.topics.map(({ topic, num }) => (
              <motion.article
                key={topic.id}
                id={topic.id}
                data-entry
                className={styles.entry} style={{ scrollMarginTop: "6rem" }}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <header className={styles.entryHead}>
                  <span className={styles.entryNum}>Entry {String(num).padStart(2, "0")}</span>
                  <span className={styles.entrySection}>{topic.nextSteps ? "Ongoing" : "Completed"}</span>
                </header>
                <h3 className={styles.entryTitle}>
                  {topic.label}
                  <motion.span
                    className={styles.underline}
                    aria-hidden
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                  />
                </h3>

                <div className={styles.cols}>
                  <div>
                    <h4>The question</h4>
                    <p>{topic.overview}</p>
                  </div>
                  <div>
                    <h4>{topic.nextSteps ? "What I’m exploring" : "What I learned"}</h4>
                    <p>{topic.learning}</p>
                  </div>
                </div>

                {topic.href && (
                  <a href={topic.href} className="mt-5 inline-block text-blue underline underline-offset-4">
                    {topic.linkLabel} →
                  </a>
                )}
                {topic.nextSteps && (
                  <p className="mt-4"><span className={styles.nextLabel}>Next</span> {topic.nextSteps}</p>
                )}
              </motion.article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

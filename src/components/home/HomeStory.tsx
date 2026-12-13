"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { AboutGalleries } from "@/components/AboutGalleries";
import { ButtonLink } from "@/components/ButtonLink";
import { Reveal } from "@/components/Reveal";
import { aboutGalleries } from "@/lib/content";
import { topics, type Topic } from "@/lib/aboutTopics";
import styles from "./HomeStory.module.css";
import { RocketStage } from "./RocketStage";
import { FeaturedWork } from "./FeaturedWork";


const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const NEXT_STOPS = [
  { href: "/experience", label: "Experience", note: "Projects, research and team roles" },
  { href: "/awards", label: "Awards", note: "Competition results and recognition" },
  { href: "/skills", label: "Skills", note: "Tools and methods I’ve used" },
  { href: "/exploring", label: "Learning Notebook", note: "Modeling notes, videos and experiments" },
  { href: "/contact", label: "Contact", note: "Email, LinkedIn and my résumé" },
];

function Hero() {
  return <section className={styles.launchPad} aria-label="Introduction">
    <div className={styles.intro}>
      <p className={styles.kicker}>Mass Academy at WPI &nbsp; / &nbsp; 2027</p>
      <h1>Tanay<br/><span>Mangal<span className={styles.cursor}>_</span></span></h1>
      <p>I build robots and use math to study how things move. At WPI I work on computational physics. At home I’m designing a hover vehicle.</p>
      <div className={styles.actions}>
        <ButtonLink href="#selected-work" variant="primary">Selected work ↓</ButtonLink>
        <ButtonLink href="/experience" variant="secondary">Explore the planets</ButtonLink>
        <Link href="/contact#resume" className="underline underline-offset-4">Résumé</Link>
      </div>
    </div>
    <RocketStage />
  </section>;
}

function Chapter({ topic, index }: { topic: Topic; index: number }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70]);
  const numberY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -120]);
  const flip = index % 2 === 1;

  return (
    <section ref={ref} id={topic.id} className={`${styles.chapter} ${flip ? styles.flip : ""}`} data-chapter={index}>
      <motion.span className={styles.bigNumber} style={{ y: numberY }} aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <div className={styles.chapterText}>
        <Reveal>
          <p className={styles.kicker}>{String(index + 1).padStart(2, "0")} / {String(topics.length).padStart(2, "0")}</p>
          <h2 className={styles.chapterTitle}>{topic.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={styles.body}>{topic.body}</div>
          {topic.links && (
            <p className={styles.links}>
              {topic.links.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label} <span aria-hidden>→</span>
                </Link>
              ))}
            </p>
          )}
        </Reveal>
      </div>

      <motion.div className={styles.chapterPhotos} style={{ y: photoY }}>
        {topic.photos.map((p, i) => (
          <TiltFrame key={p.src} delay={i * 0.12}>
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 900px) 90vw, 440px" className={styles.photo} />
          </TiltFrame>
        ))}
      </motion.div>
    </section>
  );
}

/** Vertical "trajectory" on the left edge: fills as you scroll and marks which chapter you are on. */
function TiltFrame({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useSafeReducedMotion();
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  return (
    <div className={styles.tiltWrap}>
      <motion.div
        className={styles.photoFrame}
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12%)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function TrajectoryRail() {
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-chapter")));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className={styles.rail} aria-label="Chapters">
      <div className={styles.railTrack}>
        <motion.div className={styles.railFill} style={{ scaleY: fill }} />
      </div>
      <ol>
        {topics.map((t, i) => (
          <li key={t.id}>
            <a href={`#${t.id}`} className={i === active ? styles.railActive : undefined}>
              <span className={styles.railDot} aria-hidden />
              <span className={styles.railLabel}>{t.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function HomeStory() {
  return (
    <div className={styles.page}>

      <Hero />
      <FeaturedWork />
      {topics.length > 1 && <TrajectoryRail />}

      <div id="chapters" className={styles.chapters}>
        {topics.map((t, i) => (
          <div key={t.id}>

            <Chapter topic={t} index={i} />
          </div>
        ))}

      </div>

      <div id="outside-school" className={styles.section}>
        <Reveal>
          <AboutGalleries section={aboutGalleries} />
        </Reveal>
      </div>



      <section className={`${styles.section} ${styles.next}`}>
        <Reveal>
          <p className={styles.kicker}>Where to next</p>
        </Reveal>
        <ul>
          {NEXT_STOPS.map((s, i) => (
            <Reveal key={s.href} delay={i * 0.06}>
              <li>
                <Link href={s.href}>
                  <span className={styles.nextLabel}>{s.label}</span>
                  <span className={styles.nextNote}>{s.note}</span>
                  <span className={styles.nextArrow} aria-hidden>→</span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}

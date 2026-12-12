import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { SkillsTerminal } from "@/components/SkillsTerminal";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Tanay Mangal's skills, grouped by area, each linked to the projects where he used them.",
};

export default function SkillsPage() {
  return (
    <PageShell
      title="Skills"
      description="Here are four ways I’ve used math, software and hardware in my work."
    >
      <ul className="mb-10 divide-y divide-current/20">
        {[
          ["fem-quantum-harmonic-oscillator", "Numerical methods", "Comparing finite element solutions with exact energy levels"],
          ["frc-team-190", "Mechanical design", "Designing a climber, drive base and bumpers across three robot versions"],
          ["flo-wrist", "Sensor calibration", "Checking wrist angle readings against physical measurements"],
          ["autonomous-vehicles-boston-emissions", "Spatial modeling", "Estimating how traffic affects air quality across Boston"],
        ].map(([slug, skill, example]) => (
          <li key={slug} className="py-4">
            <strong>{skill}</strong>
            <Link className="mt-1 block underline underline-offset-4" href={`/experience/${slug}`}>{example} →</Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 text-xl font-semibold">Browse by skill</h2>
      <SkillsTerminal />
    </PageShell>
  );
}

import { ProjectIllustration } from "./ProjectIllustration";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { HelmholtzError } from "./HelmholtzError";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";

const heading = "mb-4 font-display text-2xl sm:text-3xl";
const body = "max-w-2xl leading-7 text-text-muted";
const section = "border-t border-border-muted py-10 sm:py-14";

function ReportLink({ file, label }: { file: string; label: string }) {
  if (!existsSync(join(process.cwd(), "public", "reports", file))) return null;
  return (
    <a className="mt-5 inline-block text-gold underline underline-offset-4"
      href={`/reports/${file}`}>{label}</a>
  );
}

export function WpiResearch({ project }: { project: Project }) {
  const spectrum = project.images?.[0];
  return (
    <article className="text-text-primary">
      <header className="max-w-3xl pb-10 sm:pb-14">
        <p className="font-mono text-sm text-gold">{project.subtitle}</p>
        <h1 className="my-5 font-display text-3xl leading-tight sm:text-5xl">{project.title}</h1>
        <p className="text-lg leading-8">{project.opening}</p>
        <p className="mt-4 text-sm text-text-muted">{project.dateRange}</p>
      </header>

      <ProjectIllustration slug={project.slug} />
      <section className={`${section} grid items-center gap-8 lg:grid-cols-2`}>
        <div>
          <h2 className={heading}>Starting with a known solution</h2>
          <p className={body}>{project.problem}</p>
          <p className={`${body} mt-3`}>{project.methods[0]}</p>
          <Link className="mt-5 inline-block text-gold underline underline-offset-4"
            href="/experience/fem-quantum-harmonic-oscillator">
            Explore the oscillator exercise
          </Link>
        </div>
        {spectrum && (
          <figure>
            <a href={spectrum.src} className="relative block aspect-[16/10] bg-white">
              <Image src={spectrum.src} alt={spectrum.alt} fill priority
                sizes="(min-width: 1024px) 540px, 92vw" className="object-contain" />
            </a>
            <figcaption className="mt-3 text-sm leading-6 text-text-muted">{spectrum.caption}</figcaption>
          </figure>
        )}
      </section>
      <section className={section}>
        <h2 className={heading}>Reproducing known results</h2>
        <p className={body}>{project.methods[1]}</p>
        <div className="mt-9 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-sm text-gold">Week 2 · Tanay Mangal</p>
            <h3 className="mb-4 text-xl">The one-dimensional Helmholtz Green’s function</h3>
            <p className={body}>
              What happens when a system gets a push at a single point? I placed the source
              at x = 3 on an interval from 0 to 10, with the response fixed at zero at both ends.
              I derived the exact response and approximated it with 64 linear finite elements.
            </p>
            <p className={`${body} mt-3`}>
              The two curves nearly overlapped. Plotting the gap makes the difference visible.
              The largest error was 0.0275 at the source, where the slope changes abruptly.
              More than 0.1 units away, the largest error fell to 0.0074.
            </p>
            <ReportLink file="helmholtz-week-2.pdf" label="Read the Week 2 report (PDF)" />
          </div>
          <HelmholtzError />
        </div>
      </section>
      <section className={section}>
        <p className="mb-3 font-mono text-sm text-gold">Four reports · L. R. Ram-Mohan and Tanay Mangal</p>
        <h2 className={heading}>Quantum renormalization and g-factor physics</h2>
        <p className={body}>
          These reports follow a question across several settings. How does an electron’s
          magnetic response change when it moves through a material or occupies a confined space?
        </p>
        <ol className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {[
            ["01 · Free electrons", "How a one-loop correction accounts for the difference between the electron’s magnetic moment and its simplest theoretical prediction."],
            ["02 · Photon self-energy", "How the calculation of a photon’s interaction with its surroundings changes from vacuum to a semiconductor."],
            ["03 · Confinement", "How boundaries change the allowed modes of a field, and how that differs from confining an electron in a semiconductor."],
            ["04 · Indium antimonide", "How a multiband calculation reproduces the low-field electron g-factor in bulk InSb and what changes under confinement."],
          ].map(([title, description]) => (
            <li key={title} className="border-t border-border-muted pt-4">
              <h3 className="mb-2 text-lg">{title}</h3>
              <p className={body}>{description}</p>
            </li>
          ))}
        </ol>
        <a className="mt-5 inline-block text-gold underline underline-offset-4" href="/Quantum_Renormalization_InSb_gFactor_Modular.pdf">Read the four reports (PDF)</a>
      </section>
      <section className={section}>
        <div>
          <h2 className={heading}>From handwriting to LaTeX</h2>
          <p className={body}>{project.role}</p>
        </div>
      </section>
    </article>
  );
}

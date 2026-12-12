import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";

const heading = "mb-4 font-display text-2xl sm:text-3xl";
const body = "max-w-2xl leading-7 text-text-muted";
const section = "border-t border-border-muted py-10 sm:py-14";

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
      <section className={`${section} grid gap-10 md:grid-cols-2`}>
        <div>
          <h2 className={heading}>From handwriting to LaTeX</h2>
          <p className={body}>{project.role}</p>
        </div>
        <div>
          <h2 className={heading}>Preparing for research</h2>
          <p className={body}>{project.methods[1]}</p>
        </div>
      </section>
    </article>
  );
}

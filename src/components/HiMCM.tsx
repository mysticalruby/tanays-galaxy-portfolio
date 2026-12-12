import { SweepDemo } from "./SweepDemo";
import Image from "next/image";
import type { Project } from "@/types/content";

const copy = "max-w-2xl leading-7 text-text-muted";
const heading = "mb-4 font-display text-2xl sm:text-3xl";
const section = "border-t border-border-muted py-10 sm:py-14";
const link = "text-gold underline underline-offset-4 hover:text-text-primary";
const stages = ["Fixed travel times", "Changing hazards", "Incomplete information"];

export function HiMCM({ project }: { project: Project }) {
  function board(index: number, frame: string) {
    const image = project.images?.[index];
    if (!image) return null;
    return (
      <figure>
        <a className={`relative block bg-surface-navy ${frame}`} href={image.src}
          aria-label={`Open full whiteboard image. ${image.alt}`}>
          <Image src={image.src} alt={image.alt} fill priority={index === 0}
            sizes="(min-width: 1024px) 560px, (min-width: 768px) 48vw, 92vw"
            className="object-contain" />
        </a>
        <figcaption className="mt-3 text-sm leading-6 text-text-muted">{image.caption}</figcaption>
      </figure>
    );
  }

  return (
    <article className="text-text-primary">
      <header className="grid items-center gap-8 pb-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-sm text-gold">{project.subtitle}</p>
          <h1 className="my-5 font-display text-3xl sm:text-4xl">{project.title}</h1>
          <p className="mb-4 text-lg leading-7">{project.role}</p>
          <p className={copy}>{project.opening}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {project.links?.map(({ href, label }) => (
              <a key={href} href={href} className={link}>{label}</a>
            ))}
            <a href={project.websiteUrl} className={link}>{project.websiteLabel}</a>
          </div>
        </div>
        {board(0, "aspect-[8/5]")}
      </header>

      <section className={section}>
        <h2 className={heading}>Brainstorming on the whiteboards</h2>
        <p className={copy}>{project.problem}</p>
        <div className="mt-7 grid items-start gap-7 md:grid-cols-[3fr_5fr]">
          {board(1, "aspect-[3/4]")}
          {board(2, "aspect-[4/3]")}
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>Why a second check changes the route</h2>
        <SweepDemo />
      </section>

      <section className={section}>
        <h2 className={heading}>Three versions of the model</h2>
        <ol className="mt-7 grid gap-7 lg:grid-cols-3">
          {project.methods.map((method, i) => (
            <li key={stages[i]} className="border-t border-gold pt-4">
              <h3 className="mb-3 text-lg">
                <span className="mr-3 font-mono text-gold">0{i + 1}</span>{stages[i]}
              </h3>
              <p className={copy}>{method}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${section} grid gap-8 md:grid-cols-2`}>
        <div>
          <h2 className={heading}>Simulation results</h2>
          <p className={copy}>{project.results}</p>
        </div>
        <div>
          <h2 className={heading}>What I’d rewrite</h2>
          <p className={copy}>{project.learned}</p>
        </div>
      </section>
      <footer className="border-t border-border-muted py-6 text-sm text-text-muted">
        <span className="text-text-primary">My HiMCM teammates</span>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {project.collaborators?.map(({ name, href }) => (
            <li key={name}><a className={link} href={href}>{name}</a></li>
          ))}
        </ul>
      </footer>
    </article>
  );
}

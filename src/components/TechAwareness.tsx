import { ProjectIllustration } from "./ProjectIllustration";
import Image from "next/image";
import type { Project } from "@/types/content";

const body = "max-w-2xl leading-7 text-text-muted";
const heading = "mb-4 font-display text-2xl sm:text-3xl";
const section = "border-t border-border-muted py-10 sm:py-14";
const link = "text-gold underline underline-offset-4 hover:text-text-primary";

export function TechAwareness({ project }: { project: Project }) {
  function photo(index: number) {
    const item = project.images?.[index];
    if (!item) return null;
    return (
      <figure>
        <a href={item.src} className="relative block aspect-[4/3] bg-surface-navy">
          <Image src={item.src} alt={item.alt} fill priority={index === 0}
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 46vw, 92vw"
            className="object-contain" />
        </a>
        <figcaption className="mt-2 text-sm leading-6 text-text-muted">{item.caption}</figcaption>
      </figure>
    );
  }

  return (
    <article className="text-text-primary">
      <header className="grid items-center gap-8 pb-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-sm text-gold">{project.subtitle}</p>
          <h1 className="my-5 font-display text-3xl leading-tight sm:text-5xl">{project.title}</h1>
          <p className="text-lg leading-8">{project.opening}</p>
          <p className={`${body} mt-4`}>{project.role}</p>
          <p className="mt-5 text-sm text-text-muted">{project.dateRange} · {project.location}</p>
        </div>
        {photo(0)}
      </header>

      <ProjectIllustration slug={project.slug} />

      <section className={section}>
        <h2 className={heading}>What our team has done</h2>
        <dl className="my-7 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {project.impact?.map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-2">
              <dt className="text-sm text-text-muted">{label}</dt>
              <dd className="order-first font-display text-3xl text-gold sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-text-muted">
          Association-wide totals reported by the{" "}
          <a className={link} href={project.websiteUrl}>Tech Awareness Association</a> · December 2026
        </p>
      </section>

      <section className={`${section} grid items-center gap-8 md:grid-cols-2`}>
        <div>
          <h2 className={heading}>{project.problem}</h2>
          <p className={body}>{project.methods[0]}</p>
          <p className={`${body} mt-4`}>{project.methods[3]}</p>
        </div>
        {photo(1)}
      </section>

      <section className={section}>
        <h2 className={heading}>Repair workshops and senior tech support</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <p className={body}>{project.methods[1]}</p>
          <p className={body}>{project.methods[2]}</p>
        </div>
        <div className="my-7 grid gap-6 md:grid-cols-2">{photo(2)}{photo(3)}</div>
        {project.links?.map(({ href, label }) => (
          <a key={href} className={link} href={href}>{label} →</a>
        ))}
      </section>
    </article>
  );
}

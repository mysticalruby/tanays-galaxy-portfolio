import { ProjectIllustration } from "./ProjectIllustration";
import Image from "next/image";
import type { Project } from "@/types/content";

const section = "border-t border-border-muted py-10 sm:py-14";
const title = "mb-5 font-display text-2xl sm:text-3xl";
const body = "max-w-2xl leading-7 text-text-muted";
const link = "text-gold underline underline-offset-4 hover:text-text-primary";

export function Statera({ project }: { project: Project }) {
  function photo(i: number) {
    const item = project.images?.[i];
    if (!item) return null;
    return (
      <figure>
        <a href={item.src} className="relative block aspect-[4/3] bg-surface-navy">
          <Image src={item.src} alt={item.alt} fill priority={i === 0}
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 92vw"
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
          <h1 className="my-5 font-display text-4xl sm:text-6xl">STATERA</h1>
          <p className="text-lg leading-8">{project.opening}</p>
          <p className={`${body} mt-5`}>{project.role}</p>
          <a className={`${link} mt-5 inline-block`} href="#statera-tests">See the test results ↓</a>
        </div>
        {photo(0)}
      </header>

      <ProjectIllustration slug={project.slug} />

      <section className={section}>
        <h2 className={title}>From breadboard to glasses</h2>
        <div className="grid gap-6 md:grid-cols-2">{photo(1)}{photo(2)}</div>
        <ol className="mt-8 grid gap-7 lg:grid-cols-3">
          {project.methods.map((method, i) => (
            <li key={method}>
              <h3 className="mb-3 text-lg text-gold">{["One sensor", "Three sensors", "A custom board"][i]}</h3>
              <p className={body}>{method}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="statera-tests" className={`${section} scroll-mt-20`}>
        <h2 className={title}>What the tests measured</h2>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-xl">Motion classification</h3>
            <table className="w-full text-left text-sm leading-6">
              <caption className="pb-3 text-left text-gold">44 of 50 correct · 88% accuracy</caption>
              <thead>
                <tr className="border-y border-border-muted">
                  <th scope="col" className="py-3">Movement</th>
                  <th scope="col" className="px-2 text-right">Flagged</th>
                  <th scope="col" className="text-right">Unflagged</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <tr className="border-b border-border-muted">
                  <th className="py-3 font-normal" scope="row">Fall-like</th>
                  <td className="px-2 text-right">18</td><td className="text-right">4</td>
                </tr>
                <tr className="border-b border-border-muted">
                  <th className="py-3 font-normal" scope="row">Non-fall</th>
                  <td className="px-2 text-right">2</td><td className="text-right">26</td>
                </tr>
              </tbody>
            </table>
            <p className={`${body} mt-5`}>{project.learned}</p>
          </div>
          <div>
            <h3 className="mb-4 text-xl">Could the tester feel the feedback?</h3>
            <p className="mb-5 text-sm text-gold">35 trials · reported sensations</p>
            {[{ label: "Circuit on", count: 25, total: 25 }, { label: "Circuit off", count: 3, total: 10 }].map(row => (
              <div key={row.label} className="mb-5">
                <p className="mb-2 flex justify-between text-sm">
                  {row.label}<span>{row.count} of {row.total}</span>
                </p>
                <div className="h-2 bg-surface-raised" aria-hidden="true">
                  <div className="h-full bg-gold" style={{ width: (100 * row.count / row.total) + "%" }} />
                </div>
              </div>
            ))}
            <p className={body}>{project.safetyNote}</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-text-muted">Source · Team ANTICx final design study, pages 18–21 and 24.</p>
      </section>

      <section className={`${section} grid items-center gap-8 md:grid-cols-2`}>
        <div>
          <h2 className={title}>Team ANTICx</h2>
          <p className={body}>My teammates were {project.collaborators?.map(c => c.name).join(", ")}.</p>
          <h3 className="mb-3 mt-7 text-lg">Project documents</h3>
          <ul className="space-y-3">
            {project.papers?.map(p => (
              <li key={p.src}><a className={link} href={p.src}>{p.title} (PDF)</a></li>
            ))}
            <li><a className={link} href={project.websiteUrl}>{project.websiteLabel}</a></li>
          </ul>
        </div>
        {photo(3)}
      </section>
    </article>
  );
}

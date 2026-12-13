import { ClimbLab } from "./ClimbLab";

import { ProjectIllustration } from "./ProjectIllustration";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { Project } from "@/types/content";

const label = "font-mono text-sm tracking-wide text-gold";
const heading = "mt-2 mb-5 font-display text-2xl font-semibold sm:text-3xl";
const body = "max-w-2xl leading-7 text-text-muted";
const section = "border-t border-[var(--border-muted)] py-10 sm:py-14";

const robotViews = [
  {
    src: "/Screenshot 2026-12-12 054212.png",
    alt: "Team 190’s V2 robot with black side panels and triangular cutouts",
    caption: "V2 · The open frame exposes the space above the drive base.",
  },
  {
    src: "/Screenshot 2026-12-12 054127.png",
    alt: "Team 190’s V3 robot with red bumpers and silver rollers",
    caption: "V3 · The red bumpers wrap around the drive base below the rollers.",
  },
];

export function Team190({ project }: { project: Project }) {
  const views = robotViews.filter(({ src }) => existsSync(join(process.cwd(), "public", src)));

  function photo(tag: string, frame: string, sizes = "(min-width: 768px) 520px, 92vw") {
    const image = project.images?.find((item) => item.tag === tag);
    if (!image) return null;
    return (
      <figure>
        <a href={image.src} className={`relative block bg-surface-navy ${frame}`}
          aria-label={`Open full image. ${image.alt}`}>
          <Image src={image.src} alt={image.alt} fill sizes={sizes}
            className="object-contain" priority={tag === "design"} />
        </a>
        <figcaption className="mt-2 text-sm leading-6 text-text-muted">{image.caption}</figcaption>
      </figure>
    );
  }

  return (
    <article data-team="190" className="text-text-primary">
      <header className="grid items-center gap-8 pb-12 lg:grid-cols-2">
        <div>
          <p className={label}>FRC Team 190 · {project.subtitle}</p>
          <h1 className="my-5 font-display text-3xl font-semibold leading-tight sm:text-5xl">
            Three versions of a competition robot
          </h1>
          <p className={body}>{project.opening}</p>
          <p className="mt-4 text-sm text-gold">{project.dateRange}</p>
        </div>
        {photo("design", "aspect-video")}
      </header>



      <section className={section}>
        <p className={label}>V1</p>
        <h2 className={heading}>An over-center climb</h2>
        <p className={body}>{project.problem}</p><ClimbLab /><a className="underline" href="https://www.instagram.com/p/DVC2beSjZGB/">Watch Team 190’s practice and competition attempts</a>
        <p className={`${body} mt-3`}>{project.methods[0]}</p>
        
        <div className="mt-7 grid items-start gap-6 md:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            {photo("sketch", "aspect-[4/3]", "(min-width: 768px) 615px, 92vw")}
            <details>
              <summary className="mb-3 cursor-pointer text-gold">See the team’s load and gear calculations</summary>
              {photo("review", "aspect-[4/3]")}
            </details>
          </div>
          {photo("parts", "aspect-[3/4]")}
        </div>
      </section>

      <section className={section}>
        <p className={label}>V2</p>
        <h2 className={heading}>Why we took both climbers off</h2>
        <p className={body}>{project.methods[1]}</p>
        <p className={`${body} mt-3`}>{project.results}</p>
        <p className={`${body} my-6 border-l-2 border-gold pl-4`}>{project.learned}</p>
        <figure className="mb-6 max-w-md">
          <a href="/Screenshot 2026-12-12 053843.png" className="block bg-white">
            <Image src="/Screenshot 2026-12-12 053843.png" width={580} height={702}
              sizes="(min-width: 520px) 448px, 92vw"
              alt="V2 climber CAD with a red upright and a black linkage" />
          </a>
          <figcaption className="mt-2 text-sm text-text-muted">
            One of the two climbers we designed for V2. We removed both to meet the weight limit.
          </figcaption>
        </figure>
        <a className="text-gold underline underline-offset-4"
          href="https://www.chiefdelphi.com/t/190-cad-release-2026/521432">
          Explore Team 190’s V1 and V2 CAD models
        </a>
      </section>

      <section className={`${section} grid items-center gap-8 md:grid-cols-2`}>
        <div>
          <p className={label}>V2 &amp; V3</p>
          <h2 className={heading}>Drive base and bumpers</h2>
          <p className={body}>{project.methods[2]}</p>
        </div>
        {photo("base", "aspect-square")}
        <div className="md:col-span-2"><ProjectIllustration slug={project.slug} /></div>
        {views.length > 0 && (
          <div className="grid gap-6 md:col-span-2 md:grid-cols-2">
            {views.map(({ src, alt, caption }) => (
              <figure key={src}>
                <a href={src} className="relative block aspect-[4/3] bg-white"
                  aria-label={`Open full CAD render. ${alt}`}>
                  <Image src={src} alt={alt} fill sizes="(min-width: 768px) 520px, 92vw"
                    className="object-contain" />
                </a>
                <figcaption className="mt-2 text-sm leading-6 text-text-muted">{caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <section className={section}>
        <p className={label}>Writing and presenting</p>
        <h2 className={heading}>FIRST Impact Award</h2>
        <p className={body}>{project.role}</p>
        <div className="mt-7 max-w-3xl">
          {photo("team", "aspect-[4/3]", "(min-width: 768px) 700px, 92vw")}
        </div>
        <p className="mt-8 border-l-2 border-gold pl-4">
          <strong>Individual recognition</strong> · FIRST Leadership Award semifinalist, Team 190
        </p>
      </section>
    </article>
  );
}

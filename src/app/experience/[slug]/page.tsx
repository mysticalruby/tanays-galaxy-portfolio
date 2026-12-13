import { Oscillator } from "@/components/Oscillator";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { TechAwareness } from "@/components/TechAwareness";
import { Statera } from "@/components/Statera";
import { WpiResearch } from "@/components/WpiResearch";
import { HiMCM } from "@/components/HiMCM";
import { Team190 } from "@/components/Team190";
import { ProjectDetail } from "@/components/ProjectCard";
import { getProjectBySlug, projects, exploring } from "@/lib/content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const inNotebook = exploring.topics.some((topic) => topic.id === slug);
  const paper = "MTFC_AV_Policy.pdf";
  const detail = slug === "autonomous-vehicles-boston-emissions" &&
    existsSync(join(process.cwd(), "public", paper))
    ? { ...project, papers: [{ src: "/" + paper, title: project.title,
        label: "Download the 2026 MTFC paper (Team 23915)", fullWidth: true }] }
    : project;

  return (
    <div data-study-page={slug} className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href={inNotebook ? "/exploring#" + slug : "/experience"}
        className="mb-8 inline-flex min-h-[44px] items-center text-sm text-blue hover:underline"
      >
        ← {inNotebook ? "Back to the notebook" : "Back to experience"}
      </Link>
      {slug === "fem-quantum-harmonic-oscillator" ? <Oscillator/> : slug === "frc-team-190" ? (
        <Team190 project={project} />
      ) : slug === "hiemcm-evacuation-sweep" ? (
        <HiMCM project={project} />
      ) : slug === "wpi-computational-physics-intern" ? (
        <WpiResearch project={project} />
      ) : slug === "gvs-balance-glasses" ? (
        <Statera project={project} />
      ) : slug === "tech-awareness-association" ? (
        <TechAwareness project={project} />
      ) : (
        <ProjectDetail project={detail} />
      )}
    </div>
  );
}

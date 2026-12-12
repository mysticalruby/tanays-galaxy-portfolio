import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ExperienceExplorer } from "@/components/ExperienceExplorer";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Projects, research internships, robotics, and leadership — math modeling, engineering, and community work.",
};

export default function ExperiencePage() {
  return (
    <PageShell
      title="Experience"
      description="Research, engineering builds, competitions, and community leadership. Explore by category in the solar system or use the index below."
    >
      <nav className="mb-5 flex flex-wrap gap-5 text-sm text-blue underline underline-offset-4" aria-label="Browse work">
        <a href="#experience-index">Skip to the project index</a>
        <Link href="/exploring">More models, videos and work in progress →</Link>
      </nav>
      <ExperienceExplorer />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { SkillsTerminal } from "@/components/SkillsTerminal";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Tanay Mangal's skills, grouped by area, each linked to the projects where he used them.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="sr-only">Skills</h1>
      <SkillsTerminal />
    </div>
  );
}

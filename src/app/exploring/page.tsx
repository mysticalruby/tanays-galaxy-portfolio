import type { Metadata } from "next";
import { ExploringNotebook } from "@/components/ExploringNotebook";
import { PageShell } from "@/components/PageShell";
import { exploring } from "@/lib/content";

export const metadata: Metadata = {
  title: "Currently Exploring",
  description:
    "An EDF hover vehicle, two video projects and lessons from mathematical modeling.",
};

export default function ExploringPage() {
  return (
    <PageShell title="Currently Exploring" description={exploring.supporting}>
      <ExploringNotebook />
    </PageShell>
  );
}

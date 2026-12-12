import type { Metadata } from "next";
import { ExploringNotebook } from "@/components/ExploringNotebook";
import { PageShell } from "@/components/PageShell";
import { exploring } from "@/lib/content";

export const metadata: Metadata = {
  title: exploring.title,
  description:
    "An EDF hover vehicle, two video projects and lessons from mathematical modeling.",
};

export default function ExploringPage() {
  return (
    <PageShell title={exploring.title} description={exploring.supporting}>
      <ExploringNotebook />
    </PageShell>
  );
}

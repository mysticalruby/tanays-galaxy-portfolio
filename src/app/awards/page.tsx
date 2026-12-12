import { getFeaturedAwards } from "@/lib/content";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AwardsChessBoard } from "@/components/chess/AwardsChessBoard";

export const metadata: Metadata = {
  title: "Awards & Honors",
  description: "Selected honors in software, mathematical modeling, robotics and taekwondo.",
};

export default function AwardsPage() {
  return (
    <PageShell
      title="Awards & Honors"
      description="Selected honors in software, mathematical modeling, robotics and taekwondo."
    >
      <ul className="mb-10 divide-y divide-current/20">
        {getFeaturedAwards().map((award) => (
          <li key={award.id} className="py-3">
            <strong>{award.name}</strong>
            <p className="text-sm text-text-muted">{award.year ? `${award.year} ·` : ""} {award.description}</p>
          </li>
        ))}
      </ul>
      <h2 className="text-xl font-semibold">Explore all honors</h2>
      <p className="my-4">I grew up playing chess. Choose a marked piece to read about an honor, browse the list below the board or play a game.</p>
      <AwardsChessBoard />
    </PageShell>
  );
}

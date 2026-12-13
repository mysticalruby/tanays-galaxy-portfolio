import type { Metadata } from "next";
import { AwardsChessBoard } from "@/components/chess/AwardsChessBoard";

export const metadata: Metadata = {
  title: "Awards & Honors",
  description: "Explore my awards on a playable chessboard or browse the list by piece.",
};

export default function AwardsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="sr-only">Awards and honors</h1>
      <AwardsChessBoard />
    </div>
  );
}

import type { Metadata } from "next";
import { HomeStory } from "@/components/home/HomeStory";

export const metadata: Metadata = {
  description:
    "Tanay Mangal, Mass Academy at WPI Class of 2027. Explore my robotics designs, finite element research and mathematical models.",
};

export default function HomePage() {
  return <HomeStory />;
}

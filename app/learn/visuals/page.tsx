import type { Metadata } from "next";
import VisualLibrary from "./VisualLibrary";

export const metadata: Metadata = {
  title: "Visual learning library | ElectraCore",
  description: "Explore 45 illustrated electrical lesson guides. Browse circuits, AC waveforms, solar energy, measurement and lighting with step-by-step explanations.",
};

export default function VisualLibraryPage() {
  return <main className="visual-library"><VisualLibrary/></main>;
}

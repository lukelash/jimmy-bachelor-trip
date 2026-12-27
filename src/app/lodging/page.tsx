import type { Metadata } from "next";
import { LodgingView } from "@/components/lodging-view";

export const metadata: Metadata = { title: "Lodging | Jimmy's Bachelor Trip" };

export default function LodgingPage() {
  return <LodgingView />;
}

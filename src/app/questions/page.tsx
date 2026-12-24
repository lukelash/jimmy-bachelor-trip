import type { Metadata } from "next";
import { QuestionGame } from "@/components/question-game";

export const metadata: Metadata = { title: "Questions | Jimmy's Bachelor Trip" };

export default function QuestionsPage() {
  return <QuestionGame />;
}

import type { StaticImageData } from "next/image";
import jimmyPhoto from "@/assets/jimmy.jpg";
import kenzPhoto from "@/assets/kenz.jpg";

// PLACEHOLDER questions and answers: replace with the real ones.
// answerPhoto is the picture of whoever is answering, shown with each answer.
type Party = {
  name: string;
  subject: string;
  answeredBy: string;
  answerPhoto?: StaticImageData;
  questions: { question: string; answer: string }[];
};
export const parties = {
  jimmy: {
    name: "Jimmy's party",
    subject: "Jimmy",
    answeredBy: "Kenz",
    answerPhoto: kenzPhoto,
    questions: [
      { question: "What is Jimmy's go-to drink order?", answer: "An old fashioned" },
      { question: "What was Jimmy's first job?", answer: "Lifeguard" },
      { question: "Which food would Jimmy eat every day if he could?", answer: "Tacos" },
      { question: "What is Jimmy most likely to lose on a night out?", answer: "His phone" },
      { question: "Where did Jimmy and Kenz have their first date?", answer: "A coffee shop" },
      { question: "What is Jimmy's hidden talent?", answer: "Juggling" },
      { question: "Which sports team would Jimmy defend to the death?", answer: "The Cubs" },
      { question: "What is Jimmy's go-to karaoke song?", answer: "Mr. Brightside" },
      { question: "What is Jimmy most afraid of?", answer: "Spiders" },
      { question: "What chore does Jimmy always avoid?", answer: "Folding laundry" },
    ],
  },
  kenz: {
    name: "Kenz's party",
    subject: "Kenz",
    answeredBy: "Jimmy",
    answerPhoto: jimmyPhoto,
    questions: [
      { question: "What is Kenz's coffee order?", answer: "Iced vanilla latte" },
      { question: "What is Kenz's dream vacation?", answer: "Italy" },
      { question: "Which show has Kenz rewatched the most?", answer: "The Office" },
      { question: "What is Kenz's biggest pet peeve?", answer: "Loud chewing" },
      { question: "Who said \"I love you\" first?", answer: "Jimmy" },
      { question: "What is Kenz's go-to karaoke song?", answer: "Dancing Queen" },
      { question: "What is Kenz's favorite takeout order?", answer: "Sushi" },
      { question: "What is Kenz most afraid of?", answer: "Deep water" },
      { question: "What would Kenz buy first if she won the lottery?", answer: "A lake house" },
      { question: "How long does Kenz take to get ready?", answer: "An hour, at least" },
    ],
  },
} satisfies Record<string, Party>;

export type PartyKey = keyof typeof parties;

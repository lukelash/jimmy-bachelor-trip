// PLACEHOLDER questions and answers: replace with the real ones.
export const parties = {
  jimmy: {
    name: "Jimmy's party",
    subject: "Jimmy",
    answeredBy: "Kenz",
    questions: [
      { question: "What is Jimmy's go-to drink order?", answer: "An old fashioned" },
      { question: "What was Jimmy's first job?", answer: "Lifeguard" },
      { question: "Which food would Jimmy eat every day if he could?", answer: "Tacos" },
      { question: "What is Jimmy most likely to lose on a night out?", answer: "His phone" },
      { question: "Where did Jimmy and Kenz have their first date?", answer: "A coffee shop" },
    ],
  },
  kenz: {
    name: "Kenz's party",
    subject: "Kenz",
    answeredBy: "Jimmy",
    questions: [
      { question: "What is Kenz's coffee order?", answer: "Iced vanilla latte" },
      { question: "What is Kenz's dream vacation?", answer: "Italy" },
      { question: "Which show has Kenz rewatched the most?", answer: "The Office" },
      { question: "What is Kenz's biggest pet peeve?", answer: "Loud chewing" },
      { question: "Who said \"I love you\" first?", answer: "Jimmy" },
    ],
  },
};

export type PartyKey = keyof typeof parties;

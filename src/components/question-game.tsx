"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import cubs from "@/assets/cubs.svg";
import { parties, type PartyKey } from "@/lib/questions";

const loveButton = "rounded-full bg-rose-600 text-white hover:bg-rose-500";

// Pink backdrop with Cubs logos drifting upward
function LoveBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex flex-1 flex-col items-center justify-center gap-6 overflow-hidden bg-gradient-to-br from-pink-100 via-rose-200 to-fuchsia-200 p-6 text-center text-rose-950 dark:from-rose-950 dark:via-pink-950 dark:to-fuchsia-950 dark:text-rose-50">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: 14 }, (_, i) => (
          // Plain img: a small local SVG needs no optimising
          <img
            key={i}
            src={cubs.src}
            alt=""
            className="floating-logo absolute opacity-40"
            style={{
              left: `${(i * 37 + 5) % 95}%`,
              width: 18 + ((i * 13) % 30),
              height: 18 + ((i * 13) % 30),
              animationDuration: `${9 + ((i * 5) % 9)}s`,
              animationDelay: `-${(i * 7) % 17}s`,
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

// Progress survives a refresh and is cleared when the tab closes
const storageKey = "quiz-progress";

type Progress = { party: PartyKey; current: number; revealed: number[] };

function loadProgress(): Progress | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    return saved && Object.hasOwn(parties, saved.party) && Array.isArray(saved.revealed) ? saved : null;
  } catch {
    return null; // storage blocked or unreadable
  }
}

export function QuestionGame() {
  const [party, setParty] = useState<PartyKey | null>(null);

  // Storage only exists in the browser, so read it after the first render
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setParty(loadProgress()?.party ?? null);
    setLoaded(true);
  }, []);

  if (!loaded) return <LoveBackdrop>{null}</LoveBackdrop>;

  if (!party) {
    return (
      <LoveBackdrop>
        <Heart aria-hidden className="size-16 animate-pulse fill-rose-500 text-rose-500 motion-reduce:animate-none" />
        <h1 className="font-serif text-4xl font-bold italic">Whose party is this?</h1>
        <div className="flex flex-col gap-3 sm:flex-row">
          {(Object.keys(parties) as PartyKey[]).map((key) => (
            <Button key={key} size="lg" className={`h-16 px-10 text-lg ${loveButton}`} onClick={() => setParty(key)}>
              <Heart aria-hidden className="fill-current" />
              {parties[key].name}
            </Button>
          ))}
        </div>
      </LoveBackdrop>
    );
  }

  return <Game party={party} />;
}

function Game({ party }: { party: PartyKey }) {
  const selectedParty = parties[party];
  const { subject, answeredBy, questions } = selectedParty;
  const answerPhoto = "answerPhoto" in selectedParty ? selectedParty.answerPhoto : undefined;
  const [api, setApi] = useState<CarouselApi>();
  const [saved] = useState(() => {
    const progress = loadProgress();
    return progress?.party === party ? progress : null;
  });
  const [current, setCurrent] = useState(saved?.current ?? 0);
  const [revealed, setRevealed] = useState<number[]>(saved?.revealed ?? []);
  const [options] = useState(() => ({ startIndex: saved?.current ?? 0 }));

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ party, current, revealed }));
    } catch {} // the game still works without saving
  }, [party, current, revealed]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <LoveBackdrop>
      <h1 className="font-serif text-3xl font-bold italic">How well do you know {subject}?</h1>
      <p className="text-sm font-medium">
        Question {current + 1} of {questions.length}
      </p>
      <div className="w-full max-w-xl px-12">
        <Carousel setApi={setApi} opts={options}>
          <CarouselContent>
            {questions.map((item, i) => (
              // Off-screen slides are inert so keyboard focus stays on the visible one
              <CarouselItem key={item.question} inert={i !== current}>
                <Card className="h-full border-2 border-rose-400 bg-white/90 text-center text-rose-950 dark:bg-rose-950/90 dark:text-rose-50">
                  <Heart aria-hidden className="mx-auto size-8 fill-rose-500 text-rose-500" />
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">{item.question}</CardTitle>
                  </CardHeader>
                  <CardContent aria-live="polite" className="flex min-h-56 flex-1 flex-col items-center justify-center">
                    {revealed.includes(i) ? (
                      <div className="flex flex-col items-center gap-2">
                        {answerPhoto && (
                          // Plain img: the static export has no image optimization server
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={answerPhoto.src}
                            alt={answeredBy}
                            className="size-28 rounded-full border-4 border-rose-400 object-cover object-[center_30%]"
                          />
                        )}
                        <p className="text-xl">
                          <span className="block text-sm text-rose-600 dark:text-rose-300">{answeredBy} says</span>
                          {item.answer}
                        </p>
                      </div>
                    ) : (
                      <Button className={loveButton} onClick={() => setRevealed((r) => [...r, i])}>Show answer</Button>
                    )}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </LoveBackdrop>
  );
}

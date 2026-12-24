"use client";

import { useEffect, useState } from "react";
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
import { parties, type PartyKey } from "@/lib/questions";

export function QuestionGame() {
  const [party, setParty] = useState<PartyKey | null>(null);

  if (!party) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
        <h1 className="text-3xl font-bold">Whose party is this?</h1>
        <div className="flex flex-col gap-3 sm:flex-row">
          {(Object.keys(parties) as PartyKey[]).map((key) => (
            <Button key={key} size="lg" className="h-16 px-10 text-lg" onClick={() => setParty(key)}>
              {parties[key].name}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return <Game party={party} onBack={() => setParty(null)} />;
}

function Game({ party, onBack }: { party: PartyKey; onBack: () => void }) {
  const { subject, answeredBy, questions } = parties[party];
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-center text-3xl font-bold">How well do you know {subject}?</h1>
      <p className="text-sm text-muted-foreground">
        Question {current + 1} of {questions.length}
      </p>
      <div className="w-full max-w-xl px-12">
        <Carousel setApi={setApi}>
          <CarouselContent>
            {questions.map((item, i) => (
              // Off-screen slides are inert so keyboard focus stays on the visible one
              <CarouselItem key={item.question} inert={i !== current}>
                <Card className="h-full min-h-72 justify-between text-center">
                  <CardHeader>
                    <CardTitle className="text-2xl">{item.question}</CardTitle>
                  </CardHeader>
                  <CardContent aria-live="polite">
                    {revealed.includes(i) ? (
                      <p className="text-xl">
                        <span className="block text-sm text-muted-foreground">{answeredBy} says</span>
                        {item.answer}
                      </p>
                    ) : (
                      <Button onClick={() => setRevealed((r) => [...r, i])}>Show answer</Button>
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
      <Button variant="ghost" onClick={onBack}>Switch party</Button>
    </div>
  );
}

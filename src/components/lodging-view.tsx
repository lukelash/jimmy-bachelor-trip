"use client";

import { useCallback, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoCarousel } from "@/components/photo-carousel";
import { PriceTable } from "@/components/price-table";
import VenueMap from "@/components/venue-map";
import { options } from "@/lib/lodging";
import { cn } from "@/lib/utils";

const pins = options.map(({ name, lat, lng }, index) => ({ name, lat, lng, index }));

export function LodgingView() {
  // null shows every home at once
  const [selected, setSelected] = useState<number | null>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const pick = useCallback((index: number) => {
    setSelected(index);
    cards.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);
  return (
    <div className="grid flex-1 content-start md:h-[calc(100dvh-3.5rem)] md:flex-none md:grid-cols-2 md:content-stretch">
    <div className="flex flex-col gap-6 p-6 md:overflow-y-auto">
      <h1 className="text-center font-serif text-3xl font-bold italic">Where we&apos;re staying</h1>
      <h2 className="text-center font-serif text-2xl font-bold italic">Under consideration</h2>
      <Button variant="outline" onClick={() => setSelected(null)}>
        Zoom out map to see all Airbnbs
      </Button>
      {options.map((option, i) => (
        <Card
          key={option.link}
          ref={(card) => {
            cards.current[i] = card;
          }}
          // The top margin keeps a card clear of the map on phones
          className={cn("shrink-0 scroll-mt-[42dvh] pt-0 md:scroll-mt-6", selected === i && "ring-2 ring-amber-400")}
        >
          <PhotoCarousel name={option.name} photos={option.photos} />
          <CardHeader>
            {option.noParties && <Badge variant="outline" className="text-muted-foreground">No parties allowed</Badge>}
            <CardTitle className="text-2xl">
              {i + 1}. {option.name}
            </CardTitle>
            <CardDescription>{option.area} · {option.summary}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <PriceTable link={option.link} />
            <Button variant="secondary" onClick={() => setSelected(i)}>
              <MapPin aria-hidden />
              Show on map
            </Button>
            <a href={option.link} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
              View on Airbnb
              <ExternalLink aria-hidden />
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
      <section
        className="sticky top-0 isolate z-10 order-first h-[40dvh] border-b bg-background md:static md:order-none md:h-full md:border-b-0"
        aria-label="Map of homes under consideration"
      >
        <VenueMap pins={pins} zoom={14} selected={selected} onSelect={pick} />
      </section>
    </div>
  );
}

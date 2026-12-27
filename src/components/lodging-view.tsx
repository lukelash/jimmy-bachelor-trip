"use client";

import { useCallback, useRef, useState } from "react";
import { Check, ExternalLink, House, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PhotoCarousel } from "@/components/photo-carousel";
import { PriceTable } from "@/components/price-table";
import VenueMap from "@/components/venue-map";
import { lodging, options } from "@/lib/lodging";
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
    <div className="grid flex-1 content-start md:h-dvh md:flex-none md:grid-cols-2 md:content-stretch">
    <div className="flex flex-col gap-6 p-6 md:overflow-y-auto">
      <h1 className="text-center font-serif text-3xl font-bold italic">Where we&apos;re staying</h1>
      <Card className="shrink-0 pt-0">
        <div className="flex aspect-video items-center justify-center border-b bg-muted text-muted-foreground">
          <House aria-hidden className="size-20" />
        </div>
        <CardHeader>
          {!lodging.link && <Badge variant="secondary">Not booked yet</Badge>}
          <CardTitle className="text-2xl">{lodging.name}</CardTitle>
          <CardDescription>{lodging.area}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h2 className="mb-2 font-semibold">What we&apos;re looking for</h2>
            <ul className="space-y-1">
              {lodging.wishlist.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="size-4" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {lodging.link && (
            <a href={lodging.link} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
              View on Airbnb
              <ExternalLink aria-hidden />
            </a>
          )}
        </CardContent>
      </Card>
      <h2 className="text-center font-serif text-2xl font-bold italic">Under consideration</h2>
      <Button variant="outline" onClick={() => setSelected(null)}>
        Show all homes on the map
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

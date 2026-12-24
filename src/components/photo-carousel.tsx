"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function PhotoCarousel({ name, photos }: { name: string; photos: string[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} opts={{ loop: true }}>
      <CarouselContent className="-ml-0">
        {photos.map((photo, i) => (
          <CarouselItem key={photo} className="pl-0">
            {/* Plain img: these load straight from Airbnb */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${photo}?im_w=720`}
              alt={`${name}, photo ${i + 1} of ${photos.length}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/2] w-full bg-muted object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2" />
      <CarouselNext className="right-2" />
      <p className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white">
        {current + 1} / {photos.length}
      </p>
    </Carousel>
  );
}

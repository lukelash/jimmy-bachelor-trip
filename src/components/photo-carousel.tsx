"use client";

import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Shows a placeholder in place of a photo that fails to load
function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (unavailable)`}
        className="flex aspect-[3/2] w-full flex-col items-center justify-center gap-2 bg-muted text-muted-foreground"
      >
        <ImageOff aria-hidden className="size-12" />
        <p className="text-sm">Photo unavailable</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/2] w-full bg-muted">
      {/* Skeleton shown until this photo arrives */}
      {!loaded && (
        <div role="status" aria-label="Loading photo" className="absolute inset-0 animate-pulse bg-foreground/15" />
      )}
      {/* Plain img: these load straight from Airbnb */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        // Catches a load or failure that happened before the page became interactive
        ref={(img) => {
          if (!img?.complete) return;
          if (img.naturalWidth === 0) setFailed(true);
          else setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`relative size-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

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
            <Photo src={`${photo}?im_w=720`} alt={`${name}, photo ${i + 1} of ${photos.length}`} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 size-11 border-2 border-black/20 bg-white text-black shadow-lg shadow-black/60 hover:bg-amber-300 hover:text-black dark:border-black/20 dark:bg-white dark:hover:bg-amber-300 [&_svg:not([class*=size-])]:size-6" />
      <CarouselNext className="right-2 size-11 border-2 border-black/20 bg-white text-black shadow-lg shadow-black/60 hover:bg-amber-300 hover:text-black dark:border-black/20 dark:bg-white dark:hover:bg-amber-300 [&_svg:not([class*=size-])]:size-6" />
      <p className="absolute right-2 bottom-2 rounded-full bg-black/70 px-2 py-0.5 text-xs text-white">
        {current + 1} / {photos.length}
      </p>
    </Carousel>
  );
}

"use client";

import { useState } from "react";
import VenueMap from "@/components/venue-map";
import { activities } from "@/lib/itinerary";
import { cn } from "@/lib/utils";

const card = "w-full rounded-xl border bg-card p-4 text-left transition-colors hover:bg-muted";

export function ItineraryView() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    // Side by side on wide screens; on phones the map stays pinned above the list
    <div className="grid flex-1 content-start md:h-[calc(100dvh-3.5rem)] md:flex-none md:grid-cols-[1fr_2fr] md:content-stretch">
      <section className="p-4 md:overflow-y-auto">
        <h1 className="mb-4 text-2xl font-bold">Itinerary</h1>
        <ol className="space-y-3">
          <li>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-pressed={selected === null}
              className={cn(
                card,
                "border-emerald-600 bg-emerald-700 text-white hover:bg-emerald-600",
                selected === null && "ring-2 ring-emerald-400",
              )}
            >
              <p className="font-semibold">All venues</p>
              <p className="text-sm text-emerald-100">See every pin on the map</p>
            </button>
          </li>
          {activities.map((activity, i) => (
            <li key={activity.title}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className={cn(card, selected === i && "border-primary bg-muted")}
              >
                <p className="font-semibold">{i + 1}. {activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.venue}</p>
                {activity.tagline && <p className="mt-1 text-sm italic">{activity.tagline}</p>}
              </button>
            </li>
          ))}
        </ol>
      </section>
      {/* "isolate" keeps the map's internal layers from covering the rest of the page */}
      <section
        className="sticky top-0 isolate z-10 order-first h-[40dvh] border-b bg-background md:static md:order-none md:h-full md:border-b-0"
        aria-label="Map of venues"
      >
        <VenueMap selected={selected} onSelect={setSelected} />
      </section>
    </div>
  );
}

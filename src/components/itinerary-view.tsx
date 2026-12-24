"use client";

import { useState } from "react";
import { AdvancedMarker, APIProvider, Map, Pin } from "@vis.gl/react-google-maps";
import { activities } from "@/lib/itinerary";
import { cn } from "@/lib/utils";

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
// Starting view that fits every venue
const bounds = {
  north: Math.max(...activities.map((a) => a.lat)),
  south: Math.min(...activities.map((a) => a.lat)),
  east: Math.max(...activities.map((a) => a.lng)),
  west: Math.min(...activities.map((a) => a.lng)),
  padding: 40,
};

export function ItineraryView() {
  const [selected, setSelected] = useState<number | null>(null);
  const venue = selected === null ? null : activities[selected];

  return (
    // Side by side on wide screens; on phones the map stays pinned above the list
    <div className="grid flex-1 content-start md:content-stretch md:h-[calc(100dvh-3.5rem)] md:flex-none md:grid-cols-2">
      <section className="p-4 md:overflow-y-auto">
        <h1 className="mb-4 text-2xl font-bold">Itinerary</h1>
        <ol className="space-y-3">
          {activities.map((activity, i) => (
            <li key={activity.title}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                className={cn(
                  "w-full rounded-xl border bg-card p-4 text-left transition-colors hover:bg-muted",
                  selected === i && "border-primary bg-muted",
                )}
              >
                <p className="font-semibold">{i + 1}. {activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.venue}</p>
              </button>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="sticky top-0 z-10 order-first h-[40dvh] border-b bg-background md:static md:order-none md:h-full md:border-b-0"
        aria-label="Map of Milwaukee"
      >
        {apiKey ? (
          <APIProvider apiKey={apiKey}>
            <Map
              mapId="DEMO_MAP_ID"
              mapTypeId="hybrid"
              defaultBounds={bounds}
              gestureHandling="greedy"
            >
              {activities.map((activity, i) => (
                <AdvancedMarker
                  key={activity.title}
                  position={{ lat: activity.lat, lng: activity.lng }}
                  title={activity.venue}
                  onClick={() => setSelected(i)}
                  zIndex={selected === i ? 1 : 0}
                >
                  <Pin glyphText={String(i + 1)} scale={selected === i ? 1.5 : 1} />
                </AdvancedMarker>
              ))}
            </Map>
          </APIProvider>
        ) : (
          // Without an API key: a basic embedded map that shows one venue at a time
          <iframe
            title="Satellite map of Milwaukee"
            className="h-full w-full border-0"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              venue ? venue.address : "Milwaukee, WI",
            )}&t=k&z=${venue ? 16 : 12}&output=embed`}
          />
        )}
      </section>
    </div>
  );
}

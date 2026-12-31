"use client";

import { Fragment, useState } from "react";
import { Beer, ExternalLink, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import VenueMap, { type Pin } from "@/components/venue-map";
import { activities, type Activity } from "@/lib/itinerary";
import { cn } from "@/lib/utils";

// Activities are numbered in order; meals and the place we stay are not
const numbered = ({ stay, meal }: Activity) => !stay && !meal;
const numbers = activities.map((activity, i) =>
  numbered(activity) ? activities.slice(0, i + 1).filter(numbered).length : undefined,
);
// Venues and restaurants with a location
const pins = activities.flatMap<Pin>(({ venue, lat, lng, stay, restaurant }, index) => {
  if (restaurant) return [{ name: restaurant.name, lat: restaurant.lat, lng: restaurant.lng, index, meal: true }];
  if (lat === undefined || lng === undefined) return [];
  return [{ name: venue, lat, lng, index, stay, label: numbers[index]?.toString() }];
});

const card =
  "w-full rounded-xl border-2 border-amber-700/30 bg-amber-50/95 p-4 text-left shadow-md transition-colors hover:bg-amber-100 dark:border-amber-500/30 dark:bg-stone-900/90 dark:hover:bg-stone-800";
const chosen = "border-amber-600 bg-amber-100 dark:border-amber-400 dark:bg-stone-800";

function BookedBadge({ booked, status, className }: { booked: boolean; status?: string; className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        booked
          ? "border-green-700 text-green-800 dark:border-green-400 dark:text-green-300"
          : "text-stone-600 dark:text-stone-400",
        className,
      )}
    >
      {status ?? (booked ? "Booked" : "Not booked")}
    </Badge>
  );
}

// Bubbles rising behind the list, like a glass of beer
function Bubbles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="bubble absolute rounded-full border border-white/70 bg-white/30 dark:border-amber-200/40 dark:bg-amber-200/10"
          style={{
            left: `${(i * 29 + 3) % 97}%`,
            width: 6 + ((i * 11) % 18),
            height: 6 + ((i * 11) % 18),
            animationDuration: `${7 + ((i * 3) % 8)}s`,
            animationDelay: `-${(i * 5) % 13}s`,
          }}
        />
      ))}
    </div>
  );
}

export function ItineraryView() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    // Side by side on wide screens; on phones the map stays pinned above the list
    <div className="grid flex-1 content-start md:h-[calc(100dvh-3.5rem)] md:flex-none md:grid-cols-[1fr_2fr] md:content-stretch">
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 text-stone-900 dark:from-amber-950 dark:via-amber-900 dark:to-stone-950 dark:text-amber-50">
        <Bubbles />
        <div className="p-4 md:h-full md:overflow-y-auto">
        <h1 className="mb-4 flex items-center gap-2 font-serif text-3xl font-bold italic">
          <Beer aria-hidden className="size-8" />
          <span>Itinerary <span className="whitespace-nowrap">(March 12-14)</span></span>
        </h1>
        <ol className="space-y-3">
          <li>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-pressed={selected === null}
              className={cn(
                card,
                "border-amber-950 bg-amber-900 text-amber-50 hover:bg-amber-800 dark:border-amber-300 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400",
                selected === null && "ring-2 ring-white dark:ring-amber-200",
              )}
            >
              <p className="font-serif text-lg font-semibold">All venues</p>
              <p className="text-sm opacity-90">See every pin on the map</p>
            </button>
          </li>
          {activities.map((activity, i) => (
            <Fragment key={`${activity.day}-${activity.title}`}>
            {activity.day && activity.day !== activities[i - 1]?.day && (
              <li className="pt-3">
                <h2 className="font-serif text-2xl font-bold italic">{activity.day}</h2>
              </li>
            )}
            {activity.meal ? (
              <li className={cn(card, selected === i && "ring-2 ring-amber-300", "relative flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-dashed border-amber-800/50 bg-[#e3c9a0] py-2 text-stone-900 shadow-none hover:bg-[#e3c9a0] dark:border-amber-800/60 dark:bg-[#d2b48c] dark:hover:bg-[#d2b48c]")}>
                {activity.restaurant && (
                  // Covers the card, so tapping anywhere but a link moves the map
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-pressed={selected === i}
                    aria-label={`Show ${activity.restaurant.name} on the map`}
                    className="absolute inset-0 rounded-xl"
                  />
                )}
                <p className="flex items-center gap-2 font-serif font-semibold">
                  <Utensils aria-hidden className="size-4" />
                  {activity.title}
                </p>
                <BookedBadge
                  booked={activity.booked}
                  className={activity.booked ? "dark:border-green-800 dark:text-green-900" : "border-stone-700/50 text-stone-800 dark:border-stone-700/50 dark:text-stone-800"}
                />
                {activity.restaurant && (
                  <p className="w-full text-sm">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${activity.restaurant.name}, ${activity.restaurant.address}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-1 py-1 font-medium underline underline-offset-4"
                    >
                      {activity.restaurant.name}
                      <ExternalLink className="size-3.5" aria-hidden />
                      <span className="sr-only">on Google Maps</span>
                    </a>
                    <span className="block">{activity.restaurant.price}</span>
                    {activity.restaurant.website && (
                      <a
                        href={activity.restaurant.website.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-flex items-center gap-1 py-1 underline underline-offset-4"
                      >
                        {activity.restaurant.website.label}
                        <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    )}
                  </p>
                )}
              </li>
            ) : (
            <li className={cn(card, "relative", selected === i && chosen, activity.stay && "border-blue-600 dark:border-blue-500")}>
              {/* Covers the whole card, so tapping anywhere but the link moves the map */}
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                aria-label={`Show ${activity.venue} on the map`}
                className="absolute inset-0 rounded-xl"
              />
              <p className="pr-24 font-serif text-lg font-semibold">{numbers[i] && `${numbers[i]}. `}{activity.title}</p>
              <p className="text-sm text-stone-600 dark:text-amber-200/70">{activity.venue}</p>
              {activity.tagline && <p className="mt-1 text-sm italic">{activity.tagline}</p>}
              <BookedBadge booked={activity.booked} status={activity.status} className="absolute top-3 right-3" />
              {activity.stay && activity.address && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-1 block w-fit py-1 text-sm underline underline-offset-4"
                >
                  {activity.address}
                </a>
              )}
              {activity.link && (
                <a
                  href={activity.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-2 inline-flex items-center gap-1 py-1 text-sm underline underline-offset-4"
                >
                  {activity.link.includes("google.com/maps") ? "View on Google Maps" : "Visit website"}
                  <ExternalLink className="size-3.5" aria-hidden />
                  <span className="sr-only">for {activity.venue}</span>
                </a>
              )}
              {activity.groceries && (
                // "relative" keeps it tappable above the card's map button
                <Accordion className="relative mt-2 border-t">
                  <AccordionItem value="groceries">
                    <AccordionTrigger>Grocery list</AccordionTrigger>
                    <AccordionContent>
                      {activity.groceries.map(({ recipe, items }) => (
                        <section key={recipe} className="mb-2">
                          <h3 className="mb-1 font-semibold">{recipe}</h3>
                          <ul className="list-disc space-y-1 pl-5">
                            {items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}
            </li>
            )}
            </Fragment>
          ))}
        </ol>
        </div>
      </section>
      {/* "isolate" keeps the map's internal layers from covering the rest of the page */}
      <section
        className="sticky top-0 isolate z-10 order-first h-[40dvh] border-b bg-background md:static md:order-none md:h-full md:border-b-0"
        aria-label="Map of venues"
      >
        <VenueMap pins={pins} zoom={13} selected={selected} onSelect={setSelected} />
      </section>
    </div>
  );
}

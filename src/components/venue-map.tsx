"use client";

import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import { activities } from "@/lib/itinerary";

// Esri satellite imagery plus its road and place-name overlays (no API key)
const esri = "https://server.arcgisonline.com/ArcGIS/rest/services";
const layers = [
  "World_Imagery",
  "Reference/World_Transportation",
  "Reference/World_Boundaries_and_Places",
];

const pinSize = 28;

// Venues with a location, keeping each one's number from the itinerary list
const pinned = activities.flatMap(({ venue, lat, lng }, index) =>
  lat === undefined || lng === undefined ? [] : [{ venue, lat, lng, index }],
);

// Nudges pins that would overlap at this zoom level apart, so every number stays readable.
// Returns each pin's shift in pixels from its true position.
function spread(points: { x: number; y: number }[]) {
  const moved = points.map((p) => ({ x: p.x, y: p.y }));
  for (let pass = 0; pass < 50; pass++) {
    for (let i = 0; i < moved.length; i++) {
      for (let j = i + 1; j < moved.length; j++) {
        const dx = moved[j].x - moved[i].x;
        const dy = moved[j].y - moved[i].y;
        const distance = Math.hypot(dx, dy);
        const overlap = pinSize + 2 - distance;
        if (overlap <= 0) continue;
        // Pins at the exact same spot separate sideways
        const ux = distance ? dx / distance : 1;
        const uy = distance ? dy / distance : 0;
        moved[i].x -= (ux * overlap) / 2;
        moved[i].y -= (uy * overlap) / 2;
        moved[j].x += (ux * overlap) / 2;
        moved[j].y += (uy * overlap) / 2;
      }
    }
  }
  return moved.map((p, i) => ({ x: p.x - points[i].x, y: p.y - points[i].y }));
}

type Props = {
  // null shows every venue at once
  selected: number | null;
  onSelect: (index: number) => void;
};

export default function VenueMap({ selected, onSelect }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [leaflet, setLeaflet] = useState<{ L: typeof Leaflet; map: Leaflet.Map } | null>(null);
  const markers = useRef<Leaflet.Marker[]>([]);

  useEffect(() => {
    let map: Leaflet.Map | undefined;
    let cancelled = false;
    // Leaflet needs the browser, so load it after the page is mounted
    import("leaflet").then((L) => {
      if (cancelled || !container.current) return;
      map = L.map(container.current);
      for (const layer of layers) {
        L.tileLayer(`${esri}/${layer}/MapServer/tile/{z}/{y}/{x}`, {
          maxZoom: 18,
          // Fade the road overlay so it does not compete with the pins
          opacity: layer.endsWith("World_Transportation") ? 0.35 : 1,
          attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics",
        }).addTo(map);
      }
      setLeaflet({ L, map });
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  useEffect(() => {
    if (!leaflet) return;
    const { L, map } = leaflet;
    const pin = (i: number, x = 0, y = 0) =>
      L.divIcon({
        className: "venue-pin",
        html: `<span>${pinned[i].index + 1}</span>`,
        iconSize: [pinSize, pinSize],
        iconAnchor: [pinSize / 2 - x, pinSize / 2 - y],
      });
    markers.current = pinned.map(({ venue, lat, lng, index }, i) =>
      L.marker([lat, lng], {
        title: venue,
        icon: pin(i),
      })
        .bindTooltip(venue, { direction: "top", offset: [0, -14] })
        .on("click", () => onSelect(index))
        .addTo(map),
    );
    const arrange = () => {
      const zoom = map.getZoom();
      const shifts = spread(pinned.map((p) => map.project([p.lat, p.lng], zoom)));
      markers.current.forEach((marker, i) => {
        const selectedPin = marker.getElement()?.classList.contains("is-selected");
        marker.setIcon(pin(i, shifts[i].x, shifts[i].y));
        marker.getElement()?.classList.toggle("is-selected", !!selectedPin);
      });
    };
    map.on("zoomend", arrange);
    return () => {
      map.off("zoomend", arrange);
      markers.current.forEach((marker) => marker.remove());
    };
  }, [leaflet, onSelect]);

  useEffect(() => {
    if (!leaflet || !container.current) return;
    const { L, map } = leaflet;
    const show = () => {
      map.invalidateSize();
      const target = pinned.find((p) => p.index === selected);
      if (target) {
        map.setView([target.lat, target.lng], 16);
      } else {
        // "All venues", or a venue with no pin
        map.fitBounds(L.latLngBounds(pinned.map((p) => [p.lat, p.lng])), { padding: [30, 30] });
      }
    };
    markers.current.forEach((marker, i) => {
      const isSelected = pinned[i].index === selected;
      marker.setZIndexOffset(isSelected ? 1000 : 0);
      marker.getElement()?.classList.toggle("is-selected", isSelected);
    });
    // Also runs once right away, and again if the map area changes size
    const observer = new ResizeObserver(show);
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [leaflet, selected]);

  return <div ref={container} className="h-full w-full" />;
}

// PLACEHOLDER itinerary: replace with the real venues.
// lat/lng place the map pins (right-click a spot in Google Maps to copy them).
export type Activity = {
  day: string;
  time: string;
  title: string;
  venue: string;
  lat: number;
  lng: number;
};

export const activities: Activity[] = [
  { day: "Friday", time: "6:00 PM", title: "Kickoff dinner", venue: "Milwaukee Public Market", lat: 43.0350, lng: -87.9092 },
  { day: "Saturday", time: "11:00 AM", title: "Brewery tour", venue: "Lakefront Brewery", lat: 43.0546, lng: -87.9050 },
  { day: "Saturday", time: "2:00 PM", title: "Beach games", venue: "Bradford Beach", lat: 43.0622, lng: -87.8720 },
  { day: "Saturday", time: "7:00 PM", title: "Ball game", venue: "American Family Field", lat: 43.0280, lng: -87.9712 },
  { day: "Sunday", time: "10:00 AM", title: "Museum visit", venue: "Harley-Davidson Museum", lat: 43.0319, lng: -87.9165 },
];

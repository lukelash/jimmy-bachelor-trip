// lat/lng place the map pins; leave them out for a venue with no pin.
export type Activity = {
  title: string;
  venue: string;
  tagline?: string;
  address?: string;
  lat?: number;
  lng?: number;
};

export const activities: Activity[] = [
  { title: "Brewery visit", venue: "Lakefront Brewery", tagline: "Brewery tour with drinks included", address: "1872 N Commerce St, Milwaukee, WI 53212", lat: 43.0547, lng: -87.9052 },
  { title: "Skydiving", venue: "Skydive Midwest Skydiving Center", address: "13851 56th Rd, Sturtevant, WI 53177", lat: 42.7046, lng: -87.9566 },
  { title: "Clay shooting", venue: "Waukesha Gun Club", address: "N22W23170 Watertown Rd, Waukesha, WI 53188", lat: 43.0608, lng: -88.2086 },
  { title: "Paintball", venue: "Siege Paintball", address: "W224S10030 Big Bend Dr, Big Bend, WI 53103", lat: 42.8616, lng: -88.1969 },
  { title: "Indoor wiffle ball", venue: "Broken Bat Brewing Co.", address: "135 E Pittsburgh Ave, Milwaukee, WI 53204", lat: 43.0291, lng: -87.91 },
  { title: "St. Patrick's parade and drinks", venue: "Parade start, downtown Milwaukee", address: "W Wisconsin Ave & N Dr Martin Luther King Jr Dr, Milwaukee, WI", lat: 43.0389, lng: -87.9166 },
  { title: "Go-karting", venue: "K1 Speed", address: "W229N1400 Westwood Dr, Waukesha, WI 53186", lat: 43.0502, lng: -88.2055 },
  { title: "WhirlyBall", venue: "WhirlyBall Brookfield", address: "185 S Moorland Rd, Brookfield, WI 53005", lat: 43.0304, lng: -88.11 },
  { title: "Play pool", venue: "Romine's High Pockets", address: "6125 S 27th St, Milwaukee, WI 53221", lat: 42.9335, lng: -87.9515 },
  { title: "Weekend-long goon sesh", venue: "Milwaukee Police Department", address: "749 W State St, Milwaukee, WI 53233", lat: 43.0431, lng: -87.9187 },
  { title: "Drinking, hot tubbing and grilling meat", venue: "Airbnb TBD" },
];

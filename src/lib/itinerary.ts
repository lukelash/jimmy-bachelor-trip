// lat/lng place the map pins; leave them out for a venue with no pin.
export type Activity = {
  // Where we sleep: shown without a number, with its own pin color
  // Set to true once it is reserved
  booked: boolean;
  // Pill wording to show instead of Booked / Not booked
  status?: string;
  stay?: boolean;
  // A meal: a shorter card with no number, venue or pin
  meal?: boolean;
  // Where a meal is planned; price is an estimate per person
  restaurant?: { name: string; price: string; address: string; lat: number; lng: number; website?: { label: string; url: string } };
  // Shown in the card's "Grocery list" accordion
  groceries?: { recipe: string; items: string[] }[];
  // Heading the card sits under. Keep cards with the same day next to each other.
  day?: "Friday" | "Saturday" | "Sunday" | "All weekend" | "Extra activities?";
  title: string;
  venue: string;
  tagline?: string;
  link?: string;
  address?: string;
  lat?: number;
  lng?: number;
};

// Grouped by recipe. Sandwich quantities are two each for six people.
const groceries = [
  {
    recipe: "Breakfast sandwiches",
    items: [
      "English muffins (12)",
      "Eggs (12)",
      "Sliced cheese (12 slices)",
      "Bacon or sausage patties (2 packs)",
      "Butter",
      "Salt and pepper",
      "Hot sauce or ketchup",
    ],
  },
  { recipe: "Booze", items: ["Beer"] },
];

export const activities: Activity[] = [
  { stay: true, title: "Airbnb", venue: "Courtyard and arcade home", address: "2979 North Bremen Street, Milwaukee, WI 53212, United States", link: "https://www.airbnb.com/rooms/1394916811179419107", lat: 43.0728, lng: -87.90055, booked: true, groceries },
  { day: "Friday", meal: true, title: "Dinner", venue: "", booked: false, restaurant: { name: "Lakefront Brewery Fish Fry", price: "$30-45/person", lat: 43.0547, lng: -87.9052, address: "1872 N Commerce St, Milwaukee, WI 53212", website: { label: "Fish fry page", url: "https://lakefrontbrewery.com/beer-hall/food#friday-fish-fry" } } },
  { day: "Friday", title: "Bar night", venue: "Brady Street or Bay View", booked: false },
  { day: "Saturday", meal: true, title: "Breakfast", venue: "", booked: false, restaurant: { name: "Uncle Wolfie's Breakfast Tavern", price: "$25-35/person", lat: 43.054, lng: -87.9086, address: "234 E Vine St, Milwaukee, WI 53212" } },
  { day: "Saturday", title: "St. Patrick's parade and drinks", venue: "Parade start, downtown Milwaukee", link: "https://saintpatricksparade.org/parade-route", address: "W Wisconsin Ave & N Dr Martin Luther King Jr Dr, Milwaukee, WI", lat: 43.0389, lng: -87.9166, booked: false },
  { day: "Saturday", meal: true, title: "Lunch", venue: "", booked: false, restaurant: { name: "Nessun Dorma", price: "$25-35/person", lat: 43.0692, lng: -87.8989, address: "2778 N Weil St, Milwaukee, WI 53212" } },
  { day: "Saturday", title: "Brewery visit", venue: "Lakefront Brewery", link: "https://lakefrontbrewery.com", tagline: "Brewery tour with some drinks included", address: "1872 N Commerce St, Milwaukee, WI 53212", lat: 43.0547, lng: -87.9052, booked: false },
  { day: "Saturday", title: "Indoor wiffle ball", venue: "Broken Bat Brewing Co.", link: "https://brokenbatbrewery.com", address: "135 E Pittsburgh Ave, Milwaukee, WI 53204", lat: 43.0291, lng: -87.91, booked: false },
  { day: "Saturday", meal: true, title: "Dinner", venue: "", booked: false, restaurant: { name: "Five O'Clock Steakhouse", price: "$100-160/person", lat: 43.0435, lng: -87.9434, address: "2416 W State St, Milwaukee, WI 53233" } },
  { day: "Saturday", title: "Play pool", venue: "Romine's High Pockets", link: "https://www.google.com/maps/search/?api=1&query=Romine%27s+High+Pockets+6125+S+27th+St", address: "6125 S 27th St, Milwaukee, WI 53221", lat: 42.9335, lng: -87.9515, booked: false },
  { day: "Sunday", meal: true, title: "Breakfast", venue: "", booked: false, restaurant: { name: "Comet Cafe", price: "$20-30/person", lat: 43.0561, lng: -87.8896, address: "1947 N Farwell Ave, Milwaukee, WI 53202" } },
  { day: "Sunday", title: "WhirlyBall", venue: "WhirlyBall Brookfield", link: "https://www.whirlyball.com/brookfield", address: "185 S Moorland Rd, Brookfield, WI 53005", lat: 43.0304, lng: -88.11, booked: false },
  { day: "Sunday", meal: true, title: "Lunch", venue: "", booked: false, restaurant: { name: "Vier North", price: "$25-35/person", lat: 43.0605, lng: -87.8872, address: "1832 E North Ave, Milwaukee, WI 53202" } },
  { day: "Sunday", title: "Clay shooting", venue: "Waukesha Gun Club", link: "https://www.waukeshagunclub.org", address: "N22W23170 Watertown Rd, Waukesha, WI 53188", lat: 43.0608, lng: -88.2086, booked: false },
  { day: "All weekend", title: "Getting arrested", venue: "Milwaukee Police Department", link: "https://city.milwaukee.gov/police", address: "749 W State St, Milwaukee, WI 53233", lat: 43.0431, lng: -87.9187, booked: false },
  { day: "Extra activities?", title: "Skydiving", venue: "Skydive Midwest Skydiving Center", link: "https://skydivemidwest.com", address: "13851 56th Rd, Sturtevant, WI 53177", lat: 42.7046, lng: -87.9566, booked: false },
  { day: "Extra activities?", title: "Paintball", venue: "Siege Paintball", link: "https://siegepb.com", address: "W224S10030 Big Bend Dr, Big Bend, WI 53103", lat: 42.8616, lng: -88.1969, booked: false },
  { day: "Extra activities?", title: "Go-karting", venue: "K1 Speed", link: "https://www.k1speed.com/milwaukee-location.html", address: "W229N1400 Westwood Dr, Waukesha, WI 53186", lat: 43.0502, lng: -88.2055, booked: false },
];

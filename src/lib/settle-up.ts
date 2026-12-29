// Lucas fronts the costs. Edit amounts here (in dollars); there are no inputs on the site.

// Alphabetical: the page lists people in this order
export const people = ["Jimmy", "Lucas", "Mark", "Nick", "Patrick", "Svilen"] as const;
export type Person = (typeof people)[number];
export const payer: Person = "Lucas";

export type Expense = {
  name: string;
  paid: number; // total Lucas paid; 0 until paid
  split?: Person[]; // who shares it; everyone if left out
};

export const expenses: Expense[] = [
  { name: "Airbnb", paid: 1604.62 },
  { name: "Friday dinner", paid: 0 },
  { name: "Bar night", paid: 0 },
  { name: "Saturday breakfast", paid: 0 },
  { name: "St. Patrick's parade and drinks", paid: 0 },
  { name: "Saturday lunch", paid: 0 },
  { name: "Brewery visit", paid: 0 },
  { name: "Indoor wiffle ball", paid: 0 },
  { name: "Saturday dinner", paid: 0 },
  { name: "Play pool", paid: 0 },
  { name: "Sunday breakfast", paid: 0 },
  { name: "WhirlyBall", paid: 0 },
  { name: "Sunday lunch", paid: 0 },
  { name: "Clay shooting", paid: 0 },
];

// Money Lucas has received back, e.g. { from: "Nick", amount: 50 }
export const repayments: { from: Person; amount: number }[] = [];

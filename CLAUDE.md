@AGENTS.md

# Project decisions

This repo and site are public. Keep personal details out, including door codes. The booked Airbnb's street address is shown on the itinerary at the owner's request; add no other lodging addresses.

## Workflow
- Publish each finished change: build, commit, push to `main`, and check that the deploy succeeds.
- Hosting is a static export on GitHub Pages. Use only free services that need no payment details.

## Site
- Next.js, shadcn, TypeScript, Tailwind. Dark mode only.
- Must work well on phones and desktops.
- Nav bar links to Itinerary and Lodging only. `/questions` has no nav bar and nothing links to it.

## Itinerary
- Cards are grouped by day (`day` in `src/lib/itinerary.ts`), with no clock times; the page title carries the trip dates. Unscheduled activities go under "Extra activities?" at the bottom; never delete them.
- Days have short meal cards (`meal`) with only the restaurant name, estimated price per person and a maps link (plus a restaurant page link where given); no number. Their map pins are tan with a fork.
- Each card shows Booked or Not booked (`booked` in `src/lib/itinerary.ts`). The Airbnb card (`stay`) is first, unnumbered, with a pin that is always blue.
- Venue list takes one third of the width, map two thirds. On phones the map stays on top.
- "All venues" view shows every pin. Venues without a location get no pin.
- Each real venue card links to the venue.
- Brew City theme (amber, bubbles). Keep the map's road overlay faint.

## Questions
- Love theme. Pick Jimmy's or Kenz's party; 10 questions each. Cubs logos drift in the background. Progress is kept in session storage.
- The partner's answer and photo appear on "Show answer", without moving the question text.
- No "Switch party" button.
- Current questions and answers are placeholders until real ones are provided.

## Checking prices
- Run `npm run prices` (needs Edge). It rewrites `src/lib/prices.json`, which the lodging page shows. Then publish.
- Covers Friday to Sunday of each March 2027 weekend, 6 guests. Edit dates in `scripts/check-prices.mjs`.
- Price per person is always the total divided by 6.
- If it reports unread prices, Airbnb may have blocked it or changed its page. Don't work around a block.

## Lodging
- Six guests, no bed sharing: list only homes with at least six beds. Trundles and sofa beds count.
- Preferred: a hot tub, a grill, plenty of room for drinking, and a location central to the venues.
- Homes that ban parties may be listed, but their card must say so (`noParties` in `src/lib/lodging.ts`).
- Listing photos are linked from Airbnb, not copied, with a placeholder if one fails.
- Map on the right (on top on phones) with numbered pins matching the listing cards. Locations are approximate.
- The home on the itinerary (`stay` link) is listed first on a gold card with a star banner.

## Settle up
- `/itinerary/settle-up`: what Lucas paid and who still owes. No inputs; amounts are edited in `src/lib/settle-up.ts`. Names stay alphabetical. Each person's share is rounded down to the cent; totals are always exact.

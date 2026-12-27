@AGENTS.md

# Project decisions

This repo and site are public. Keep personal details out, including street addresses of lodging and door codes.

## Workflow
- Publish each finished change: build, commit, push to `main`, and check that the deploy succeeds.
- Hosting is a static export on GitHub Pages. Use only free services that need no payment details.

## Site
- Next.js, shadcn, TypeScript, Tailwind. Dark mode only, no nav bar.
- Must work well on phones and desktops.
- No links between pages. `/itinerary`, `/questions` and `/lodging` are reached by URL.

## Itinerary
- No dates or times; the schedule isn't set.
- Venue list takes one third of the width, map two thirds. On phones the map stays on top.
- "All venues" view shows every pin. Venues without a location get no pin.
- Each real venue card links to the venue.
- Brew City theme (amber, bubbles). Keep the map's road overlay faint.

## Questions
- Love theme. Pick Jimmy's or Kenz's party; 10 questions each.
- The partner's answer and photo appear on "Show answer", without moving the question text.
- No "Switch party" button.
- Current questions and answers are placeholders until real ones are provided.

## Lodging
- Six guests, no bed sharing: list only homes with at least six beds. A hot tub is preferred.
- Listing photos are linked from Airbnb, not copied, with a placeholder if one fails.
- Map on the right (on top on phones) with numbered pins matching the listing cards. Locations are approximate.

# Jimmy's Bachelor Trip

Live site: https://lukelash.github.io/jimmy-bachelor-trip/

## Run locally

    npm install
    npm run dev

## Edit the content

- Venues: `src/lib/itinerary.ts`
- Questions and answers: `src/lib/questions.ts`
- Lodging: `src/lib/lodging.ts`

Pages: `/itinerary`, `/questions`, `/lodging`. Project decisions are in `CLAUDE.md`.

Pushing to `main` publishes the site.

## Update lodging prices

    npm run prices

This checks Airbnb using Microsoft Edge and saves to `src/lib/prices.json`. Commit and push to publish.

## Map

The map uses [Leaflet](https://leafletjs.com) with Esri satellite imagery. No API key is needed.

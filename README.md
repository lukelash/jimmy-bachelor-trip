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

## Map

The map uses [Leaflet](https://leafletjs.com) with Esri satellite imagery. No API key is needed.

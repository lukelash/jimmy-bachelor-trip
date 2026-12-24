# Jimmy's Bachelor Trip

Live site: https://lukelash.github.io/Jimmy-Bachelor-Trip/

## Run locally

    npm install
    npm run dev

## Edit the content

- Venues: `src/lib/itinerary.ts`
- Questions and answers: `src/lib/questions.ts`

Pushing to `main` publishes the site.

## Google Maps pins

Set a repository variable named `GOOGLE_MAPS_API_KEY` to a Maps JavaScript API key, then re-run the deploy workflow.
For local development, put `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...` in `.env.local`.
Without a key, the map shows only the selected venue.

The key is visible in the published site, so restrict it to the site's address and to the Maps JavaScript API.

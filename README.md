# Karvaan Peaks

A travel website for small-group mountain trips in northern Pakistan. Built with Next.js, React, TypeScript and Tailwind CSS.

Karvaan Peaks is a concept brand. Trips, prices and contact details are samples.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, use `npm run build` and then `npm start`.

## What is inside

- **Home**: a month picker that shows which trips are open, and a Karakoram Highway section where the altitude climbs as you scroll
- **Trips**: six trips with a difficulty filter, and a page for each with an altitude profile and day-by-day plan
- **When to go**: a season calendar and common questions
- **How we travel** and **Plan a trip**

## Change the content

| What | Where |
| --- | --- |
| Trips, prices, altitudes, itineraries | `src/data/trips.ts` |
| Photos, alt text and credits | `src/data/photos.ts` and `public/images` |
| Email address and menu | `src/data/site.ts` |
| Colours and fonts | `src/app/globals.css` |

The enquiry form opens the visitor's email app with the message filled in. It does not store or send anything itself, so set a real address in `src/data/site.ts` before launch.

Altitudes are approximate. Check road, permit and visa rules before using any itinerary for a real trip.

## Photos

Photos are from Pexels and Unsplash under their free licences. Photographers are credited in `src/data/photos.ts` and on the `/credits` page.

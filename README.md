# Karvaan Peaks

A travel website for small-group mountain trips in northern Pakistan. Built with Next.js, React, TypeScript and Tailwind CSS.

Karvaan Peaks is a concept brand. Trips, prices and contact details are samples.

## Demo

[![Karvaan Peaks home page](screenshots/01-home.jpg)](https://aliahmedkhoso.dev/videos/karvaan-peaks-travel-website.mp4)

Click the picture to play the demo video, with voiceover.

## Screenshots

| | |
| --- | --- |
| ![Home month picker](screenshots/02-home-month-picker.jpg) | ![Home highway climb](screenshots/03-home-highway-climb.jpg) |
| ![Trips](screenshots/04-trips.jpg) | ![Trip details](screenshots/05-trip-details.jpg) |
| ![Trip altitude profile](screenshots/06-trip-altitude-profile.jpg) | ![When to go](screenshots/07-when-to-go.jpg) |
| ![Plan a trip](screenshots/08-plan-a-trip.jpg) |  |

On a phone:

<img src="screenshots/09-mobile-home.jpg" alt="Mobile home" width="240"> <img src="screenshots/10-mobile-trip.jpg" alt="Mobile trip" width="240">

## Download the project

**Clone it with Git:**

```bash
git clone https://github.com/Ali-Khoso/karvaan-peaks-travel-website.git
cd karvaan-peaks-travel-website
```

**Or download it without Git:** click the green **Code** button at the top of this page, choose **Download ZIP**, extract it and open the `karvaan-peaks-travel-website-main` folder.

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

## Where the pictures live

| Folder | What goes in it |
| --- | --- |
| `screenshots/` | Screenshots of the running website only |
| `public/images/` | Trip photos used by the website |
| `src/app/icon.svg` | The browser tab icon |

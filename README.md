# Kitbag

Packing lists for trips, built with Next.js and TypeScript. Trips and packed-item progress stay in `localStorage`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## What you can do

- Keep **multiple trips** with destination, start/end dates, weather tag, and trip type
- Generate items from **weekend**, **flight**, and **beach** templates (skips names already on the trip)
- Group by **clothes / docs / toiletries / electronics / misc**, set **quantity**, tick **packed**
- **Add, edit, delete** items; **create, edit, delete** trips
- See **progress %** on the trip list and on the bag
- **Duplicate** a trip; **copy as text** (and a plain-text preview)
- **Search** items across trips; filter a bag by category or packed/open
- **Settings** restores the seed snapshot

## Seed data

First visit writes two trips:

1. **Kochi (from Bengaluru)** — flight, rain, 12–16 Jun 2026, almost packed (insurance card and cabin spare clothes still open)
2. **Gokarna** — weekend, hot, 3–5 Jul 2026, **empty list** so you can apply a template

## Other paths

- Empty trip list after you delete everything — create a trip from the header
- Trip URL with an unknown id — “trip not found”
- Search with no hits — “nothing matches”
- Corrupt `localStorage` — error banner; restore seed
- Invalid trip dates — inline form error

## Layout

- `src/domain` — types, templates, progress, share text, queries
- `src/data` — seed, `localStorage`, store
- `src/ui` — screens
- `src/app` — routes

## Preview

![Kitbag trip packing list](docs/screenshot.png)

## License

MIT — see [LICENSE](LICENSE).

Weather is a manually selected trip tag; the current app does not fetch a weather forecast.

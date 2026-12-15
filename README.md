# Himalayan Trip & Taxi

A site for Abhishek Kumar's travel agency in Dharamshala, Himachal Pradesh: trips,
treks and a taxi service. A white, quiet page with capitalised Garamond
headlines, full-bleed photography of Himachal and a pine-green footer. Visitors
browse trips by season, pick a start date, book in three steps and see their
requests again later. Prices show in rupees or another currency from the picker.

Screens: home, trips (season, pace and sort filters), trip detail (day by day,
included, live start dates), booking (trip, extras, details, with a running
total), taxi and stays (cabs, rooms, amenities, gallery lightbox), things to do
(season filter, detail dialog, month calendar), travel notes and article, about
us, contact (enquiry form, map, FAQ), my trips, a 404 and a style guide at
`/styleguide` (also linked from the footer).

The photos in `public/images` come from the owner's own collection: Manali,
McLeodganj, Triund, Indrahar Pass, Solang, Kasol and the tea gardens.

## Run it

```sh
bun install
bun run dev        # Vite + the Worker in workerd
bun run build      # dist/client (assets) + the Worker bundle
bun run typecheck
```

## Edit it

- `src/data.ts` holds every string, price, trip, car, room, activity, post, FAQ
  and testimonial. Start there. Prices are in rupees; `CURRENCIES` holds the
  display rates.
- `src/lib/images.ts` routes every photograph through one map (`IMAGES`) with
  its alt text. Replace the files in `public/images` with new photography,
  keeping the keys.
- `src/styles.css` holds the design tokens (colours, radii, shadows, motion,
  fonts). `/styleguide` renders every token and component in every state.
- `src/components/` is the design system; `src/pages/` are the screens.
- `src/shared/` is shared by the pages and the Worker: start dates
  (`dates.ts`, computed from today so the calendar never goes stale) and
  validation plus the price quote (`validation.ts`).

## State and server routes

The site keeps its own state in `localStorage` (`himalayan.*` keys): bookings
made in this browser, the chosen currency and an unfinished booking draft.

`src/worker/index.ts` is the Cloudflare Worker:

| Route | What it does |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `GET /api/retreats/:slug/arrivals` | Start dates with places left; 404 for an unknown trip |
| `POST /api/bookings` | Validates the booking and returns a reference and the rupee total (201, 400, 422) |
| `POST /api/enquiries` | Validates the contact form and returns a reference |
| `POST /api/subscribe` | Validates a newsletter email |

They validate and acknowledge but keep nothing: connect them to email, a
booking system or a D1 table to store requests.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`,
deploy it with the `sites_deploy` tool from this directory.

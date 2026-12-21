# abuja-december-events

**Detty December 2026 Abuja Events & Tickets**: a one-page guide to Abuja's December 2026 concerts, parties, Christmas villages, family days and New Year's Eve plans, with dates, venues, prices and official ticket links.

The layout follows a curated-collection style: a cover banner, date sections, a masonry card grid, plus list and gallery views, "Jump to section", filters and search.

## Features

- **60 events** across 8 date sections (Dec 1–6 through New Year's Day), each checked against at least one public source.
- **Grid, list and gallery views.** Your choice is remembered on your device.
- **Search** (press `/` to focus) across titles, descriptions, venues and organisers.
- **Filters** by category (Concerts, Parties & nightlife, Christmas & family, Food & markets, Arts & culture, Comedy & theatre, Sport), plus upcoming only, free entry, has a ticket link and your saved finds.
- **Event detail pop-up** with date, time, venue, price, organiser and Instagram/X handle. It also has buttons for tickets, the source page, add to calendar (.ics) and share. Each event has its own link (`#find=event-id`).
- **Live status tags**: *Today*, *On now* and *Past* are worked out from the current date in Abuja time.
- **Download every upcoming event** as one calendar file from the Menu.
- Plain HTML, CSS and JS with no build step. It works from `file://` or any static host.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / root. The site will be at
`https://moses-onche.github.io/abuja-december-events/`.

## Add or edit an event

All content is in [`data/events.js`](data/events.js). Copy an existing entry and change it:

```js
{
  id: "unique-slug",                 // used in the share link
  section: "dec-20-22",              // one of the SECTIONS ids
  title: "Event name (Dec 21)",
  desc: "Venue: ... What it is. Prices.",
  start: "2026-12-21", end: "2026-12-22",   // end is optional
  time: "7:00 PM", venue: "Bali Abuja, City Park", price: "From ₦10,000",
  tickets: "https://...",            // official ticket link (optional)
  source: "https://...",             // where the details were checked (required)
  organiser: "...", ig: "instagramhandle",   // optional
  cats: ["concert", "party"],
  cover: { tone: 3, kicker: "Friday night", big: "BIG TITLE", sub: "Venue · Date" }  // optional poster
}
```

`tone` picks one of 11 colour schemes (0–10) for the generated poster. Cards without `cover` show text only.

To change the page title, curator name, intro text or the "Suggest an event" link, edit `window.COLLECTION` at the top of the same file.

## Sources

Event details were collected on 18 December 2026 from organisers' ticket pages (Apitix, Tix Africa, The Party Company, Ticki, Selar, Candle & Strings), organiser posts on Instagram and X, and public listings and guides (Visit Abuja, Abuja City, The Rio Times, TheCable Lifestyle, New Telegraph, Legit.ng, AllEvents). The site footer lists every source link. Where sources disagree (for example the Odumodublvck date, or the venue for the Made-in-Nigeria Export Exhibition), the card says so.

December details change quickly, so confirm with the organiser before you go and only buy from official links.

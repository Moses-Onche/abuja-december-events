# abuja-december-events

**Detty December 2026 Abuja Events & Tickets**: a one-page guide to Abuja's December 2026 concerts, parties, Christmas villages, family days and New Year's Eve plans, with dates, venues, prices and official ticket links.

The layout follows a curated-collection style: a cover banner, date sections, a masonry card grid, plus list and gallery views, "Jump to section", filters and search.

## Features

- **Upcoming events only.** An event drops off the page once its last day has passed in Abuja time, and empty sections disappear with it. A page left open past midnight reloads itself. You never need to delete old entries by hand.
- **A ticket button on every card.** Depending on how the organiser sells, it says Get tickets, RSVP, Reserve, Call to book or Text for tickets. The price is shown next to it, and the full ticket tiers are in the event pop-up.
- **Organiser flyers** from their Instagram, X or official pages, stored in `assets/flyers/`. Events without a usable flyer get a generated poster.
- **Compact cards in a staggered grid.** Heights vary with each flyer's shape, but every card stays short: the flyer, date, title, venue, a two-line description, the price and a ticket button. Click a card for the full details.
- **Grid, list and gallery views.** Your choice is remembered on your device.
- **Search** (press `/` to focus) across titles, descriptions, venues and organisers.
- **Filters** by category (Concerts, Parties & nightlife, Christmas & family, Dinners & brunches, Arts & culture, Comedy & theatre), plus family friendly, free entry, has a ticket link and your saved finds.
- **Event detail pop-up** with the full flyer, date, time, venue, ticket tiers, phone contacts, organiser and Instagram/X handle. It also has buttons for tickets, the source page, add to calendar (.ics) and share. Each event has its own link (`#find=event-id`).
- **Family friendly tag** on events the organiser or listing describes as being for families or children, with a matching filter.
- **Status tags**: *Today*, *Tomorrow* and *On now* are worked out from the current date in Abuja time.
- **Download every upcoming event** as one calendar file from the Menu.
- Plain HTML, CSS and JS with no build step. It works from `file://` or any static host.

- **Suggest an event form.** Visitors can send their own event with a flyer upload. Submissions are reviewed before anything is listed (see below).
- **Disclaimer** at the top of the page, in the footer and in the submission form: an independent listing with no affiliation to organisers and no liability for fraudulent events or criminal activity.
- **Daily check for new events** (see below).

## Daily check for new events

`.github/workflows/check-new-events.yml` runs `scripts/check-new-events.mjs` every day at 06:00 Abuja time. The script:

1. reads the next 45 days of listings from Visit Abuja's public events feed,
2. skips anything already on the site (it matches by link, or by a similar title on the same date),
3. writes new events to `data/auto-events.js` and removes auto-added events whose date has passed,
4. opens (or updates) a pull request called **"New Abuja events found by the daily check"**.

Nothing goes live until you merge that pull request, so check each event against the organiser's own page first. New events land in the matching date section, or under "More events". They get a generated poster; add a `flyer:` line to use a real one.

One-time setup on GitHub: **Settings → Actions → General → Workflow permissions**. Choose "Read and write permissions" and tick **"Allow GitHub Actions to create and approve pull requests"**. To run the check straight away, use **Actions → Check for new Abuja events → Run workflow**. GitHub pauses scheduled workflows in public repos after 60 days without repository activity; re-enable it from the Actions tab if that happens.

If Visit Abuja is busy and answers "429 Too Many Requests" (it sometimes limits GitHub's shared servers), the script waits and retries up to four times. If it still can't get through, the run finishes with a yellow warning, changes nothing and tries again the next day. A run only fails (red) if something is really wrong, such as the feed moving or disappearing.

Run it locally with `node scripts/check-new-events.mjs --dry-run` (Node 18+).

## Receiving event submissions

The **Suggest event** form collects the event details, a flyer (JPG, PNG or WebP, up to 5 MB) and the organiser's contact details. Where it sends them is set at the top of `data/events.js`:

- `submitEndpoint`: set to the Formspree form `https://formspree.io/f/meakrrek`. Submissions arrive in your Formspree inbox and by email. If the Formspree plan doesn't accept file uploads, the form sends the details again without the flyer and tells the visitor you'll email them for it.
- `submitEmail`: if there's no endpoint, the form opens the visitor's email app addressed to you with the details filled in, and asks them to attach the flyer.
- If neither is set, the form opens a pre-filled GitHub issue (labelled `event-submission`) and asks the visitor to drag the flyer in. That needs a GitHub account and is public, so the form leaves out email and phone numbers in this case.

The disclaimer names the person in `owner`. It's a plain-language notice, not legal advice; a lawyer can confirm the wording.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Where it's live

**https://abuja-detty-december.vercel.app/** (Vercel, deploys from `main`).

If you ever move it to a new address, update the `canonical` / `og:url` tags at the top of
`index.html`.

## Feedback and reports

The **Comment** button, the "report a suspicious listing" link in the disclaimer and the
**Report this listing** link inside each event all open the feedback form. Messages go to the
same Formspree inbox as event submissions. The `form_type` field says whether it's
*Feedback* or a *Report a listing*, and reports include the listing name and reason.

## Add or edit an event

All content is in [`data/events.js`](data/events.js). Copy an existing entry and change it:

```js
{
  id: "unique-slug",                 // used in the share link
  section: "dec-26-27",              // one of the SECTIONS ids
  title: "Event name (Dec 21)",
  desc: "Venue: ... What it is. Prices.",
  start: "2026-12-21", end: "2026-12-22",   // end is optional
  time: "7:00 PM", venue: "Bali Abuja, City Park", price: "From ₦10,000",
  tickets: "https://...",            // ticket page, or tel:/sms:/https://wa.me/ link
  cta: "Get tickets",                // button label (optional)
  priceDetail: "Regular ₦10,000 · VIP ₦25,000",   // optional, shown in the pop-up
  contact: "0800 000 0000",          // optional phone(s)
  family: true,                      // optional: shows the Family friendly tag
  flyer: "assets/flyers/my-event.jpg", flyerFrom: "@organiser",   // optional
  source: "https://...",             // where the details were checked (required)
  organiser: "...", ig: "instagramhandle",   // optional
  cats: ["concert", "party"],
  cover: { tone: 3, kicker: "Friday night", big: "BIG TITLE", sub: "Venue · Date" }  // optional poster
}
```

`tone` picks one of 11 colour schemes (0–10) for the generated poster, which is used when there's no `flyer`. Past events don't need deleting: they stop showing once `end` (or `start`) is before today.

To change the page title, owner/curator name, intro text or where submissions go, edit `window.COLLECTION` at the top of the same file.

## Publishing a submitted event

Submissions from the "Suggest an event" form arrive in your Formspree inbox (formspree.io → your form → Submissions) and by email. Nothing goes on the site until you add it.

1. **Check it.** Look up the organiser's Instagram, X or ticket page and make sure the date, venue, price and ticket link match. Skip anything you can't confirm.
2. **Save the flyer** (if one was attached) and give it a short name such as `rooftop-countdown.jpg`.
3. **Upload the flyer on GitHub.** Open the repo → `assets/flyers` → **Add file → Upload files**, drop the image in, and press **Commit changes**.
4. **Add the event.** Open `data/events.js` → the pencil (Edit) icon. Copy any existing entry, paste it just above the final `];`, and change the fields: `id`, `title`, `desc`, `start` (and `end`), `time`, `venue`, `price`, `tickets`, `source`, `cats`, plus `flyer: "assets/flyers/rooftop-countdown.jpg"`. Add `family: true` if it's for families. You can leave out `section`; the site places the event by its date.
5. **Commit changes.** GitHub Pages updates the live site in a minute or two. The event drops off by itself after its date.

If GitHub flags a syntax error, it's almost always a missing comma between entries or a missing quote.

## Sources

Event details were last checked on 21 December 2026. They come from organisers' own ticket and booking pages (cavyfest.com, Apitix, On The House, Gospel After Hours, pv.pro, JAV, Abuja Continental, Jabi Lake Mall), organiser posts on X and Instagram, and public listings and guides (Visit Abuja, Abuja City, BusinessDay, ThisDay, BellaNaija). The site footer lists every source link. Where a flyer and a listing disagree (for example the JAV village price), the card follows the organiser.

December details change quickly, so confirm with the organiser before you go and only buy from official links.

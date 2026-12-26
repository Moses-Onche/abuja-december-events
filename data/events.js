/*
 * Abuja December 2026 events.
 * Every entry was checked against the organiser's own page or post, or a public listing (see `source`).
 * Dates are ISO (YYYY-MM-DD), Abuja time (WAT, UTC+1).
 *
 * Past events disappear by themselves: once the last day of an event (`end`, or `start` if there is no `end`)
 * is before today's date in Abuja, the site stops showing it. Empty sections are hidden too.
 *
 * Fields
 *   tickets  where to buy, RSVP or book (web link, tel:, sms: or WhatsApp link)
 *   cta      label for the ticket button (defaults to "Get tickets")
 *   flyer    organiser's flyer in assets/flyers/ (optional; otherwise `cover` draws a poster)
 *   flyerFrom where the flyer was published
 *   family   true when the organiser or listing says the event is for families or children
 */

window.COLLECTION = {
  title: "Detty December 2026 Abuja Events & Tickets",
  updated: "2026-12-26",
  blurb:
    "Your Detty December 2026 Abuja events calendar: concerts, Christmas Eve parties, Boxing Day raves, New Year's Eve dinners and Christmas villages, with prices and ticket links in one place. " +
    "Events drop off the list once their date has passed, so everything you see is still ahead of you. " +
    "Details change fast in December, so confirm with the organiser and only buy from the official link.",
  /* Where the "Suggest an event" and "Feedback / report a listing" forms send submissions (Formspree).
     Each message arrives in your Formspree inbox with a "form_type" field saying which form it came from. */
  submitEndpoint: "https://formspree.io/f/meakrrek",
  /* Only used if submitEndpoint is empty: the forms open the visitor's email app addressed here. */
  submitEmail: ""
};

window.CATEGORIES = [
  { id: "concert", label: "Concerts" },
  { id: "party", label: "Parties & nightlife" },
  { id: "family", label: "Christmas & family" },
  { id: "food", label: "Dinners & brunches" },
  { id: "culture", label: "Arts & culture" },
  { id: "comedy", label: "Comedy & theatre" }
];

window.SECTIONS = [
  /* from/to tell the daily check which section a newly found event belongs in. */
  { id: "dec-21-23", from: "2026-12-21", to: "2026-12-23", title: "December 21-23", blurb: "Highlife, opera and the Christmas villages filling up." },
  { id: "dec-24-25", from: "2026-12-24", to: "2026-12-25", title: "Christmas Eve & Christmas Day", blurb: "Gospel nights, open-bar parties, comedy and family brunches." },
  { id: "dec-26-27", from: "2026-12-26", to: "2026-12-28", title: "Boxing Day weekend", blurb: "R&B singalongs, raves and poolside afternoons." },
  { id: "dec-29-31", from: "2026-12-29", to: "2026-12-31", title: "December 29-31", blurb: "The last concerts of 2026 and where to cross over." },
  { id: "new-year", from: "2027-01-01", to: "2027-01-03", title: "New Year's Day", blurb: "Laughs and a long brunch to start 2027." },
  { id: "all-season", title: "Christmas villages", blurb: "Open every evening until 3 January." },
  { id: "more", title: "More events", blurb: "Recently added and further ahead." }
];

window.EVENTS = [
  /* ---------------- December 21-23 ---------------- */
  {
    id: "cavy-fest-abuja",
    section: "dec-21-23",
    title: "The Cavemen: Cavy Fest Abuja",
    desc: "The highlife brothers bring their own festival to City Park with a full live band of guitars, piano, two trumpets, two tenor saxes and percussion. Early-bird tickets have sold out.",
    start: "2026-12-22", time: "7:00 PM", venue: "Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2",
    price: "From ₦30,000",
    priceDetail: "Regular ₦30,000 · Group of 5 ₦125,000 · VIP ₦50,000 · Table of 4 ₦500,000 · Table of 8 ₦1,000,000",
    tickets: "https://cavyfest.com/#tickets",
    source: "https://x.com/StayCavy/status/2134917981398618156",
    organiser: "The Cavemen", ig: "the.cavemen", x: "StayCavy",
    cats: ["concert"], cover: { tone: 2, kicker: "Highlife", big: "CAVY FEST", sub: "Bali City Park · Dec 22" }
  },
  {
    id: "night-of-classics",
    section: "dec-21-23",
    title: "Night of Classics with Pat the Singing Bird (11th edition)",
    desc: "An evening of opera arias, art songs, sacred classics and musical theatre in the Congress Hall. Special performances from Zitu Benafa, Frank De Tenor, Dr Judith Ajah, Matt De Baritone and others, with dance from Slum to Stage Africa. Compère: Dr Tope Ojeme.",
    start: "2026-12-22", time: "Red carpet 5:00 PM · Concert 6:00 PM", venue: "Congress Hall, Transcorp Hilton, Maitama",
    price: "From ₦10,000",
    priceDetail: "Mistletoe ₦10,000 · Myrrh ₦30,000 · Frankincense ₦50,000 · Gold ₦100,000",
    tickets: "https://bit.ly/NOC-26",
    source: "https://www.visitabuja.org/event/night-of-classics/",
    organiser: "Night of Classics x Transcorp Hilton", ig: "nightofclassics",
    contact: "08035287212 / 08039850626 (sponsorship)",
    cats: ["concert", "culture"], cover: { tone: 8, kicker: "11th edition", big: "NIGHT OF CLASSICS", sub: "Congress Hall · Dec 22" }
  },
  {
    id: "transcorp-christmas-week",
    section: "dec-21-23",
    title: "Transcorp Hilton Christmas week: stage play (Dec 23) & White Christmas Jazz Evening (Dec 24)",
    desc: "Two nights from the hotel's Christmas programme: a festive stage play on 23 December and a White Christmas Jazz Evening on Christmas Eve. The hotel hasn't published times or prices online, so ask at the front desk or through the hotel's channels.",
    start: "2026-12-23", end: "2026-12-24", venue: "Transcorp Hilton Abuja, 1 Aguiyi Ironsi Street, Maitama",
    price: "Ask the hotel",
    source: "https://businessday.ng/life-arts/article/transcorp-hilton-abuja-woos-guests-with-festive-charm/",
    organiser: "Transcorp Hilton Abuja",
    cats: ["comedy", "concert"], cover: { tone: 5, kicker: "Transcorp Hilton", big: "STAGE PLAY + JAZZ", sub: "Dec 23 & 24" }
  },
  {
    id: "continental-wonderland",
    family: true,
    section: "dec-21-23",
    title: "Christmas Wonderland Village at Abuja Continental (Dec 23–27)",
    desc: "Five days of virtual reality games, Santa's House, food and drink stalls and Christmas shopping at the hotel. Admission covers all the games. Free for children aged three and under, and for the hotel's festive brunch guests. Pre-order by bank transfer (details on the hotel's page), then call Nancy to confirm.",
    start: "2026-12-23", end: "2026-12-27", venue: "Abuja Continental, 1 Ladi Kwali Street, Wuse Zone 4",
    price: "₦7,000",
    priceDetail: "₦7,000 per person · Under-3s free · Two adults + two children ₦28,000",
    tickets: "https://www.abujacontinental.com/blog/christmas-wonderland-village-abuja-2026", cta: "How to pre-order",
    contact: "Nancy +234 806 398 8575",
    source: "https://www.abujacontinental.com/blog/christmas-wonderland-village-abuja-2026",
    organiser: "Abuja Continental", ig: "theabujacontinental",
    flyer: "assets/flyers/continental-wonderland.jpg", flyerFrom: "Abuja Continental",
    cats: ["family"]
  },

  /* ---------------- Christmas Eve & Christmas Day ---------------- */
  {
    id: "on-the-house-christmas-eve",
    section: "dec-24-25",
    title: "On The House: Christmas Eve Party (December House Edition)",
    desc: "\"Good music. Drinks on us. All night.\" The ticket covers the drinks, with doors from 7 PM and the party running until 3 AM. Online sales close at 12 noon on 24 December; gate tickets ₦35,000 if any are left.",
    start: "2026-12-24", time: "7:00 PM – 3:00 AM", venue: "FCT Exhibition Pavilion, Herbert Macaulay Way, Central Area (beside the ICC)",
    price: "From ₦25,000",
    priceDetail: "Single ₦25,000 · Duo ₦45,000 · Quads (4) ₦85,000 · Gate ₦35,000",
    tickets: "https://onthehousehq.com/tickets",
    source: "https://www.visitabuja.org/event/on-the-house-christmas-eve-party-december-house-edition/",
    organiser: "On The House (Aldermont Entertainment)", ig: "onthehousehq",
    flyer: "assets/flyers/on-the-house.jpg", flyerFrom: "@onthehousehq",
    cats: ["party"]
  },
  {
    id: "gospel-after-hours",
    section: "dec-24-25",
    title: "Gospel After Hours x Greatman Takit: Flames of a Wild Fire",
    desc: "\"The urban Christian party\" spends Christmas Eve at City Park with Greatman Takit live. The first wave of tickets has sold out, so prices may rise.",
    start: "2026-12-24", time: "4:00 PM – 10:00 PM", venue: "Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2",
    price: "From ₦15,000",
    priceDetail: "Praise Pass ₦15,000 · Praise Duo ₦27,500 · Squad of 4 ₦55,000 · Table of 3 ₦150,000 · Table of 5 ₦350,000",
    tickets: "https://gospelafterhours.com/events/gospel-after-hour-x-greatman-takit",
    source: "https://www.visitabuja.org/event/gospel-after-hours-x-greatman-takit-flames-of-a-wild-fire/",
    organiser: "Gospel After Hours", ig: "gospelafterhours",
    cats: ["concert", "party"], cover: { tone: 7, kicker: "Christmas Eve", big: "GOSPEL AFTER HOURS", sub: "City Park · Dec 24" }
  },
  {
    id: "limitless-christmas-eve",
    section: "dec-24-25",
    title: "Limitless: Christmas Eve Edition with DJ Nani",
    desc: "Rooftop Christmas Eve party at Lupita with international DJ Nani on the decks. Entry prices haven't been announced; book a table by phone or WhatsApp.",
    start: "2026-12-24", time: "7:00 PM – 2:00 AM", venue: "Lupita Rooftop, The Anthill, Maitama",
    price: "Tables by reservation",
    tickets: "https://wa.me/2349160713811", cta: "Book on WhatsApp",
    contact: "0810 499 6779 (call) · 0916 071 3811 (WhatsApp)",
    source: "https://www.visitabuja.org/event/limitless-christmas-eve-edition-with-international-dj-nani/",
    organiser: "Limitless Abuja", ig: "limitlessabuja",
    cats: ["party"], cover: { tone: 0, kicker: "Lupita Rooftop", big: "LIMITLESS", sub: "DJ Nani · Dec 24" }
  },
  {
    id: "continental-carol-salsa",
    section: "dec-24-25",
    title: "Christmas Carol & Salsa Night at Abuja Continental",
    desc: "Carols and a salsa floor to see in Christmas, part of the hotel's festive programme. Prices are by enquiry.",
    start: "2026-12-24", venue: "Abuja Continental, 1 Ladi Kwali Street, Wuse Zone 4",
    price: "Call the hotel",
    tickets: "tel:+2348070602727", cta: "Call to book",
    contact: "0807 060 2727 · +234 209 461 2000",
    source: "https://www.thisdaylive.com/2026/11/28/continental-hotels-unveils-detty-december/",
    organiser: "Abuja Continental", ig: "theabujacontinental",
    cats: ["family", "party"], cover: { tone: 6, kicker: "Christmas Eve", big: "CAROLS & SALSA", sub: "Abuja Continental" }
  },
  {
    id: "christmas-in-d-city",
    family: true,
    section: "dec-24-25",
    title: "Christmas in D City: A Family Comedy Show",
    desc: "Chuks D General's long-running Christmas Day comedy show with family games, music and dance in the hotel's Congress Hall. Listed from ₦10,000 with tables up to ₦5,000,000; ticket details are posted on @chuksdgeneral or by phone.",
    start: "2026-12-25", time: "6:00 PM – 11:00 PM", venue: "Transcorp Hilton Abuja, Maitama",
    price: "From ₦10,000",
    tickets: "tel:+2348175075000", cta: "Call for tickets",
    contact: "0817 507 5000",
    source: "https://www.visitabuja.org/event/christmas-in-d-city-a-family-comedy-show/",
    organiser: "Events Dotcom x Transcorp Hilton", ig: "chuksdgeneral",
    cats: ["comedy", "family"], cover: { tone: 1, kicker: "Christmas Day", big: "CHRISTMAS IN D CITY", sub: "Transcorp Hilton · 6 PM" }
  },
  {
    id: "johnwood-christmas-brunch",
    family: true,
    section: "dec-24-25",
    title: "Grand Christmas Day Family Brunch at Johnwood Hotel",
    desc: "Nigerian and continental buffet with live cooking stations, a Christmas dessert table and entertainment for the children. 15% off for a party of five; 5% off for early bookings.",
    start: "2026-12-25", time: "11:30 AM – 4:00 PM", venue: "Smith Bearly Restaurant, Johnwood Hotel by Bolton, Wuse Zone 5",
    price: "₦70,000 per person",
    tickets: "https://www.johnwoodhotels.com/christmas", cta: "Reserve",
    contact: "0908 899 1345 · 0903 885 2600",
    source: "https://www.visitabuja.org/event/grand-christmas-day-family-brunch-at-johnwood-hotel-abuja/",
    organiser: "Johnwood Hotel by Bolton",
    cats: ["food", "family"], cover: { tone: 6, kicker: "Christmas Day", big: "FAMILY BRUNCH", sub: "Johnwood Hotel · 11:30 AM" }
  },
  {
    id: "continental-festive-brunches",
    family: true,
    section: "dec-24-25",
    title: "Christmas & Boxing Day Brunches at Abuja Continental (Dec 25–26)",
    desc: "Festive brunches at the hotel's new Atrium Restaurant on Christmas Day and Boxing Day. Brunch guests get into the Christmas Wonderland Village free.",
    start: "2026-12-25", end: "2026-12-26", venue: "Atrium Restaurant, Abuja Continental, Wuse Zone 4",
    price: "Call the hotel",
    tickets: "tel:+2348070602727", cta: "Call to book",
    contact: "0807 060 2727 · +234 209 461 2000",
    source: "https://www.bellanaija.com/2026/11/abuja-december-festive-season/",
    organiser: "Abuja Continental", ig: "theabujacontinental",
    cats: ["food", "family"], cover: { tone: 8, kicker: "Atrium Restaurant", big: "FESTIVE BRUNCH", sub: "Dec 25 & 26" }
  },

  /* ---------------- Boxing Day weekend ---------------- */
  {
    id: "all-about-rnb",
    section: "dec-26-27",
    title: "All About R&B: The Gift of R&B Abuja",
    desc: "The R&B singalong community takes over City Park on Boxing Day. Tickets are sold in phases: Regular until 23 December, Last Minute on 24–25 December, and at the gate on the day only if any are left.",
    start: "2026-12-26", time: "5:00 PM – 11:00 PM", venue: "Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2",
    price: "Phased pricing (see ticket page)",
    tickets: "https://allaboutrnb.com/",
    source: "https://www.visitabuja.org/event/all-about-rb-the-gift-of-rb-abuja/",
    organiser: "All About R&B", ig: "allaboutrnb__",
    flyer: "assets/flyers/all-about-rnb.jpg", flyerFrom: "@allaboutrnb__",
    cats: ["concert", "party"]
  },
  {
    id: "wicked-jembe",
    section: "dec-26-27",
    title: "Wicked Jembe: End of Year Party",
    desc: "Boxing Day night at Clap Lounge from 10 PM until 4 AM. The free early-bird tickets are gone. For tables, contact Nifemi on 0810 637 1077.",
    start: "2026-12-26", time: "10:00 PM – 4:00 AM", venue: "Clap Lounge, Citypot, Ademola Adetokunbo Crescent, Wuse 2",
    price: "From ₦7,500",
    priceDetail: "Wicked ticket ₦7,500 · Group ₦22,500 · Table for 6 ₦350,000 · Table for 10 ₦500,000",
    tickets: "https://wickedjembe.pv.pro/events/wicked-jembe-end-of-year-party",
    contact: "Tables: Nifemi 0810 637 1077",
    source: "https://www.visitabuja.org/event/wicked-jembe-end-of-year-party/",
    organiser: "Wicked Jembe", ig: "wickedjembe",
    flyer: "assets/flyers/wicked-jembe.jpg", flyerFrom: "@wickedjembe",
    cats: ["party"]
  },
  {
    id: "ravatunia",
    section: "dec-26-27",
    title: "Ravatunia (Wild & Free) by The Amigos of Abuja",
    desc: "An 18+ Boxing Day rave from 5 PM to 1 AM. Pre-sale tickets ₦5,000 (₦10,000 at the venue). Text the organisers to buy.",
    start: "2026-12-26", time: "5:00 PM – 1:00 AM", venue: "Charlie Coy, Zone 3, Wuse",
    price: "₦5,000 pre-sale · ₦10,000 at the venue",
    tickets: "sms:+2348128324865", cta: "Text for tickets",
    contact: "0812 832 4865 · 0812 841 6983 · 0817 535 3297",
    source: "https://www.visitabuja.org/event/ravatunia-wild-free-by-the-amigos-of-abuja/",
    organiser: "The Amigos of Abuja", ig: "amigosofabuja",
    flyer: "assets/flyers/ravatunia.jpg", flyerFrom: "@amigosofabuja",
    cats: ["party"]
  },
  {
    id: "johnwood-boxing-day",
    family: true,
    section: "dec-26-27",
    title: "Boxing Day Sip & Paint at Johnwood Hotel",
    desc: "A poolside day of swimming, sip and paint, food, drinks and games.",
    start: "2026-12-26", time: "10:00 AM – 6:00 PM", venue: "Burge Pools, Johnwood Hotel by Bolton, Wuse Zone 5",
    price: "₦45,000 adults · ₦35,000 children",
    tickets: "https://www.johnwoodhotels.com/christmas", cta: "Reserve",
    contact: "0908 899 1345 · 0903 885 2600",
    source: "https://www.visitabuja.org/event/boxing-day-sip-paint-at-johnwood-hotel-abuja/",
    organiser: "Johnwood Hotel by Bolton",
    cats: ["family", "culture"], cover: { tone: 9, kicker: "Boxing Day", big: "SIP & PAINT", sub: "Poolside · Johnwood" }
  },
  {
    id: "jabi-lake-boxing-day",
    family: true,
    section: "dec-26-27",
    title: "Boxing Day Celebration at Jabi Lake Mall",
    desc: "The mall's free Boxing Day celebration, with the JAV Techno Christmas village on site.",
    start: "2026-12-26", time: "8:00 AM – 5:00 PM", venue: "Jabi Lake Mall, Bala Sokoto Way, Jabi",
    price: "Free",
    tickets: "https://jabilakemallabuja.com/event/boxing-day/", cta: "Event details",
    contact: "0808 110 6663",
    source: "https://jabilakemallabuja.com/event/boxing-day/",
    organiser: "Jabi Lake Mall",
    cats: ["family"], cover: { tone: 5, kicker: "Free entry", big: "BOXING DAY", sub: "Jabi Lake Mall" }
  },
  {
    id: "lovers-frnds",
    section: "dec-26-27",
    title: "Lovers & Frnds: Abuja Rhythm",
    desc: "The Sunday-night DJ party comes to City Park. Entry is free with an RSVP, and tables are booked through the same link.",
    start: "2026-12-27", time: "7:00 PM – midnight", venue: "Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2",
    price: "Free with RSVP",
    tickets: "https://www.loversxfrnds.co/events/lovers-frnds-abuja-rhythm", cta: "RSVP free",
    source: "https://www.visitabuja.org/event/lovers-frnds-abuja-rhythm/",
    organiser: "Lovers & Frnds", ig: "loversxfrnds",
    flyer: "assets/flyers/lovers-frnds.jpg", flyerFrom: "@loversxfrnds",
    cats: ["party"]
  },

  /* Added 26 Dec: more Boxing Day weekend finds */
  {
    id: "burti-wave",
    section: "dec-26-27",
    title: "Burti Wave: Abuja Wave by Alienhouse",
    desc: "Alienhouse's Boxing Day party at The Ivy Lounge, an early-evening session from 6 to 9 PM.",
    start: "2026-12-26", time: "6:00 PM – 9:00 PM", venue: "The Ivy Lounge, Wuse 2",
    price: "₦5,000 – ₦200,000",
    tickets: "https://app.turnup.com.ng/events/burti-wave-abuja-wave-52894040",
    source: "https://app.turnup.com.ng/events/burti-wave-abuja-wave-52894040",
    organiser: "Alienhouse",
    cats: ["party"], cover: { tone: 6, kicker: "Boxing Day", big: "BURTI WAVE", sub: "The Ivy Lounge · 6 PM" }
  },
  {
    id: "house-of-oni-silent-disco",
    section: "dec-26-27",
    title: "House of Oni Silent Disco Party",
    desc: "A headphone party on Boxing Day night: pick a DJ channel and dance. Tickets are listed on Turnup.",
    start: "2026-12-26", time: "7:00 PM", venue: "Eko in Abuja Restaurant & Lounge",
    price: "₦4,000 – ₦7,000",
    tickets: "https://app.turnup.com.ng/events-in/abuja/this-month", cta: "See on Turnup",
    source: "https://app.turnup.com.ng/events-in/abuja/this-month",
    organiser: "House of Oni",
    cats: ["party"], cover: { tone: 3, kicker: "Silent disco", big: "HOUSE OF ONI", sub: "Eko in Abuja · 7 PM" }
  },
  {
    id: "silent-disco-all-white",
    section: "dec-26-27",
    title: "Silent Disco Night: All White Party",
    desc: "An all-white silent disco at Farm City on Boxing Day night. Dress code: all white. Ticket tiers are listed on Turnup.",
    start: "2026-12-26", time: "8:00 PM", venue: "Farm City Abuja",
    price: "₦3,000 – ₦150,000",
    tickets: "https://app.turnup.com.ng/events-in/abuja/this-month", cta: "See on Turnup",
    source: "https://app.turnup.com.ng/events-in/abuja/this-month",
    cats: ["party"], cover: { tone: 0, kicker: "Dress code: white", big: "SILENT DISCO", sub: "Farm City · 8 PM" }
  },
  {
    id: "oblee-szn",
    section: "dec-26-27",
    title: "Oblee Szn",
    desc: "A free Boxing Day night party at Central Park. RSVP on Turnup for a QR entry pass.",
    start: "2026-12-26", time: "8:00 PM", venue: "Central Park, Wuse 2",
    price: "Free with RSVP",
    tickets: "https://app.turnup.com.ng/events-in/abuja/this-month", cta: "RSVP free",
    source: "https://app.turnup.com.ng/events-in/abuja/this-month",
    cats: ["party"], cover: { tone: 4, kicker: "Boxing Day", big: "OBLEE SZN", sub: "Central Park · 8 PM" }
  },
  {
    id: "unwind-unscrew-game-night",
    section: "dec-26-27",
    title: "Unwind & Unscrew: Game Night",
    desc: "A Sunday-afternoon game night at Mundo Bistro to wind down the holiday weekend. Ticket prices are listed on Turnup.",
    start: "2026-12-27", time: "4:00 PM", venue: "Mundo Bistro, Abuja",
    price: "Paid (see Turnup)",
    tickets: "https://app.turnup.com.ng/events-in/abuja/this-month", cta: "See on Turnup",
    source: "https://app.turnup.com.ng/events-in/abuja/this-month",
    cats: ["party"], cover: { tone: 7, kicker: "Sunday 27 Dec", big: "GAME NIGHT", sub: "Mundo Bistro · 4 PM" }
  },
  {
    id: "bwari-street-jamz-8",
    family: true,
    section: "dec-26-27",
    title: "Bwari Street Jamz 8.0: Taking the Gospel to the Streets",
    desc: "Life Citadel of Praise Assembly's street concert returns for its 8th edition, with gospel music, dance, spoken word and comedy, and a talent-hunt final where eight acts compete for a ₦100,000 first prize. Free; register on Tix Africa.",
    start: "2026-12-27", time: "4:00 PM – 11:00 PM", venue: "First Class Kings & Queens, Bwari",
    price: "Free",
    tickets: "https://tix.africa/discover/bwaristreetjamz8", cta: "Register free",
    source: "https://tix.africa/discover/bwaristreetjamz8",
    organiser: "Life Citadel of Praise Assembly", ig: "lcopites",
    contact: "0703 604 5465",
    cats: ["concert", "family"], cover: { tone: 1, kicker: "8th edition", big: "BWARI STREET JAMZ", sub: "Bwari · Dec 27 · 4 PM" }
  },
  {
    id: "abuja-glow-rave",
    section: "dec-26-27",
    title: "Ignite the Night: Abuja Glow Rave",
    desc: "A free glow-in-the-dark rave at The Junkyard on Sunday night. RSVP on Turnup for a QR entry pass.",
    start: "2026-12-27", time: "7:00 PM", venue: "The Junkyard, Abuja",
    price: "Free with RSVP",
    tickets: "https://app.turnup.com.ng/events-in/abuja/this-month", cta: "RSVP free",
    source: "https://app.turnup.com.ng/events-in/abuja/this-month",
    cats: ["party"], cover: { tone: 10, kicker: "Glow rave", big: "IGNITE THE NIGHT", sub: "The Junkyard · 7 PM" }
  },
  {
    id: "christmas-in-abuja-rooftop",
    family: true,
    section: "dec-26-27",
    title: "Christmas in Abuja: The Rooftop Experience",
    desc: "A free Christian Christmas hangout concert on the TK Mall rooftop in Kubwa, with Sammy Sas and DJ Penny. Get a free ticket on Tix Africa.",
    start: "2026-12-28", time: "4:00 PM – 8:00 PM", venue: "Rooftop, TK Mall Kubwa, Plot 233 Gado Nasko Way (NNPC junction entrance)",
    price: "Free",
    tickets: "https://tix.africa/discover/christmasinabuja", cta: "Get a free ticket",
    source: "https://tix.africa/discover/christmasinabuja",
    organiser: "DJ Penny x Sammy Sas", ig: "therealdjpenny",
    cats: ["concert", "family"], cover: { tone: 2, kicker: "Free entry", big: "ROOFTOP CHRISTMAS", sub: "TK Mall Kubwa · Dec 28" }
  },

  /* ---------------- December 29-31 ---------------- */
  {
    id: "llona-on-the-road",
    section: "dec-29-31",
    title: "Llona: On The Road Abuja",
    desc: "Llona brings his On The Road show to City Park. The blue carpet opens at 5 PM and the show starts at 6 PM. Presented by True Life Fest x The Upnort.",
    start: "2026-12-29", time: "Blue carpet 5:00 PM · Show 6:00 PM", venue: "Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2",
    price: "From ₦20,000",
    priceDetail: "Regular ₦20,000 · Table for 10 ₦1,000,000",
    tickets: "https://www.apitix.com/product/llona-on-the-road-abuja/",
    source: "https://www.visitabuja.org/event/llona-on-the-road-abuja/",
    organiser: "True Life Fest x The Upnort",
    cats: ["concert"], cover: { tone: 5, kicker: "On The Road", big: "LLONA", sub: "Bali City Park · Dec 29" }
  },
  {
    id: "afrobeat-carnival",
    section: "dec-29-31",
    title: "Afrobeat Carnival Abuja (18+)",
    desc: "A night carnival of live music, DJs, dance, fashion and food at the stadium helipad. The organisers promise a mix of established and up-and-coming acts but haven't named anyone. Ignore star line-ups on resale sites until they do.",
    start: "2026-12-30", time: "6:30 PM – 11:30 PM", venue: "Moshood Abiola National Stadium Helipad, 590 Constitution Avenue",
    price: "See ticket page",
    tickets: "https://beatstorapon.com/event/afrobeat-carnival-6ab35702b15a11f67ab5233e",
    source: "https://www.visitabuja.org/event/afrobeat-carnival-abuja/",
    organiser: "Afrobeat Carnival",
    flyer: "assets/flyers/afrobeat-carnival.jpg", flyerFrom: "Afrobeat Carnival",
    note: "Line-up not announced.",
    cats: ["concert", "party"]
  },
  {
    id: "ctm-auto-countdown",
    family: true,
    section: "dec-29-31",
    title: "CTM Auto Countdown Festival 2027",
    desc: "A New Year's Eve car show and countdown at Harrow Park. Drift cars, music and the midnight countdown, running until 3 AM. VIP has its own area with seating and finger foods.",
    start: "2026-12-31", time: "6:00 PM – 3:00 AM", venue: "Harrow Park, Ahmadu Bello Way, Wuse 2",
    price: "From ₦7,500",
    priceDetail: "Early bird ₦7,500 · VIP ₦50,000",
    tickets: "https://www.pv.rsvp/ctm-auto-countdown",
    contact: "0903 555 3716 · 0809 347 7925",
    source: "https://www.visitabuja.org/event/ctm-auto-countdown-festival-2027/",
    organiser: "CTM Events", ig: "ctm_events_",
    flyer: "assets/flyers/ctm-countdown.jpg", flyerFrom: "@ctm_events_",
    cats: ["party", "family"]
  },
  {
    id: "havana-nye",
    section: "dec-29-31",
    title: "The Grand New Year's Eve at Havana Abuja",
    desc: "A set dinner (artichoke royale, picanha, seabass en croûte, chef's dessert and a midnight toast) with DJ Slamming Jay and a live set from Kamsee.",
    start: "2026-12-31", time: "8:00 PM – 1:00 AM", venue: "Havana Restaurant & Lounge, 163 Adetokunbo Ademola Crescent, Wuse 2",
    price: "₦190,000 per person",
    tickets: "tel:+2348166668830", cta: "Call to reserve",
    contact: "0816 666 8830",
    source: "https://www.visitabuja.org/event/new-years-eve-at-havana-abuja-with-dj-slamming-jay-and-kamsee/",
    organiser: "Havana Abuja", ig: "havana.abuja",
    flyer: "assets/flyers/havana-nye.jpg", flyerFrom: "@havana.abuja",
    cats: ["food", "party"]
  },
  {
    id: "marks-nye",
    section: "dec-29-31",
    title: "New Year's Eve at Marks at the Park",
    desc: "A masquerade-styled dinner party: garden salad; shrimp gyoza, chicken rolls or wagyu caviar bites; steak tenderloin, salmon or baby chicken; signature desserts. DJ TTB and DJ Shien play through the night, with fireworks at midnight.",
    start: "2026-12-31", time: "8:00 PM – 2:00 AM", venue: "Marks at the Park, Abuja",
    price: "₦200,000 per person",
    tickets: "tel:+2349077771176", cta: "Call to reserve",
    contact: "0907 777 1176",
    source: "https://www.visitabuja.org/event/new-years-eve-at-marks-at-the-park/",
    organiser: "Marks at the Park", ig: "marksatthepark",
    flyer: "assets/flyers/marks-nye.jpg", flyerFrom: "@marksatthepark",
    cats: ["food", "party"]
  },
  {
    id: "gusto-nye",
    section: "dec-29-31",
    title: "New Year's Eve at Gusto Abuja with DJ Joe Hannoun",
    desc: "DJ Joe Hannoun plays all night in Gusto's red-lit room, with a midnight countdown. Spaces are limited and tables are on a minimum spend.",
    start: "2026-12-31", time: "9:00 PM – 3:00 AM", venue: "Gusto Abuja, 42 Adetokunbo Ademola Crescent, Wuse 2",
    price: "₦150,000 minimum spend",
    tickets: "tel:+2348096666344", cta: "Call to reserve",
    contact: "+234 809 666 6344",
    source: "https://www.visitabuja.org/event/new-years-eve-at-gusto-abuja-with-dj-joe-hannoun/",
    organiser: "Gusto Restaurant", ig: "gusto.nigeria",
    cats: ["party", "food"], cover: { tone: 4, kicker: "Gusto Abuja", big: "NEW YEAR'S EVE", sub: "DJ Joe · 9 PM" }
  },
  {
    id: "johnwood-nye-gala",
    section: "dec-29-31",
    title: "New Year's Eve Gala Dinner at Johnwood Hotel",
    desc: "Welcome drink, gala dinner, live music, comedy and salsa, then a midnight toast. Tables of five get 15% off; early bookings 5% off.",
    start: "2026-12-31", time: "8:00 PM – 1:00 AM", venue: "Smith Bearly Restaurant, Johnwood Hotel by Bolton, Wuse Zone 5",
    price: "₦95,000 per person",
    tickets: "https://www.johnwoodhotels.com/christmas", cta: "Reserve",
    contact: "0908 899 1345 · 0903 885 2600",
    source: "https://www.visitabuja.org/event/new-years-eve-gala-dinner-at-johnwood-hotel-abuja/",
    organiser: "Johnwood Hotel by Bolton",
    cats: ["food", "party"], cover: { tone: 3, kicker: "Johnwood Hotel", big: "NYE GALA DINNER", sub: "Dec 31 · 8 PM" }
  },
  {
    id: "continental-nye",
    section: "dec-29-31",
    title: "New Year's Eve Crossover Party at Abuja Continental",
    desc: "The hotel's crossover party with a fireworks display at midnight. Owambe tickets cost ₦25,000 and Top Floor ₦250,000, with table packages too. Call the hotel to book.",
    start: "2026-12-31", venue: "Abuja Continental, 1 Ladi Kwali Street, Wuse Zone 4",
    price: "From ₦25,000",
    priceDetail: "Owambe ₦25,000 · Top Floor ₦250,000 · Table packages available",
    tickets: "tel:+2348070602727", cta: "Call to book",
    contact: "0807 060 2727 · +234 209 461 2000",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    organiser: "Abuja Continental", ig: "theabujacontinental",
    cats: ["party"], cover: { tone: 10, kicker: "Fireworks at midnight", big: "CROSSOVER PARTY", sub: "Abuja Continental" }
  },
  {
    id: "crossover-services",
    family: true,
    section: "dec-29-31",
    title: "Crossover services (New Year's Eve)",
    desc: "Most churches run watch-night services from about 9–10 PM until after midnight. Dunamis usually crosses over at the Glory Dome on Airport Road. Dunamis services usually start around 8–9 PM. Each church announces its own 2026 plans. For something outside church, see the free City Gate fireworks at midnight.",
    start: "2026-12-31", time: "From about 9:00 PM", venue: "Churches across Abuja",
    price: "Free",
    source: "https://www.visitabuja.org/new-years-eve-abuja/",
    cats: ["family"], cover: { tone: 5, kicker: "Dec 31", big: "CROSSOVER NIGHT", sub: "Churches across Abuja" }
  },

  {
    id: "mask-party-abuja",
    section: "dec-29-31",
    title: "Mask Party 1.0",
    desc: "An afternoon-into-night masked party with DJs at De Richess Resort in Idu. Every ticket comes with a free mask.",
    start: "2026-12-30", time: "From 3:00 PM", venue: "De Richess Resort, along Nile University, Idu",
    price: "From ₦3,000",
    priceDetail: "Regular ₦3,000 · VIP ₦7,000",
    tickets: "https://trendmyevent.com/blog/lagos-events-december-2026-concerts-parties-tickets", cta: "Event details",
    source: "https://trendmyevent.com/blog/lagos-events-december-2026-concerts-parties-tickets",
    cats: ["party"], cover: { tone: 8, kicker: "Free mask with ticket", big: "MASK PARTY 1.0", sub: "De Richess · Dec 30" }
  },
  {
    id: "city-gate-fireworks",
    family: true,
    section: "dec-29-31",
    title: "City Gate New Year Fireworks (Abuja's first)",
    desc: "The FCT Administration is putting on Abuja's first public New Year fireworks show at the remodelled City Gate, going off at midnight. It's free. Get there from about 11 PM for a spot near the arches and fountain. Parking is very limited, so use ride-hailing and agree a pickup point, and don't stand on the expressway or median. The City Gate's free Christmas lights and coloured fountains are already up if you want to go earlier.",
    start: "2026-12-31", time: "Midnight (arrive from 11:00 PM)", venue: "Abuja City Gate, Umaru Musa Yar'Adua Expressway (Airport Road), Kukwaba",
    price: "Free",
    source: "https://www.visitabuja.org/city-gate-fireworks-abuja-new-years-eve/",
    organiser: "FCT Administration",
    cats: ["family"], cover: { tone: 9, kicker: "Free · Midnight", big: "CITY GATE FIREWORKS", sub: "Airport Road · Dec 31" }
  },
  {
    id: "transcorp-nye-countdown",
    section: "dec-29-31",
    title: "New Year Countdown at Transcorp Hilton's Fulani Pool Bar",
    desc: "Music, dance and entertainment by the pool as the hotel counts down to 2027. Call the hotel for entry prices and to book.",
    start: "2026-12-31", time: "11:30 PM", venue: "Fulani Pool Bar & Restaurant, Transcorp Hilton, Maitama",
    price: "Call the hotel",
    tickets: "tel:+2348039013333", cta: "Call to book",
    contact: "0803 901 3333 · reservations.abuja@hilton.com",
    source: "https://www.heirsinsurancegroup.com/smes-corporates/",
    organiser: "Transcorp Hilton Abuja", ig: "transcorphiltonabuja",
    cats: ["party"], cover: { tone: 5, kicker: "Poolside countdown", big: "COUNTDOWN TO 2027", sub: "Transcorp Hilton · 11:30 PM" }
  },

  /* ---------------- New Year's Day ---------------- */
  {
    id: "first-2-laff",
    family: true,
    section: "new-year",
    title: "1st 2 Laff: New Year Comedy with Kobokomaster",
    desc: "Start 2027 laughing in the Congress Hall. The comedy line-up is announced on Kobokomaster's Instagram.",
    start: "2027-01-01", time: "5:00 PM – 10:00 PM", venue: "Congress Hall, Transcorp Hilton, Maitama",
    price: "From ₦15,000",
    priceDetail: "VIP seat ₦15,000 · New Year tables ₦2,500,000",
    tickets: "https://www.kobokomaster.com/",
    source: "https://www.visitabuja.org/event/1st-2-laff-new-year-comedy-with-kobokomaster/",
    organiser: "Kobokomaster x Transcorp Hilton", ig: "kobokomaster_comedian",
    cats: ["comedy"], cover: { tone: 9, kicker: "New Year's Day", big: "1ST 2 LAFF", sub: "Congress Hall · 5 PM" }
  },
  {
    id: "continental-new-year-brunch",
    section: "new-year",
    title: "New Year Brunch at Abuja Continental",
    desc: "The hotel's first brunch of 2027, after its New Year's Eve crossover. Prices are by enquiry.",
    start: "2027-01-01", venue: "Atrium Restaurant, Abuja Continental, Wuse Zone 4",
    price: "Call the hotel",
    tickets: "tel:+2348070602727", cta: "Call to book",
    contact: "0807 060 2727 · +234 209 461 2000",
    source: "https://businessday.ng/life-arts/article/enjoy-festive-warmth-at-continental-hotels/",
    organiser: "Abuja Continental", ig: "theabujacontinental",
    cats: ["food"], cover: { tone: 2, kicker: "Jan 1", big: "NEW YEAR BRUNCH", sub: "Abuja Continental" }
  },

  /* ---------------- Christmas villages ---------------- */
  {
    id: "jav-christmas-village",
    family: true,
    section: "all-season",
    title: "JAV Christmas Village of Lights: Whimsical Christmas",
    desc: "Billed as having Africa's tallest Christmas tree, with 30+ free games, rides, live music, food, shopping and photos with Santa. Open daily 4:00–10:30 PM until 3 January. The ₦5,600 early-bird offer on the flyer has ended; tickets are now ₦8,000.",
    start: "2026-12-05", end: "2027-01-03", time: "4:00 PM – 10:30 PM daily", venue: "Old Parade Ground, Area 10, Garki",
    price: "₦8,000",
    tickets: "https://ticket.jav.ng",
    contact: "0909 999 9791 · 0803 888 0059",
    source: "https://jav.ng/",
    organiser: "JAV Festive Destinations", ig: "javfestivedestinations",
    flyer: "assets/flyers/jav-village.jpg", flyerFrom: "@javfestivedestinations",
    cats: ["family"]
  },
  {
    id: "jav-santas-ville",
    family: true,
    section: "all-season",
    title: "JAV Santa's Ville: A White Christmas at Transcorp Hilton",
    desc: "Frosted-white Christmas village on the hotel grounds, with 30+ free games, shopping, entertainment and photos with Santa, plus The Merry Mixer. Open daily 4:00–10:30 PM until 3 January.",
    start: "2026-12-13", end: "2027-01-03", time: "4:00 PM – 10:30 PM daily", venue: "Transcorp Hilton, 1 Aguiyi Ironsi Street, Maitama",
    price: "₦10,000",
    tickets: "https://ticket.jav.ng",
    contact: "0803 888 0059 · 0909 999 9791",
    source: "https://jav.ng/",
    organiser: "JAV Festive Destinations x Transcorp Hilton", ig: "javfestivedestinations",
    flyer: "assets/flyers/jav-santas-ville.jpg", flyerFrom: "@javfestivedestinations",
    cats: ["family"]
  },
  {
    id: "jav-techno-christmas",
    family: true,
    section: "all-season",
    title: "JAV Techno Christmas at Jabi Lake Mall",
    desc: "JAV's neon, futuristic Christmas village inside Jabi Lake Mall, with the same 30+ free games. Open daily 4:00–10:30 PM until 3 January. Tickets are sold at the desk; confirm the price there.",
    start: "2026-12-12", end: "2027-01-03", time: "4:00 PM – 10:30 PM daily", venue: "Jabi Lake Mall, Bala Sokoto Way, Jabi",
    price: "From ₦8,000",
    tickets: "https://ticket.jav.ng",
    contact: "0909 999 9791",
    source: "https://jav.ng/",
    organiser: "JAV Festive Destinations", ig: "javfestivedestinations",
    cats: ["family"], cover: { tone: 0, kicker: "Daily till Jan 3", big: "TECHNO CHRISTMAS", sub: "Jabi Lake Mall" }
  }
];

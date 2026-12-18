/*
 * Abuja December 2026 events.
 * Every entry was checked against at least one public source (listed in `source`).
 * Dates are ISO (YYYY-MM-DD), Abuja time (WAT, UTC+1).
 * To add an event, copy an entry, give it a unique id, and set `section` to one of the SECTIONS ids.
 */

window.COLLECTION = {
  title: "Detty December 2026 Abuja Events & Tickets",
  curator: "Moses Onche",
  curatorInitials: "MO",
  updated: "2026-12-18",
  blurb:
    "Your Detty December 2026 Abuja events calendar: concerts, raves, Christmas villages, family days and ticket links in one place. " +
    "Curated for everyone spending the season in the capital, from Wuse 2 club nights to Eagle Square and the Old Parade Ground. " +
    "Details change fast in December, so always confirm with the organiser and only buy from the official ticket link.",
  submitUrl: "https://github.com/Moses-Onche/abuja-december-events/issues/new?title=New%20event%3A%20&body=Name%3A%0ADate%20and%20time%3A%0AVenue%3A%0APrice%3A%0ATicket%20or%20Instagram%20link%3A"
};

window.CATEGORIES = [
  { id: "concert", label: "Concerts" },
  { id: "party", label: "Parties & nightlife" },
  { id: "family", label: "Christmas & family" },
  { id: "food", label: "Food & markets" },
  { id: "culture", label: "Arts & culture" },
  { id: "comedy", label: "Comedy & theatre" },
  { id: "sport", label: "Sport" }
];

window.SECTIONS = [
  { id: "dec-17-19", title: "December 17-19", blurb: "The last big weekend before Christmas." },
  { id: "dec-20-22", title: "December 20-22", blurb: "Sunday sessions into Christmas week." },
  { id: "dec-23-27", title: "December 23-27", blurb: "Carols, Christmas villages and Boxing Day." },
  { id: "late-dec", title: "Late Dec - Early Jan", blurb: "Closing out 2026 and crossing into 2027." },
  { id: "all-season", title: "All season", blurb: "Christmas villages open every evening through the holidays." },
  { id: "dec-1-6", title: "December 1-6", blurb: "Early-season kick-offs, fairs and food fests." },
  { id: "dec-10-12", title: "December 10-12", blurb: "Raves, reggae and comedy." },
  { id: "dec-13-16", title: "December 13-16", blurb: "Wizkid weekend and the ICONIQ opener." }
];

window.EVENTS = [
  /* ---------------- December 17-19 ---------------- */
  {
    id: "seyi-vibez-apitainment",
    section: "dec-17-19",
    title: "Seyi Vibez Live in Abuja (Apitainment Music Festival)",
    desc: "Dec 19, 2026 (7:00 PM). Venue: Abuja Velodrome, National Stadium complex, Airport Road. Street-pop headline night presented by Apitainment Music Festival. Standing ₦30,000, seating ₦50,000, VIP ₦150,000, tables up to ₦5,000,000. QR tickets are emailed after payment.",
    start: "2026-12-19", time: "7:00 PM", venue: "Abuja Velodrome, Moshood Abiola National Stadium", price: "₦30,000 – ₦5,000,000",
    tickets: "https://www.apitix.com/product/seyi-vibez-live-in-abuja/",
    source: "https://www.visitabuja.org/event/seyi-vibez-live-in-abuja/",
    organiser: "Apitainment Music Festival",
    cats: ["concert"], cover: { tone: 1, kicker: "Apitainment", big: "SEYI VIBEZ", sub: "Abuja Velodrome · Dec 19" }
  },
  {
    id: "obis-house-dec18",
    section: "dec-17-19",
    title: "Obi's House Abuja — Friday 18 December",
    desc: "Venue: Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2 (9:00 PM – 3:00 AM). DJ Obi's Lagos party returns to City Park for its second Abuja night of the season. Walk-in ₦25,000; tables from ₦400,000 (4 people) to ₦2,000,000 (15).",
    start: "2026-12-18", time: "9:00 PM – 3:00 AM", venue: "Bali Abuja, City Park, Wuse 2", price: "₦25,000 – ₦2,000,000",
    tickets: "https://obishouseglobal.com/tickets",
    source: "https://www.visitabuja.org/event/obis-house-abuja-friday-18-december/",
    organiser: "Obi's House", ig: "obis.house",
    cats: ["party"], cover: { tone: 3, kicker: "Friday night", big: "OBI'S HOUSE", sub: "City Park · Dec 18" }
  },
  {
    id: "fire-and-sand",
    section: "dec-17-19",
    title: "Fire & Sand: Capital Edition (Bonfire Party)",
    desc: "Dec 19, 2026 (7:00 PM – 3:00 AM). Venue: Bali Abuja, City Park, Wuse 2. The Party Company brings its Lagos bonfire party to the capital: open fire, sand underfoot and DJs until late. Regular from about ₦14,300; VIP for 6 about ₦218,000. Non-refundable.",
    start: "2026-12-19", time: "7:00 PM – 3:00 AM", venue: "Bali Abuja, City Park, Wuse 2", price: "From ₦9,979 (early bird)",
    tickets: "https://thepartycompany.ng/index.php?event=firesand-abuja-detty-edition",
    source: "https://www.visitabuja.org/event/fire-sand-capital-edition-bonfire-party/",
    organiser: "The Party Company", ig: "partycompanyng",
    cats: ["party"]
  },
  {
    id: "candle-and-strings-abuja",
    section: "dec-17-19",
    title: "Candle & Strings – Holiday Edition (Abuja) — Dec 19, 2026",
    desc: "Venue: NAF Conference Centre, Abuja. Two shows (6:30 PM and 9:30 PM). A 90-minute candlelit string quartet set mixing classical, R&B, soul, Nigerian favourites and festive arrangements, plus solo piano and a short interactive play. Dress code: Festive Elegant (no jeans, sportswear or slides). 16+. About ₦52,000.",
    start: "2026-12-19", time: "6:30 PM & 9:30 PM", venue: "NAF Conference Centre", price: "₦52,000",
    tickets: "https://candleandstrings.com/",
    source: "https://candleandstrings.com/",
    cats: ["concert", "culture"]
  },
  {
    id: "behind-the-mask",
    section: "dec-17-19",
    title: "Behind the Mask: A Christmas Affair (Dec 19)",
    desc: "Venue: The Glass House (Vibe by Ann's), 23 Atbara Street, off Cairo Crescent, Wuse 2 (6:00 PM, red carpet). Masked Christmas party with salsa, fire breathers, violinists and guest DJs, hosted by Cally247 with Elvis Caliente. Come masked and dressed up. ₦10,000; group of six ₦50,000.",
    start: "2026-12-19", time: "6:00 PM – midnight", venue: "The Glass House, Wuse 2", price: "₦10,000",
    tickets: "https://ticki.co/behind-the-mask",
    source: "https://www.visitabuja.org/event/behind-the-mask-a-christmas-affair/",
    organiser: "Cally247 x Glass House", ig: "glasshouseabuja",
    cats: ["party"]
  },
  {
    id: "reggae-rave",
    section: "dec-17-19",
    title: "Reggae Rave 2026: High on Rhythm (Dec 19)",
    desc: "Venue: JAV Christmas Village, Old Parade Ground, Garki (6:00 PM). Selectors run through roots, lovers rock, ska, ragga, rub-a-dub and Afro dancehall. Booking by WhatsApp with organiser Mars Creation; price not announced.",
    start: "2026-12-19", time: "6:00 PM", venue: "Old Parade Ground, Garki", price: "Not announced",
    tickets: "https://wa.me/2349168646703",
    source: "https://www.visitabuja.org/event/reggae-rave-2026-high-on-rhythm/",
    organiser: "Mars Creation",
    cats: ["party", "concert"]
  },
  {
    id: "denim-december",
    section: "dec-17-19",
    title: "Denim December: Denim Party at Clap Lounge (Dec 19)",
    desc: "Venue: Clap Lounge, Citypot, Ademola Adetokunbo Crescent, Wuse 2 (10:00 PM – 4:00 AM). Till Dawn Entertainment's denim-only party with DJ Webz headlining and more DJs and hype men to come. Price not announced yet; watch the organiser's Instagram.",
    start: "2026-12-19", time: "10:00 PM – 4:00 AM", venue: "Clap Lounge, Wuse 2", price: "Not announced",
    tickets: "https://www.instagram.com/till.dawnent/",
    source: "https://www.visitabuja.org/event/denim-december-denim-party-at-clap-lounge/",
    organiser: "Till Dawn Entertainment", ig: "till.dawnent",
    cats: ["party"]
  },
  {
    id: "odumodublvck-rise-of-the-machine",
    section: "dec-17-19",
    title: "Odumodublvck — Rise of the Machine (Abuja)",
    desc: "Venue: Old Parade Ground, Area 10, Garki. Abuja's own rapper brings his Rise of the Machine show home. Ticket sites disagree on the date (Fri Dec 18 on LinkUpNaija, Sun Dec 20 on HighlyWelcome), so check before you go. Early bird ₦15,000; VIP ₦100,000; tables ₦2m–₦5m.",
    start: "2026-12-18", time: "From 5:00 PM", venue: "Old Parade Ground, Garki", price: "From ₦15,000",
    tickets: "https://odumodu.myflextickets.com/events?city=Abuja",
    source: "https://www.linkupnaija.com/events",
    note: "Date differs between listings (18 or 20 Dec).",
    cats: ["concert"], cover: { tone: 4, kicker: "Homecoming", big: "ODUMODU BLVCK", sub: "Old Parade Ground" }
  },
  {
    id: "wumba-street-vibe",
    section: "dec-17-19",
    title: "Wumba Street Vibe Season 0.5 — Friends & Family Edition",
    desc: "Dec 18, 2026 (4:00 PM till late). Venue: Wumba Community Center Grounds, Wumba. Open-air community jam with music, dance, culture and art running from afternoon into the night. Price not announced.",
    start: "2026-12-18", time: "4:00 PM till late", venue: "Wumba Community Center", price: "Not announced",
    source: "https://www.visitabuja.org/event/wumba-street-vibe-season-0-5-friends-family-edition/",
    cats: ["family", "culture"]
  },
  {
    id: "oja-pami",
    section: "dec-17-19",
    title: "The Oja & Pami Experiment Musical Show (Dec 18)",
    desc: "Venue: Arts & Crafts Market, Wuse. Alternative music and cultural fusion night. From ₦8,000.",
    start: "2026-12-18", venue: "Arts & Crafts Market, Wuse", price: "From ₦8,000",
    source: "https://newtelegraphng.com/detty-december-diary-shows-events-movies-concerts-nationwide/",
    cats: ["concert", "culture"]
  },
  {
    id: "abem-awards",
    section: "dec-17-19",
    title: "ABEM Awards 2026: Abuja Entertainment Awards & Concert (Dec 17)",
    desc: "Venue: Soul Lounge Resort (6:00 PM). Awards night and concert celebrating the capital's entertainment scene.",
    start: "2026-12-17", time: "6:00 PM", venue: "Soul Lounge Resort", price: "Not listed",
    source: "https://www.visitabuja.org/",
    cats: ["concert", "culture"]
  },

  /* ---------------- December 20-22 ---------------- */
  {
    id: "cavy-fest-abuja",
    section: "dec-20-22",
    title: "The Cavemen: Cavy Fest (Abuja) — Dec 22, 2026",
    desc: "Venue: Bali Event Centre, City Park, Wuse 2 (7:00 PM). The highlife brothers close their year in Abuja. Early bird ₦20,000; regular ₦30,000; group of 5 ₦125,000; VIP ₦50,000; tables ₦500,000–₦1,000,000. Tickets via the link in The Cavemen's bio.",
    start: "2026-12-22", time: "7:00 PM", venue: "Bali Event Centre, City Park, Wuse 2", price: "₦20,000 – ₦1,000,000",
    tickets: "https://x.com/StayCavy/status/2118703336111186330",
    source: "https://lifestyle.thecable.ng/full-list-events-attend-nigeria-detty-december/",
    organiser: "The Cavemen", x: "StayCavy",
    cats: ["concert"], cover: { tone: 2, kicker: "Highlife", big: "CAVY FEST", sub: "Bali City Park · Dec 22" }
  },
  {
    id: "genxpo",
    section: "dec-20-22",
    title: "GENXPO 2026 (Dec 20)",
    desc: "Venue: Tobix Recreational Park & Garden, Kado (2:00 PM – midnight). Youth-culture festival with live music, DJs, fashion, games and food. From ₦7,000.",
    start: "2026-12-20", time: "2:00 PM – midnight", venue: "Tobix Park, Kado", price: "From ₦7,000",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["culture", "party"]
  },
  {
    id: "family-reunion-fam-odb",
    section: "dec-20-22",
    title: "Family Reunion with Fam ODB (Dec 20)",
    desc: "Venue: Bali Abuja, City Park, Wuse 2 (from 6:00 PM). Sunday-evening hangout led by singer Fam ODB. ₦10,000; Visit Abuja reported a waiting list.",
    start: "2026-12-20", time: "6:00 PM", venue: "Bali Abuja, City Park", price: "₦10,000",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["concert", "party"]
  },
  {
    id: "rewind-transcorp",
    section: "dec-20-22",
    title: "\"Rewind\" Holiday Flashback Concert (Dec 20)",
    desc: "Venue: Transcorp Hilton Abuja. Part of the hotel's festive programme: a night of throwback hits. Ask the hotel for prices.",
    start: "2026-12-20", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["concert"]
  },
  {
    id: "night-of-classics",
    section: "dec-20-22",
    title: "Night of Classics (11th edition)",
    desc: "Dec 22, 2026 (5:00 PM). Venue: Congress Hall, Transcorp Hilton. Annual classical concert with soprano Pat the Singingbird. From ₦10,000. One listing shows 26 Dec, so confirm the date.",
    start: "2026-12-22", time: "5:00 PM", venue: "Congress Hall, Transcorp Hilton", price: "From ₦10,000",
    tickets: "https://wetinuneed.com",
    source: "https://www.visitabuja.org/event/night-of-classics/",
    note: "One listing shows 26 Dec.",
    cats: ["concert", "culture"]
  },
  {
    id: "christmas-classics-transcorp",
    section: "dec-20-22",
    title: "Christmas Classics (Dec 22)",
    desc: "Venue: Transcorp Hilton Abuja. Christmas concert in the hotel's December programme. Ask the hotel for prices.",
    start: "2026-12-22", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["concert", "family"]
  },

  /* ---------------- December 23-27 ---------------- */
  {
    id: "christmas-wonderland-continental",
    section: "dec-23-27",
    title: "Christmas Wonderland Village (Dec 23–27)",
    desc: "Venue: Abuja Continental, Wuse 2. Santa's House, bouncing castles, mascots, games, food and shopping. ₦7,000; free for brunch guests, per the hotel's programme.",
    start: "2026-12-23", end: "2026-12-27", venue: "Abuja Continental", price: "₦7,000",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["family"]
  },
  {
    id: "christmas-stage-play",
    section: "dec-23-27",
    title: "Christmas Stage Play (Dec 23)",
    desc: "Venue: Transcorp Hilton Abuja. Festive theatre night in the hotel's December programme. Ask the hotel for prices.",
    start: "2026-12-23", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["comedy", "family"]
  },
  {
    id: "white-christmas-jazz",
    section: "dec-23-27",
    title: "White Christmas Jazz Evening (Christmas Eve)",
    desc: "Dec 24, 2026. Venue: Transcorp Hilton Abuja. Jazz evening for Christmas Eve. Ask the hotel for prices.",
    start: "2026-12-24", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["concert"]
  },
  {
    id: "carol-salsa-night",
    section: "dec-23-27",
    title: "Christmas Carol & Salsa Night (Christmas Eve)",
    desc: "Dec 24, 2026. Venue: Abuja Continental. Carols and salsa to see in Christmas. Ask the hotel for prices.",
    start: "2026-12-24", venue: "Abuja Continental", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["family", "party"]
  },
  {
    id: "christmas-in-d-city",
    section: "dec-23-27",
    title: "Christmas in D City (Christmas Day)",
    desc: "Dec 25, 2026. Venue: Transcorp Hilton Abuja. Family comedy show on Christmas Day. Ask the hotel for prices.",
    start: "2026-12-25", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["comedy", "family"]
  },
  {
    id: "festive-brunches-continental",
    section: "dec-23-27",
    title: "Christmas & Boxing Day Brunches (Dec 25–26)",
    desc: "Venue: Abuja Continental. Festive brunches across Christmas Day and Boxing Day; brunch guests get into the Wonderland Village free. Ask the hotel for prices.",
    start: "2026-12-25", end: "2026-12-26", venue: "Abuja Continental", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["food", "family"]
  },

  /* ---------------- Late Dec - Early Jan ---------------- */
  {
    id: "llona-on-the-road",
    section: "late-dec",
    title: "Llona: On The Road Abuja — Dec 29, 2026",
    desc: "Venue: Bali Abuja, City Park, Ahmadu Bello Way, Wuse 2. Blue carpet from 5:00 PM, show at 6:00 PM. One of the last concert nights of the year. Regular ₦20,000; table for 10 ₦1,000,000.",
    start: "2026-12-29", time: "5:00 PM (show 6:00 PM)", venue: "Bali Abuja, City Park, Wuse 2", price: "₦20,000 – ₦1,000,000",
    tickets: "https://www.apitix.com/product/llona-on-the-road-abuja/",
    source: "https://www.visitabuja.org/event/llona-on-the-road-abuja/",
    organiser: "True Life Fest x The Upnort",
    cats: ["concert"], cover: { tone: 5, kicker: "On The Road", big: "LLONA", sub: "Bali City Park · Dec 29" }
  },
  {
    id: "afrobeat-carnival",
    section: "late-dec",
    title: "Afrobeat Carnival Abuja (18+) — Dec 30",
    desc: "Venue: Moshood Abiola National Stadium helipad, Constitution Avenue (6:30 PM – 11:30 PM). Night carnival of live music, DJs, dance, fashion and food. Adults only. The organisers haven't confirmed a lineup or prices; ignore star lineups on resale sites until they do.",
    start: "2026-12-30", time: "6:30 PM – 11:30 PM", venue: "National Stadium helipad", price: "Not confirmed",
    tickets: "https://beatstorapon.com/event/afrobeat-carnival-6ab35702b15a11f67ab5233e",
    source: "https://www.visitabuja.org/event/afrobeat-carnival-abuja/",
    cats: ["concert", "party"]
  },
  {
    id: "nye-continental",
    section: "late-dec",
    title: "New Year's Eve Crossover Party with Fireworks (Dec 31)",
    desc: "Venue: Abuja Continental, Wuse 2. Countdown party with a fireworks display. Ask the hotel for prices.",
    start: "2026-12-31", venue: "Abuja Continental", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["party"]
  },
  {
    id: "city-gate-fireworks",
    section: "late-dec",
    title: "City Gate New Year Fireworks (announced)",
    desc: "The FCT Minister announced Abuja's first New Year fireworks display at the City Gate. No time or viewing arrangements had been published by mid-December.",
    start: "2026-12-31", venue: "City Gate, Abuja", price: "Free (details TBC)",
    source: "https://allafrica.com/stories/202608040087.html",
    note: "Announced; no time or viewing details yet.",
    cats: ["family"]
  },
  {
    id: "crossover-services",
    section: "late-dec",
    title: "Crossover Services (New Year's Eve)",
    desc: "Most churches hold watch-night services from about 9–10 PM past midnight. Dunamis usually crosses over at the Glory Dome, Airport Road; NSPPD used the National Stadium last year. 2026 details are announced by each church.",
    start: "2026-12-31", time: "From about 9:00 PM", venue: "Churches across Abuja", price: "Free",
    source: "https://www.visitabuja.org/new-years-eve-abuja/",
    cats: ["family"]
  },
  {
    id: "new-year-brunch",
    section: "late-dec",
    title: "New Year Brunch (Jan 1, 2027)",
    desc: "Venue: Abuja Continental. First brunch of 2027 after the crossover. Ask the hotel for prices.",
    start: "2027-01-01", venue: "Abuja Continental", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["food"]
  },
  {
    id: "first-2-laff",
    section: "late-dec",
    title: "\"1st 2 Laff\" Comedy Show (Jan 1, 2027)",
    desc: "Venue: Transcorp Hilton Abuja. New Year's Day comedy show. Ask the hotel for prices.",
    start: "2027-01-01", venue: "Transcorp Hilton", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["comedy"]
  },

  /* ---------------- All season ---------------- */
  {
    id: "jav-christmas-village",
    section: "all-season",
    title: "JAV Christmas Village: Whimsical Christmas 2026",
    desc: "Dec 5, 2026 – Jan 3, 2027, daily 4:00 PM – 10:30 PM. Venue: Old Parade Ground, Area 10, Garki. Billed as having Africa's tallest Christmas tree, with 30+ free games, rides, live music, food, shopping and photos with Santa. ₦6,000 entry.",
    start: "2026-12-05", end: "2027-01-03", time: "4:00 PM – 10:30 PM daily", venue: "Old Parade Ground, Garki", price: "₦6,000",
    tickets: "https://jav.ng",
    source: "https://www.visitabuja.org/event/jav-christmas-village-whimsical-christmas-2026/",
    organiser: "JAV Festive Destinations", ig: "javfestivedestinations",
    cats: ["family"], cover: { tone: 6, kicker: "Daily till Jan 3", big: "CHRISTMAS VILLAGE", sub: "Old Parade Ground" }
  },
  {
    id: "jav-santas-ville",
    section: "all-season",
    title: "JAV Santa's Ville: A White Christmas at Transcorp Hilton",
    desc: "Dec 13, 2026 – Jan 3, 2027 (4:00 PM – 10:30 PM). Venue: Transcorp Hilton Abuja. Games, shopping, entertainment and Santa. About ₦9,000–₦10,000 (listings differ).",
    start: "2026-12-13", end: "2027-01-03", time: "4:00 PM – 10:30 PM", venue: "Transcorp Hilton", price: "₦9,000 – ₦10,000",
    tickets: "https://highlywelcome.com/",
    source: "https://www.visitabuja.org/event/jav-santas-ville-a-white-christmas-at-transcorp-hilton/",
    organiser: "JAV Festive Destinations", ig: "javfestivedestinations",
    cats: ["family"]
  },
  {
    id: "jav-techno-christmas",
    section: "all-season",
    title: "JAV Techno Christmas at Jabi Lake Mall",
    desc: "Dec 12, 2026 – Jan 3, 2027. Venue: Jabi Lake Mall. JAV's mall edition of its Christmas experience. Tickets at the desk.",
    start: "2026-12-12", end: "2027-01-03", venue: "Jabi Lake Mall", price: "Tickets at the desk",
    source: "https://www.visitabuja.org/event/jav-christmas-village-whimsical-christmas-2026/",
    organiser: "JAV Festive Destinations", ig: "javfestivedestinations",
    cats: ["family"]
  },

  /* ---------------- December 1-6 ---------------- */
  {
    id: "victony-bonfire-abuja",
    section: "dec-1-6",
    title: "Victony — The Bonfire Experience (Abuja)",
    desc: "Dec 4, 2026 (8:00 PM). Victony opened his December tour in the capital. Rockstar from ₦10,000; Legend from ₦50,000; sections for 6–10 people ₦1m–₦3m.",
    start: "2026-12-04", time: "8:00 PM", venue: "Abuja (venue announced to ticket holders)", price: "From ₦10,000",
    source: "https://lifestyle.thecable.ng/full-list-events-attend-nigeria-detty-december/",
    cats: ["concert"], cover: { tone: 7, kicker: "Tour opener", big: "VICTONY", sub: "The Bonfire Experience" }
  },
  {
    id: "abuja-xmas-fair",
    section: "dec-1-6",
    title: "Abuja Xmas Fair 2026 (Nov 27 – Dec 3)",
    desc: "Venue: Old Parade Ground, Area 10, Garki. 200+ artisans and live craft auctions.",
    start: "2026-11-27", end: "2026-12-03", venue: "Old Parade Ground, Garki", price: "Not listed",
    source: "https://www.visitabuja.org/event/abuja-xmas-fair-2026/",
    cats: ["food", "culture"]
  },
  {
    id: "pnuemafest",
    section: "dec-1-6",
    title: "PNUEMAFEST 2026 (Dec 2–6)",
    desc: "Venue: Word Aflame Ministries. Free five-day gospel gathering.",
    start: "2026-12-02", end: "2026-12-06", venue: "Word Aflame Ministries", price: "Free",
    source: "https://www.visitabuja.org/event/pnuemafest-2026/",
    cats: ["concert"]
  },
  {
    id: "africa-creative-showcase",
    section: "dec-1-6",
    title: "Africa Creative Showcase 2026 (Dec 4–5)",
    desc: "Venue: Old Parade Ground. Free showcase of film, live music, runway shows and creative-tech exhibits.",
    start: "2026-12-04", end: "2026-12-05", venue: "Old Parade Ground", price: "Free",
    source: "https://www.visitabuja.org/event/africa-creative-showcase-2026/",
    cats: ["culture"]
  },
  {
    id: "moelogo-abuja",
    section: "dec-1-6",
    title: "Moelogo Live in Abuja (Dec 5)",
    desc: "Venue: The UpeRoom. Intimate acoustic Afrosoul concert. ₦15,000.",
    start: "2026-12-05", venue: "The UpeRoom", price: "₦15,000",
    source: "https://newtelegraphng.com/detty-december-diary-shows-events-movies-concerts-nationwide/",
    cats: ["concert"]
  },
  {
    id: "green-gardens-carnival",
    section: "dec-1-6",
    title: "Green Gardens Carnival 2026 (Dec 5)",
    desc: "Venue: Green Gardens & Events Complex, Zone 1, Wuse (from 11:00 AM). Games, music and food. Children free; adults ₦2,000.",
    start: "2026-12-05", time: "From 11:00 AM", venue: "Green Gardens, Wuse", price: "₦2,000 (kids free)",
    source: "https://www.visitabuja.org/event/green-gardens-carnival-2026/",
    cats: ["family"]
  },
  {
    id: "capital-food-fest",
    section: "dec-1-6",
    title: "The Capital Food Fest 2026 (Dec 5)",
    desc: "Venue: Harrow Park, Wuse 2 (from 12 noon). Food village celebrating Nigeria's major tribes, cook-offs, sip & paint, kiddies' funfair and games. ₦2,000 online or ₦5,000 at the gate.",
    start: "2026-12-05", time: "From 12:00 PM", venue: "Harrow Park, Wuse 2", price: "₦2,000 – ₦5,000",
    tickets: "https://selar.com/thecapitalfoodfest",
    source: "https://www.visitabuja.org/event/the-capital-food-fest-2026/",
    cats: ["food", "family"]
  },
  {
    id: "poc-collective",
    section: "dec-1-6",
    title: "The POC Collective Popup (Dec 5)",
    desc: "Venue: Thyme by Flour. Food and lifestyle pop-up.",
    start: "2026-12-05", venue: "Thyme by Flour", price: "Not listed",
    source: "https://www.visitabuja.org/event/the-poc-collective-popup/",
    cats: ["food"]
  },
  {
    id: "johnnys-room-8",
    section: "dec-1-6",
    title: "Johnny's Room Live 8: Abuja (Dec 6)",
    desc: "Venue: FCT Exhibition Pavilion, beside the International Conference Centre, Central Area (6:00 PM). Johnny Drille brought the eighth Johnny's Room to Abuja. Early bird ₦15,000 up to ₦2,500,000 premium tables.",
    start: "2026-12-06", time: "6:00 PM", venue: "FCT Exhibition Pavilion", price: "₦15,000 – ₦2,500,000",
    source: "https://www.visitabuja.org/event/johnnys-room-live-8-abuja/",
    cats: ["concert"], cover: { tone: 8, kicker: "Johnny Drille", big: "JOHNNY'S ROOM 8", sub: "Exhibition Pavilion" }
  },

  /* ---------------- December 10-12 ---------------- */
  {
    id: "spyro-live",
    section: "dec-10-12",
    title: "Spyro Live in Concert (Dec 12)",
    desc: "Venue: The 21 Arena, Arts & Crafts Village (6:00 PM). Owambe tickets from ₦25,000; Top Floor ₦250,000; tables also sold.",
    start: "2026-12-12", time: "6:00 PM", venue: "The 21 Arena, Arts & Crafts Village", price: "From ₦25,000",
    tickets: "https://spyrolive.com",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["concert"], cover: { tone: 9, kicker: "Live in concert", big: "SPYRO", sub: "The 21 Arena · Dec 12" }
  },
  {
    id: "abuja-reggae-festival",
    section: "dec-10-12",
    title: "8th Abuja Reggae Festival (Dec 12)",
    desc: "Venue: Green View Garden, Gudu (from 5:00 PM). Free, family-friendly community festival of reggae, culture and food under the banner \"Reggae for humanity, peace, love & unity\".",
    start: "2026-12-12", time: "From 5:00 PM", venue: "Green View Garden, Gudu", price: "Free",
    source: "https://allevents.in/abuja/abuja-reggae-festival/200030827303040",
    ig: "abuja.reggaefestival",
    cats: ["concert", "family"]
  },
  {
    id: "ejanla-fest",
    section: "dec-10-12",
    title: "Ejanla Fest 2026 (Dec 11)",
    desc: "Venue: Harrow Park, Wuse 2. Daytime carnival from 11 AM, then an evening live concert from 7 PM. From ₦7,000.",
    start: "2026-12-11", time: "11:00 AM & 7:00 PM", venue: "Harrow Park, Wuse 2", price: "From ₦7,000",
    source: "https://newtelegraphng.com/detty-december-diary-shows-events-movies-concerts-nationwide/",
    cats: ["culture", "concert"]
  },
  {
    id: "ravebujj",
    section: "dec-10-12",
    title: "Ravebujj: No Rules (Dec 11)",
    desc: "Venue: Sweetsound Hub, Eden Park & Garden, Utako. Underground rave and DJ showcase, 18+. From ₦8,333.",
    start: "2026-12-11", venue: "Sweetsound Hub, Utako", price: "From ₦8,333",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["party"]
  },
  {
    id: "py-funfair",
    section: "dec-10-12",
    title: "P&Y Children's Funfair (Dec 11)",
    desc: "Venue: Jabi Boat Club (10:00 AM – 4:00 PM). ₦18,000 per child covers games, bouncy castle, mini pool, food, drinks and a party pack. Limited places.",
    start: "2026-12-11", time: "10:00 AM – 4:00 PM", venue: "Jabi Boat Club", price: "₦18,000 per child",
    source: "https://www.visitabuja.org/event/py-childrens-funfair/",
    cats: ["family"]
  },
  {
    id: "afro-hair-festival",
    section: "dec-10-12",
    title: "Afro Hair Culture & Beauty Festival (Dec 11–12)",
    desc: "Venue: Transcorp Hilton Abuja. Free two-day festival of natural hair, beauty and culture.",
    start: "2026-12-11", end: "2026-12-12", venue: "Transcorp Hilton", price: "Free",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["culture"]
  },
  {
    id: "iron-convention",
    section: "dec-10-12",
    title: "The Iron Convention (Dec 10)",
    desc: "Venue: Cage Club, Wuse 2. Midweek club night that opened the second weekend early.",
    start: "2026-12-10", venue: "Cage Club, Wuse 2", price: "Not listed",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["party"]
  },
  {
    id: "laughtercetamol",
    section: "dec-10-12",
    title: "Laughtercetamol: The Kings Edition (Dec 12)",
    desc: "Venue: Blossom Forth Event Center, Kubwa (7:00 PM). Comedy night with MC EFCC. From ₦5,000.",
    start: "2026-12-12", time: "7:00 PM", venue: "Blossom Forth Event Center, Kubwa", price: "From ₦5,000",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["comedy"]
  },
  {
    id: "dj-tunez-blackout",
    section: "dec-10-12",
    title: "Ogbafia: DJ Tunez Blackout (Dec 12–13)",
    desc: "Venue: Cage Club, Wuse 2 (from 11:00 PM). Two club nights with DJ Tunez. Entry by RSVP through the organiser.",
    start: "2026-12-12", end: "2026-12-13", time: "11:00 PM", venue: "Cage Club, Wuse 2", price: "RSVP",
    tickets: "https://highlywelcome.com/",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["party"]
  },
  {
    id: "masked-party",
    section: "dec-10-12",
    title: "The Masked Party (Dec 12–16)",
    desc: "Venue: Tobix Recreational Park & Garden, Kado. Masquerade-themed outdoor party over five days. From ₦5,000.",
    start: "2026-12-12", end: "2026-12-16", venue: "Tobix Park, Kado", price: "From ₦5,000",
    source: "https://newtelegraphng.com/detty-december-diary-shows-events-movies-concerts-nationwide/",
    cats: ["party"]
  },
  {
    id: "made-in-nigeria-expo",
    section: "dec-10-12",
    title: "Made-in-Nigeria Export Exhibition 2026 (Dec 12–13)",
    desc: "Two-day exhibition of Nigerian-made products. Listings give the venue as Luxe Lush Park or Riverplate Park, Wuse 2; register on the organiser's page.",
    start: "2026-12-12", end: "2026-12-13", venue: "Luxe Lush Park / Riverplate Park", price: "Registration",
    source: "https://www.visitabuja.org/event/made-in-nigeria-export-exhibition-2026/",
    cats: ["food", "culture"]
  },
  {
    id: "positivenaija-art",
    section: "dec-10-12",
    title: "PositiveNaija Art Drawing Competition & Exhibition (Dec 12)",
    desc: "Venue: PositiveNaija Art Gallery, Karu Site. Creative morning for young artists; registration fee applies.",
    start: "2026-12-12", venue: "PositiveNaija Art Gallery, Karu", price: "Registration fee",
    source: "https://www.visitabuja.org/event/positivenaija-art-drawing-competition-exhibition-2026/",
    cats: ["culture", "family"]
  },

  /* ---------------- December 13-16 ---------------- */
  {
    id: "wizkid-live-out-loud",
    section: "dec-13-16",
    title: "Wizkid Live in Abuja — Live Out Loud Music Festival",
    desc: "Dec 13, 2026. Venue: Eagle Square, Central Business District. Gates 4:00 PM, Wizkid on stage around 10:00 PM. Wizkid's Abuja homecoming headline show. Tickets from ₦50,000 to ₦2,562,500 (Gold Table for 8) via Tix Africa. 18+, or with a ticketed adult guardian.",
    start: "2026-12-13", time: "Gates 4:00 PM", venue: "Eagle Square, CBD", price: "₦50,000 – ₦2,562,500",
    tickets: "https://wizkid.tix.africa/",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["concert"], cover: { tone: 0, kicker: "Live Out Loud", big: "WIZKID", sub: "Eagle Square · Dec 13" }
  },
  {
    id: "iconiq-fest-abuja-fola",
    section: "dec-13-16",
    title: "ICONIQ Fest Abuja: FOLA — Cloud 9 (Dec 16)",
    desc: "Venue: Bali Recreational Park, City Park, Wuse 2 (doors 6–7 PM). ICONIQ Fest opened its 2026 run in Abuja with FOLA before moving to The Lekki Coliseum. Regular ₦35,000; VIP ₦80,000; tables ₦3m–₦5m.",
    start: "2026-12-16", time: "6:00 PM", venue: "Bali Recreational Park, Wuse 2", price: "₦35,000 – ₦5,000,000",
    tickets: "https://iconiqfest.com",
    source: "https://www.legit.ng/entertainment/music/1747112-iconiq-fest-20-returns-night-lagos-concert-abuja-show/",
    cats: ["concert"], cover: { tone: 10, kicker: "ICONIQ Fest", big: "FOLA", sub: "Cloud 9 · Dec 16" }
  },
  {
    id: "guards-polo-finale",
    section: "dec-13-16",
    title: "Guards Polo Carnival Grand Finale (Dec 13)",
    desc: "Venue: Guards Polo Club, Asokoro. Finale of the polo carnival; organisers planned family activities and music.",
    start: "2026-12-13", venue: "Guards Polo Club, Asokoro", price: "Ask the club",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["sport", "family"]
  },
  {
    id: "christmas-around-the-world-brunch",
    section: "dec-13-16",
    title: "Christmas Around the World Brunch (Dec 13)",
    desc: "Venue: Abuja Continental. Themed Sunday brunch. Ask the hotel for prices.",
    start: "2026-12-13", venue: "Abuja Continental", price: "Ask the hotel",
    source: "https://www.abujacity.com/post/detty-december-abuja-2026",
    cats: ["food"]
  },
  {
    id: "heritage-fashion-show",
    section: "dec-13-16",
    title: "Heritage Fashion Show '26 (Dec 13)",
    desc: "Venue: Monoliza Event Center, CBD. Runway of contemporary and traditional Nigerian fashion. From ₦8,500.",
    start: "2026-12-13", venue: "Monoliza, CBD", price: "From ₦8,500",
    source: "https://newtelegraphng.com/detty-december-diary-shows-events-movies-concerts-nationwide/",
    cats: ["culture"]
  },
  {
    id: "african-invitational-swimming",
    section: "dec-13-16",
    title: "First African Invitational Swimming Championship (Dec 14–20)",
    desc: "Venue: Moshood Abiola National Stadium. Organisers expect over 1,000 swimmers aged 14–18 from 32 African countries. Spectator details not published.",
    start: "2026-12-14", end: "2026-12-20", venue: "Moshood Abiola National Stadium", price: "Not published",
    source: "https://www.riotimesonline.com/what-to-do-in-abuja-in-december-2026/",
    cats: ["sport"]
  }
];

#!/usr/bin/env node
/*
 * Daily check for new Abuja events.
 *
 * Reads upcoming events from Visit Abuja's public events feed (WordPress "The Events Calendar" REST API),
 * skips anything already listed in data/events.js or data/auto-events.js, and writes the new ones to
 * data/auto-events.js. It also drops auto-added events whose date has passed.
 *
 * The GitHub Action in .github/workflows/check-new-events.yml runs this every 24 hours and opens a pull
 * request with whatever it found, so nothing goes live until you merge it.
 *
 * Usage:
 *   node scripts/check-new-events.mjs                 # check the next 45 days, update data/auto-events.js
 *   node scripts/check-new-events.mjs --days 60
 *   node scripts/check-new-events.mjs --dry-run       # print what would change, write nothing
 *   node scripts/check-new-events.mjs --fixture f.json # read a saved API response instead of the network
 *   node scripts/check-new-events.mjs --summary out.md # also write a Markdown summary (used for the PR text)
 *
 * Needs Node 18+ (built-in fetch). No dependencies.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EVENTS_FILE = path.join(ROOT, "data/events.js");
const AUTO_FILE = path.join(ROOT, "data/auto-events.js");
const API = "https://www.visitabuja.org/wp-json/tribe/events/v1/events";

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const DAYS = Number(opt("--days", 45));
const DRY = args.includes("--dry-run");
const FIXTURE = opt("--fixture");
const SUMMARY = opt("--summary");

/* ---------- dates (Abuja time) ---------- */
const lagosDate = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(d);
const TODAY = lagosDate(new Date());
const UNTIL = lagosDate(new Date(Date.now() + DAYS * 864e5));

/* ---------- load what the site already has ---------- */
function loadWindowFile(file) {
  if (!fs.existsSync(file)) return {};
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  return sandbox.window;
}
const curated = loadWindowFile(EVENTS_FILE).EVENTS || [];
const autoExisting = loadWindowFile(AUTO_FILE).AUTO_EVENTS || [];

/* ---------- helpers ---------- */
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…" };
function decode(s) {
  return String(s || "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}
const stripHtml = (h) => decode(String(h || "").replace(/<br\s*\/?>/gi, " ").replace(/<\/p>/gi, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
function clip(text, max = 420) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
const normUrl = (u) => String(u || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[?#].*$/, "").replace(/\/+$/, "");
const words = (t) => new Set(decode(t).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((w) => w.length > 2 && !["the", "and", "with", "abuja", "live", "edition", "2026", "2027"].includes(w)));
function similar(a, b) {
  const A = words(a), B = words(b);
  if (!A.size || !B.size) return false;
  let both = 0; for (const w of A) if (B.has(w)) both++;
  return both / Math.min(A.size, B.size) >= 0.6;
}
function time12(iso) {
  const [h, m] = iso.slice(11, 16).split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}
const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");
const CATS = { "music-and-concerts": "concert", nightlife: "party", family: "family", "food-and-drink": "food", food: "food", "arts-and-culture": "culture", arts: "culture", comedy: "comedy", theatre: "comedy" };

/* ---------- fetch ---------- */
async function fetchAll() {
  if (FIXTURE) return JSON.parse(fs.readFileSync(FIXTURE, "utf8")).events || [];
  const out = [];
  for (let page = 1; page <= 20; page++) {
    const url = `${API}?per_page=50&page=${page}&start_date=${TODAY}%2000:00:00&end_date=${UNTIL}%2023:59:59&status=publish`;
    const res = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "abuja-december-events daily check (+https://github.com/Moses-Onche/abuja-december-events)" } });
    if (res.status === 400 && page > 1) break; // past the last page
    if (!res.ok) throw new Error(`Visit Abuja feed returned HTTP ${res.status} for page ${page}`);
    const data = await res.json();
    out.push(...(data.events || []));
    if (!data.total_pages || page >= data.total_pages) break;
  }
  return out;
}

/* ---------- convert one feed item to the site's event format ---------- */
function toEvent(x) {
  const start = x.start_date.slice(0, 10);
  const end = x.end_date ? x.end_date.slice(0, 10) : start;
  const cats = [...new Set((x.categories || []).map((c) => CATS[c.slug]).filter(Boolean))];
  const values = (x.cost_details && x.cost_details.values) || [];
  let price = decode(x.cost || "").trim();
  if (values.length === 1) price = values[0] === "0" ? "Free" : naira(values[0]);
  else if (values.length > 1) price = `${naira(values[0])} – ${naira(values[values.length - 1])}`;
  const venue = x.venue && x.venue.venue ? [decode(x.venue.venue), decode(x.venue.address || "")].filter(Boolean).join(", ") : "";
  const website = x.website && !normUrl(x.website).startsWith("visitabuja.org") ? x.website : "";
  const org = (x.organizer || [])[0];
  const ig = org && /instagram\.com\/([^/?#]+)/i.exec(org.website || "");
  const e = {
    id: "auto-" + x.slug,
    title: decode(x.title),
    desc: clip(stripHtml(x.description)),
    start,
    ...(end !== start ? { end } : {}),
    ...(x.all_day ? {} : { time: `${time12(x.start_date)} – ${time12(x.end_date)}`.replace(" – 11:59 PM", "") }),
    venue,
    price: price || "See event page",
    tickets: website || x.url,
    ...(website ? {} : { cta: "Event details" }),
    source: x.url,
    ...(org ? { organiser: decode(org.organizer) } : {}),
    ...(ig ? { ig: ig[1] } : {}),
    cats: cats.length ? cats : ["culture"],
    ...(cats.includes("family") ? { family: true } : {}),
    auto: true,
    found: TODAY
  };
  return e;
}

/* ---------- main ---------- */
const known = [...curated, ...autoExisting];
const knownUrls = new Set(known.flatMap((e) => [e.source, e.tickets]).filter(Boolean).map(normUrl));
function isKnown(e) {
  if (knownUrls.has(normUrl(e.source)) || (e.tickets && knownUrls.has(normUrl(e.tickets)))) return true;
  return known.some((k) => similar(k.title, e.title) && (k.start === e.start || (k.start <= e.start && (k.end || k.start) >= e.start)));
}

const feed = await fetchAll();
const found = [];
for (const x of feed) {
  if (!x.start_date || x.hide_from_listings || x.status !== "publish") continue;
  const e = toEvent(x);
  if ((e.end || e.start) < TODAY) continue;
  if (isKnown(e) || found.some((f) => f.id === e.id)) continue;
  found.push(e);
}

const kept = autoExisting.filter((e) => (e.end || e.start) >= TODAY);
const removed = autoExisting.length - kept.length;
const next = [...kept, ...found].sort((a, b) => a.start.localeCompare(b.start));

const header = `/*
 * Events found by the daily check (scripts/check-new-events.mjs).
 * The GitHub Action adds entries here and opens a pull request so you can review them before they go live.
 * To keep one permanently, move it into data/events.js; to reject one, delete it here.
 * Last run: ${TODAY}
 */
`;
const output = header + "window.AUTO_EVENTS = " + JSON.stringify(next, null, 2) + ";\n";
const before = fs.existsSync(AUTO_FILE) ? fs.readFileSync(AUTO_FILE, "utf8").replace(/ \* Last run: .*\n/, "") : "";
const changed = found.length > 0 || removed > 0 || before !== output.replace(/ \* Last run: .*\n/, "");

console.log(`Checked ${feed.length} upcoming listings (${TODAY} to ${UNTIL}).`);
console.log(`New: ${found.length}. Past auto-added events removed: ${removed}.`);
for (const e of found) console.log(`  + ${e.start}  ${e.title}  (${e.source})`);

if (SUMMARY) {
  const lines = [
    `The daily check looked at ${feed.length} upcoming listings on Visit Abuja (${TODAY} to ${UNTIL}).`,
    "",
    found.length ? `**${found.length} new event(s)** were added to \`data/auto-events.js\`:` : "No new events today.",
    "",
    ...found.map((e) => `- **${e.title}**, ${e.start}${e.end ? " to " + e.end : ""} at ${e.venue || "venue not given"}. ${e.price}. [Source](${e.source})`),
    "",
    removed ? `${removed} auto-added event(s) whose date has passed were removed.` : "",
    "",
    "Check each event against the organiser's own page before merging. Merging puts them on the site; delete any you don't want from `data/auto-events.js` first. New events use a generated poster; add a flyer with a `flyer:` line if you have one."
  ];
  fs.writeFileSync(SUMMARY, lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n") + "\n");
}
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\ncount=${found.length}\n`);

if (DRY) console.log("Dry run: nothing written.");
else if (changed) { fs.writeFileSync(AUTO_FILE, output); console.log("Updated data/auto-events.js"); }
else console.log("No changes.");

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
const API = process.env.VISIT_ABUJA_API || "https://www.visitabuja.org/wp-json/tribe/events/v1/events";
const SITE = "https://abuja-detty-december.vercel.app/";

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
/* Visit Abuja sometimes answers "429 Too Many Requests" (or a 5xx) to GitHub's shared runners.
   Each page is retried a few times with growing pauses, honouring the site's Retry-After header,
   and pages are fetched slowly. If the site still won't answer, the run ends with a warning and
   changes nothing, so one busy moment doesn't mark the daily check as failed. */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE_WAIT = Number(process.env.CHECK_RETRY_BASE_MS || 30000); // 30 s, then 60 s, then 120 s
const PAGE_GAP = Number(process.env.CHECK_PAGE_GAP_MS || 2000);
const TRIES = 4;
class FeedUnavailable extends Error {}

async function getPage(url, page) {
  let last = "";
  for (let attempt = 1; attempt <= TRIES; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers: { Accept: "application/json", "User-Agent": `Abuja Detty December daily event check (+${SITE})` } });
    } catch (err) {
      last = `network error (${err.cause?.code || err.message})`;
    }
    if (res) {
      if (res.ok || res.status === 400) return res;
      last = `HTTP ${res.status}`;
      if (res.status !== 429 && res.status < 500) throw new Error(`Visit Abuja feed returned ${last} for page ${page}`);
    }
    if (attempt === TRIES) break;
    const retryAfter = Number(res?.headers.get("retry-after"));
    const wait = Math.min(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : BASE_WAIT * 2 ** (attempt - 1), 5 * 60 * 1000);
    console.log(`Page ${page}: ${last}. Trying again in ${Math.round(wait / 1000)} s (attempt ${attempt + 1} of ${TRIES}).`);
    await sleep(wait);
  }
  throw new FeedUnavailable(`Visit Abuja feed still returned ${last} for page ${page} after ${TRIES} tries`);
}

async function fetchAll() {
  if (FIXTURE) return JSON.parse(fs.readFileSync(FIXTURE, "utf8")).events || [];
  const out = [];
  for (let page = 1; page <= 20; page++) {
    if (page > 1) await sleep(PAGE_GAP);
    const url = `${API}?per_page=50&page=${page}&start_date=${TODAY}%2000:00:00&end_date=${UNTIL}%2023:59:59&status=publish`;
    const res = await getPage(url, page);
    if (res.status === 400) { if (page > 1) break; throw new Error("Visit Abuja feed returned HTTP 400 for page 1"); }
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
  /* The feed lists costs as numbers ("5000") or words ("free"), so only real amounts are shown as naira. */
  const values = (x.cost_details && x.cost_details.values) || [];
  const amounts = values.map(Number).filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b);
  const hasFree = values.some((v) => String(v).trim() === "0" || /free/i.test(v)) || /^\s*free\b/i.test(decode(x.cost || ""));
  let price = decode(x.cost || "").trim();
  if (amounts.length && hasFree) price = `Free – ${naira(amounts[amounts.length - 1])}`;
  else if (amounts.length === 1) price = naira(amounts[0]);
  else if (amounts.length > 1) price = `${naira(amounts[0])} – ${naira(amounts[amounts.length - 1])}`;
  else if (hasFree) price = "Free";
  if (/NaN/.test(price)) price = "";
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
    ...(website ? (price === "Free" ? { cta: "Register free" } : {}) : { cta: "Event details" }),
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

let feed;
try {
  feed = await fetchAll();
} catch (err) {
  if (!(err instanceof FeedUnavailable)) throw err;
  const note = `${err.message}. The site is probably limiting requests from GitHub's servers; nothing was changed, and tomorrow's run will try again.`;
  console.log(`::warning title=Visit Abuja feed unavailable::${note}`);
  if (SUMMARY) fs.writeFileSync(SUMMARY, `Skipped today: ${note}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Daily check skipped\n\n${note}\n`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, "changed=false\ncount=0\n");
  process.exit(0);
}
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

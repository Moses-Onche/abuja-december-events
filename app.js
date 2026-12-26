(function () {
  "use strict";

  const C = window.COLLECTION;
  const SECTIONS = window.SECTIONS;
  const CATS = window.CATEGORIES;
  /* Today's date in Abuja. Events whose last day is before it are dropped from the page. */
  const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());
  /* Hand-curated events plus any the daily check added (data/auto-events.js). Auto-added events
     have no section, so they go to the section whose date range covers them, or "More events". */
  function placeEvent(e) {
    if (e.section) return e;
    const day = e.start < TODAY ? TODAY : e.start;
    const sec = SECTIONS.find((s) => s.from && day >= s.from && day <= s.to);
    return Object.assign({ cats: [], desc: "" }, e, { section: sec ? sec.id : "more" });
  }
  const EVENTS = window.EVENTS.concat(window.AUTO_EVENTS || []).map(placeEvent).filter((e) => (e.end || e.start) >= TODAY);
  const byId = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ad:" + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem("ad:" + k, JSON.stringify(v)); } catch (_) {} }
  };

  /* ---------- state ---------- */
  const state = {
    view: store.get("view", "grid"),
    q: "",
    cats: new Set(),
    free: false,
    family: false,
    tickets: false,
    savedOnly: false,
    order: "curated",
    gi: 0
  };
  const saved = new Set(store.get("saved", []));

  /* ---------- dates ---------- */
  const fmt = (iso, opts) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", Object.assign({ timeZone: "UTC" }, opts));
  function dateLabel(e) {
    const o = { weekday: "short", day: "numeric", month: "short" };
    if (!e.end || e.end === e.start) return fmt(e.start, Object.assign({ year: "numeric" }, o));
    return fmt(e.start, o) + " – " + fmt(e.end, Object.assign({ year: "numeric" }, o));
  }
  function shortDate(e) {
    const o = { weekday: "short", day: "numeric", month: "short" };
    if (!e.end || e.end === e.start) return fmt(e.start, o);
    return fmt(e.start, { day: "numeric", month: "short" }) + " – " + fmt(e.end, { day: "numeric", month: "short" });
  }
  function status(e) {
    const end = e.end || e.start;
    if (e.start === TODAY && end === TODAY) return "today";
    if (e.start <= TODAY && end >= TODAY) return "now";
    return "upcoming";
  }
  function daysUntil(iso) { return Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(TODAY + "T00:00:00Z")) / 864e5); }
  const isFree = (e) => /^free/i.test(e.price || "");
  const isWeb = (u) => /^https?:/i.test(u || "");
  const linkOf = (e) => (isWeb(e.tickets) ? e.tickets : e.source);
  function ctaLabel(e) {
    if (e.cta) return e.cta;
    if (/^(instagram\.com|x\.com|wa\.me)$/.test(domain(e.tickets))) return "Contact organiser";
    return "Get tickets";
  }
  function ticketBtn(e, cls) {
    if (!e.tickets) return "";
    const ext = isWeb(e.tickets) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn btn-coral ${cls || ""}" href="${esc(e.tickets)}"${ext}>${ICON_TICKET}${esc(ctaLabel(e))}</a>`;
  }
  function media(e, big) {
    if (e.flyer) return `<img class="flyer${big ? " big" : ""}" src="${esc(e.flyer)}" alt="Flyer for ${esc(e.title)}" loading="lazy" decoding="async" />`;
    return poster(e, big);
  }
  function domain(url) { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (_) { return url; } }
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- filtering ---------- */
  function matches(e) {
    if (state.q) {
      const hay = [e.title, e.desc, e.venue, e.organiser, e.ig, e.price, e.priceDetail].join(" ").toLowerCase();
      if (!state.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    if (state.cats.size && !e.cats.some((c) => state.cats.has(c))) return false;
    if (state.free && !isFree(e)) return false;
    if (state.family && !e.family) return false;
    if (state.tickets && !e.tickets) return false;
    if (state.savedOnly && !saved.has(e.id)) return false;
    return true;
  }
  function grouped() {
    return SECTIONS.map((s) => {
      let items = EVENTS.filter((e) => e.section === s.id && matches(e));
      if (state.order === "date") items = items.slice().sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
      return Object.assign({}, s, { items });
    }).filter((s) => s.items.length);
  }
  const flat = () => grouped().flatMap((s) => s.items);

  /* ---------- pieces ---------- */
  const ICON_LINK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  const ICON_TICKET = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6z"/><path d="M13 5v2M13 11v2M13 17v2"/></svg>';
  const ICON_BOOK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';

  function autoCover(e) {
    let h = 0; for (const ch of e.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    /* Keep whole words: cut long titles at the last word that fits, and drop a dangling "at", "the", etc. */
    const fit = (text, max) => {
      if (text.length <= max) return text;
      const out = [];
      for (const w of text.split(/\s+/)) { if ((out.join(" ") + " " + w).trim().length > max) break; out.push(w); }
      while (out.length > 1 && /^(AT|THE|OF|AND|IN|ON|FOR|WITH|BY|TO|A|&|at|the|of|and|in|on|for|with|by|to|a)$/.test(out[out.length - 1])) out.pop();
      return out.join(" ") || text.slice(0, max);
    };
    const big = fit(e.title.replace(/\s*[(:—–-].*$/, "").toUpperCase(), 24);
    const sub = fit((e.venue || "Abuja").split(",")[0].replace(/\s*\([^)]*\)/g, "").trim(), 30);
    return { tone: h % 11, kicker: shortDate(e), big, sub };
  }
  /* Posters get one of four shapes (picked from the event id) so the grid has varied card heights. */
  function shapeOf(e) { let h = 0; for (const ch of e.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % 4; }
  const SHAPE_H = [0.75, 1, 0.8, 0.69];

  /* ---------- masonry layout ---------- */
  function colCount() {
    const w = (document.getElementById("feed") || {}).clientWidth || window.innerWidth;
    return w >= 900 ? 4 : w >= 680 ? 3 : w >= 300 ? 2 : 1;
  }
  const estimate = (e) => (e.flyer ? 280 : 230 * SHAPE_H[shapeOf(e)]) + 170 + Math.min(e.title.length, 70) * 0.6;

  function poster(e, big) {
    const c = e.cover || autoCover(e);
    return `<div class="poster tone-${c.tone} shape-${shapeOf(e)}${big ? " big" : ""}" aria-hidden="true">
      <span class="poster-kicker">${esc(c.kicker)}</span>
      <span class="poster-big">${esc(c.big)}</span>
      <span class="poster-sub">${esc(c.sub)}</span>
    </div>`;
  }
  function tags(e) {
    const st = status(e);
    const out = [];
    if (st === "today") out.push('<span class="tag today">Today</span>');
    if (st === "now") out.push('<span class="tag now">On now</span>');
    if (st === "upcoming" && daysUntil(e.start) === 1) out.push('<span class="tag today">Tomorrow</span>');
    if (e.family) out.push('<span class="tag family">Family friendly</span>');
    if (isFree(e)) out.push('<span class="tag free">Free</span>');
    return out.length ? `<div class="tags">${out.join("")}</div>` : "";
  }
  function card(e) {
    const isSaved = saved.has(e.id);
    return `<article class="card" data-id="${e.id}">
      <button class="save-btn" data-save="${e.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove from" : "Save to"} my finds">${ICON_BOOK}</button>
      <div class="card-media">${media(e)}${tags(e)}</div>
      <div class="panel">
        <p class="when">${esc(shortDate(e))}${e.time ? " · " + esc(e.time) : ""}</p>
        <h3 class="card-title"><a class="stretch" href="#find=${e.id}">${esc(e.title)}</a></h3>
        <p class="where">${esc(e.venue || "")}</p>
        <p class="desc">${esc(e.desc)}</p>
        <div class="card-foot">
          <span class="price">${esc(e.price || "")}</span>
          ${ticketBtn(e, "btn-sm card-cta")}
        </div>
      </div>
    </article>`;
  }

  function detail(e, inGallery) {
    const facts = [
      ["Date", dateLabel(e)],
      e.time && ["Time", e.time],
      e.venue && ["Venue", e.venue],
      e.price && ["Price", e.price],
      e.priceDetail && ["Ticket types", e.priceDetail],
      e.contact && ["Contact", e.contact],
      e.organiser && ["Organiser", e.organiser],
      e.ig && ["Instagram", `<a href="https://www.instagram.com/${esc(e.ig)}/" target="_blank" rel="noopener">@${esc(e.ig)}</a>`],
      e.x && ["X", `<a href="https://x.com/${esc(e.x)}" target="_blank" rel="noopener">@${esc(e.x)}</a>`]
    ].filter(Boolean);
    const isSaved = saved.has(e.id);
    return `${media(e, true)}
      ${e.flyer && e.flyerFrom ? `<p class="credit">Flyer: ${esc(e.flyerFrom)}</p>` : ""}
      <div class="panel">
        ${tags(e)}
        <h2 class="detail-title" ${inGallery ? "" : 'id="mTitle"'}>${esc(e.title)}</h2>
        <p class="detail-desc">${esc(e.desc)}</p>
        <dl class="facts">${facts.map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${k === "Instagram" || k === "X" ? v : esc(v)}</dd></div>`).join("")}</dl>
        ${e.note ? `<p class="note">Heads up: ${esc(e.note)}</p>` : ""}
        <div class="actions">
          ${ticketBtn(e)}
          <a class="btn btn-line" href="${esc(e.source)}" target="_blank" rel="noopener">${ICON_LINK} ${esc(domain(e.source))}</a>
          <button class="btn btn-line" data-ics="${e.id}">Add to calendar</button>
          <button class="btn btn-line" data-save="${e.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          <button class="btn btn-line" data-share="${e.id}">Share</button>
        </div>
        <p class="report-line"><a href="#feedback" data-feedback="report" data-listing="${e.id}">Report this listing</a></p>
      </div>`;
  }

  /* ---------- render ---------- */
  const feed = $("#feed");

  function render() {
    const groups = grouped();
    feed.className = "view-" + state.view;
    $$(".view-toggle button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.view === state.view)));
    renderJump(groups);
    updateBadge();

    if (!groups.length) {
      feed.innerHTML = EVENTS.length
        ? `<div class="empty"><strong>No finds match</strong>Try another search or clear the filters.</div>`
        : `<div class="empty"><strong>That's a wrap</strong>Every event in this collection has passed. See you next December.</div>`;
      $("#jumpLabel").textContent = "Jump to section";
      return;
    }
    if (state.view === "gallery") return renderGallery(groups);

    feed.innerHTML = groups.map((s) => {
      let body;
      if (state.view === "grid") {
        const cols = colCount();
        const colsArr = Array.from({ length: cols }, () => ({ h: 0, html: [] }));
        s.items.forEach((e) => {
          const c = colsArr.reduce((x, y) => (y.h < x.h ? y : x));
          c.html.push(card(e)); c.h += estimate(e);
        });
        body = `<div class="masonry">${colsArr.map((c) => `<div class="masonry-col">${c.html.join("")}</div>`).join("")}</div>`;
      } else {
        body = `<div class="list">${s.items.map(card).join("")}</div>`;
      }
      return `<section class="section" id="${s.id}" aria-labelledby="h-${s.id}">
        <div class="section-head">
          <h2 id="h-${s.id}">${esc(s.title)} <span class="count-pill">${s.items.length} find${s.items.length === 1 ? "" : "s"}</span></h2>
          <p>${esc(s.blurb)}</p>
        </div>${body}</section>`;
    }).join("");
    observeSections();
    fitPosterTags();
  }

  /* Tags sit on top of generated posters. When they'd cover the poster's text (narrow cards, or
     several tags wrapping onto two rows), push the text down just below them. */
  function fitPosterTags() {
    $$(".card-media").forEach((m) => {
      const p = m.querySelector(".poster"), t = m.querySelector(".tags");
      if (!p || !t) return;
      p.style.paddingTop = p.style.aspectRatio = p.style.minHeight = "";
      const k = [...p.children].find((c) => c.offsetHeight); /* first visible line (phones hide the kicker) */
      if (!k) return;
      const tagsBottom = t.getBoundingClientRect().bottom;
      if (tagsBottom - k.getBoundingClientRect().top > -4) {
        /* Start the poster's content below the tags, keeping at least its usual height; it grows if the text no longer fits. */
        const box = p.getBoundingClientRect();
        p.style.minHeight = box.height + "px";
        p.style.aspectRatio = "auto";
        p.style.paddingTop = (tagsBottom - box.top + 8) + "px";
      }
    });
  }

  function renderGallery(groups) {
    const items = groups.flatMap((s) => s.items);
    state.gi = Math.max(0, Math.min(state.gi, items.length - 1));
    const cur = items[state.gi];
    let n = -1;
    const side = groups.map((s) => `<h2 id="g-${s.id}">${esc(s.title)} <span class="count-pill">${s.items.length} finds</span></h2>` +
      s.items.map((e) => {
        n++;
        return `<button class="g-tile" data-gi="${n}" aria-current="${n === state.gi}">
          ${media(e)}
        </button>`;
      }).join("")).join("");
    feed.innerHTML = `<div class="gallery">
      <nav class="g-side" aria-label="Finds">${side}</nav>
      <div class="g-main">
        <div class="g-stage" aria-live="polite">${detail(cur, true)}</div>
        <div class="g-counter">
          <button data-gstep="-1" aria-label="Previous find"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m18 15-6-6-6 6"/></svg></button>
          <span>${state.gi + 1}</span><span class="of">${items.length}</span>
          <button data-gstep="1" aria-label="Next find"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg></button>
        </div>
      </div></div>`;
    const sec = SECTIONS.find((s) => s.id === cur.section);
    $("#jumpLabel").textContent = sec ? sec.title : "Jump to section";
    const tile = $(`.g-tile[data-gi="${state.gi}"]`);
    if (tile) tile.scrollIntoView({ block: "nearest" });
  }

  function gotoGallery(i) {
    const items = flat();
    state.gi = (i + items.length) % items.length;
    renderGallery(grouped());
  }

  /* ---------- jump to section ---------- */
  function renderJump(groups) {
    $("#jumpPop").innerHTML = groups.map((s) => `<a role="menuitem" href="#${s.id}" class="jump-item" data-jump="${s.id}">
      <span class="ji-text"><strong>${esc(s.title)}</strong><small>${esc(s.blurb)}</small></span><span class="ji-count">${s.items.length}</span></a>`).join("") ||
      '<p style="padding:10px 12px;margin:0;color:#85858c">No sections match.</p>';
  }
  let io;
  function observeSections() {
    if (io) io.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const label = $("#jumpLabel");
    const visible = new Map();
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible.set(en.target.id, en.isIntersecting ? en.boundingClientRect.top : null));
      const firstSec = $$(".section").find((s) => visible.get(s.id) != null);
      const anyBefore = $(".section") && $(".section").getBoundingClientRect().top < 200;
      if (firstSec && anyBefore) label.textContent = SECTIONS.find((s) => s.id === firstSec.id).title;
      else if (!anyBefore) label.textContent = "Jump to section";
    }, { rootMargin: "-80px 0px -55% 0px" });
    $$(".section").forEach((s) => io.observe(s));
  }

  /* ---------- filters ---------- */
  function renderChips() {
    $("#catChips").innerHTML = CATS.map((c) => `<button class="chip" data-cat="${c.id}" aria-pressed="${state.cats.has(c.id)}">${esc(c.label)}</button>`).join("");
  }
  function activeFilterCount() {
    return state.cats.size + [state.free, state.family, state.tickets, state.savedOnly, state.order !== "curated"].filter(Boolean).length;
  }
  function updateBadge() {
    const n = activeFilterCount();
    const b = $("#filterBadge");
    b.hidden = !n; b.textContent = n;
  }

  /* ---------- popovers ---------- */
  const pops = [["#menuBtn", "#menuPop"], ["#moreBtn", "#morePop"], ["#jumpBtn", "#jumpPop"], ["#filterBtn", "#filterPop"]];
  function closePops(except) {
    pops.forEach(([b, p]) => { if (p !== except) { $(p).hidden = true; $(b).setAttribute("aria-expanded", "false"); } });
  }
  pops.forEach(([b, p]) => {
    $(b).addEventListener("click", (ev) => {
      ev.stopPropagation();
      const open = $(p).hidden;
      closePops(p);
      $(p).hidden = !open;
      $(b).setAttribute("aria-expanded", String(open));
    });
    $(p).addEventListener("click", (ev) => ev.stopPropagation());
  });
  document.addEventListener("click", () => closePops());

  /* ---------- modal ---------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openFromHash() {
    const m = location.hash.match(/^#find=([\w-]+)/);
    if (!m || !byId[m[1]]) { if (!modal.hidden) hideModal(); return; }
    const e = byId[m[1]];
    const list = flat();
    const idx = list.findIndex((x) => x.id === e.id);
    $("#mBody").innerHTML = detail(e, false);
    $("#mPos").textContent = idx >= 0 ? `${idx + 1} / ${list.length}` : "";
    $("#mPrev").dataset.to = idx >= 0 ? list[(idx - 1 + list.length) % list.length].id : "";
    $("#mNext").dataset.to = idx >= 0 ? list[(idx + 1) % list.length].id : "";
    $("#mPrev").hidden = $("#mNext").hidden = idx < 0;
    if (modal.hidden) { lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden"; }
    $(".modal-card").scrollTop = 0;
    $(".modal-top .icon-btn").focus();
    document.title = e.title + " · Abuja December";
  }
  function hideModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.title = C.title;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function closeModal() {
    if (location.hash.startsWith("#find=")) history.pushState("", document.title, location.pathname + location.search);
    hideModal();
  }
  window.addEventListener("hashchange", openFromHash);
  modal.addEventListener("click", (ev) => { if (ev.target.closest("[data-close]")) closeModal(); });
  $("#mPrev").addEventListener("click", () => { location.hash = "find=" + $("#mPrev").dataset.to; });
  $("#mNext").addEventListener("click", () => { location.hash = "find=" + $("#mNext").dataset.to; });

  /* ---------- actions ---------- */
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2200);
  }
  async function share(title, url) {
    if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (_) { return; } }
    try { await navigator.clipboard.writeText(url); toast("Link copied"); }
    catch (_) { window.prompt("Copy this link", url); }
  }
  const pageUrl = () => location.href.split("#")[0];

  function icsDate(iso, addDays) {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + (addDays || 0));
    return d.toISOString().slice(0, 10).replace(/-/g, "");
  }
  const icsText = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  function fold(line) {
    const out = []; let l = line;
    while (l.length > 74) { out.push(l.slice(0, 74)); l = " " + l.slice(74); }
    out.push(l); return out.join("\r\n");
  }
  function downloadIcs(list, name) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Abuja December//Events//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Abuja December 2026"];
    list.forEach((e) => {
      lines.push("BEGIN:VEVENT", "UID:" + e.id + "@abuja-december", "DTSTAMP:" + stamp,
        "DTSTART;VALUE=DATE:" + icsDate(e.start), "DTEND;VALUE=DATE:" + icsDate(e.end || e.start, 1),
        fold("SUMMARY:" + icsText(e.title)),
        fold("LOCATION:" + icsText((e.venue || "") + ", Abuja")),
        fold("DESCRIPTION:" + icsText((e.time ? "Time: " + e.time + "\n" : "") + e.desc + "\n" + linkOf(e))),
        "URL:" + linkOf(e), "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function toggleSave(id) {
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    store.set("saved", Array.from(saved));
    toast(saved.has(id) ? "Saved to your finds" : "Removed from your finds");
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
    if (!modal.hidden) openFromHash();
  }

  document.addEventListener("click", (ev) => {
    const s = ev.target.closest("[data-save]");
    if (s) { ev.preventDefault(); ev.stopPropagation(); return toggleSave(s.dataset.save); }
    const ic = ev.target.closest("[data-ics]");
    if (ic) { const e = byId[ic.dataset.ics]; return downloadIcs([e], e.id + ".ics"); }
    const sh = ev.target.closest("[data-share]");
    if (sh) { const e = byId[sh.dataset.share]; return share(e.title, pageUrl() + "#find=" + e.id); }
    const gt = ev.target.closest("[data-gi]");
    if (gt) return gotoGallery(Number(gt.dataset.gi));
    const gs = ev.target.closest("[data-gstep]");
    if (gs) return gotoGallery(state.gi + Number(gs.dataset.gstep));
    const card = ev.target.closest(".card");
    if (card && !ev.target.closest("a")) { location.hash = "find=" + card.dataset.id; return; }
    const j = ev.target.closest("[data-jump]");
    if (j) {
      ev.preventDefault(); closePops();
      if (state.view === "gallery") {
        const i = flat().findIndex((e) => e.section === j.dataset.jump);
        if (i >= 0) gotoGallery(i);
        const h = $("#g-" + j.dataset.jump); if (h) h.scrollIntoView({ block: "start" });
        $(".gallery").scrollIntoView({ block: "start" });
      } else {
        $("#" + j.dataset.jump).scrollIntoView({ block: "start" });
      }
      return;
    }
    const act = ev.target.closest("[data-action]");
    if (act) {
      const a = act.dataset.action;
      if (a !== "sources") ev.preventDefault();
      closePops();
      if (a === "top") window.scrollTo(0, 0);
      if (a === "copy") share(C.title, pageUrl());
      if (a === "calendar") {
        downloadIcs(EVENTS, "abuja-december-2026.ics");
      }
      if (a === "sources") $(".sources").open = true;
    }
  });

  $$(".view-toggle button").forEach((b) => b.addEventListener("click", () => {
    state.view = b.dataset.view; store.set("view", state.view); render();
  }));

  let qt;
  $("#search").addEventListener("input", (ev) => {
    clearTimeout(qt);
    qt = setTimeout(() => { state.q = ev.target.value.trim().toLowerCase(); state.gi = 0; render(); }, 120);
  });

  $("#catChips").addEventListener("click", (ev) => {
    const c = ev.target.closest("[data-cat]"); if (!c) return;
    state.cats.has(c.dataset.cat) ? state.cats.delete(c.dataset.cat) : state.cats.add(c.dataset.cat);
    renderChips(); state.gi = 0; render();
  });
  [["#fFamily", "family"], ["#fFree", "free"], ["#fTickets", "tickets"], ["#fSaved", "savedOnly"]].forEach(([sel, k]) => {
    $(sel).addEventListener("change", (ev) => { state[k] = ev.target.checked; state.gi = 0; render(); });
  });
  $$('input[name="order"]').forEach((r) => r.addEventListener("change", () => { state.order = r.value; render(); }));
  $("#clearFilters").addEventListener("click", () => {
    state.cats.clear(); state.free = state.family = state.tickets = state.savedOnly = false; state.order = "curated";
    $("#fFamily").checked = $("#fFree").checked = $("#fTickets").checked = $("#fSaved").checked = false;
    $('input[name="order"][value="curated"]').checked = true;
    renderChips(); render();
  });
  $("#doneFilters").addEventListener("click", () => closePops());

  document.addEventListener("keydown", (ev) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (ev.key === "Escape") {
      if (!modal.hidden) return closeModal();
      closePops();
      if (document.activeElement === $("#search") && $("#search").value) { $("#search").value = ""; state.q = ""; render(); }
      return;
    }
    if (ev.key === "/" && !typing) { ev.preventDefault(); $("#search").focus(); return; }
    if (!modal.hidden && !typing) {
      if (ev.key === "ArrowLeft") $("#mPrev").click();
      if (ev.key === "ArrowRight") $("#mNext").click();
      return;
    }
    if (state.view === "gallery" && !typing && modal.hidden) {
      if (ev.key === "ArrowDown" || ev.key === "ArrowRight") { ev.preventDefault(); gotoGallery(state.gi + 1); }
      if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") { ev.preventDefault(); gotoGallery(state.gi - 1); }
    }
  });

  /* ---------- header & chrome ---------- */
  function setupChrome() {
    document.title = C.title;
    $("#title").textContent = C.title;
    $("#count").textContent = EVENTS.length + " finds";

    const short = C.blurb.slice(0, 150).replace(/\s+\S*$/, "") + "…";
    let open = false;
    const paint = () => { $("#blurbText").textContent = open ? C.blurb : short; $("#blurbMore").textContent = open ? "Less" : "More"; };
    $("#blurbMore").addEventListener("click", () => { open = !open; paint(); });
    paint();

    $$(".disclaimer-text").forEach((el) => { el.innerHTML = disclaimerHtml(); });

    /* The three soonest upcoming finds that have a flyer (posters as a fallback). */
    const soon = EVENTS.slice().sort((x, y) => x.start.localeCompare(y.start));
    const featured = soon.filter((e) => e.flyer).concat(soon.filter((e) => !e.flyer && e.cover)).slice(0, 3);
    $("#fan").innerHTML = featured.map((e) => `<a class="fan-card" href="#find=${e.id}" aria-label="${esc(e.title)}">${media(e)}</a>`).join("");
    $("#fan").hidden = !featured.length;

    $("#backBtn").addEventListener("click", () => {
      if (document.referrer && new URL(document.referrer).origin === location.origin) history.back();
      else window.scrollTo(0, 0);
    });

    const sc = $("#saveCollection");
    const paintSave = () => {
      const on = store.get("collectionSaved", false);
      sc.classList.toggle("is-saved", on);
      sc.querySelector("span").textContent = on ? "Saved" : "Save collection";
    };
    sc.addEventListener("click", () => { const on = !store.get("collectionSaved", false); store.set("collectionSaved", on); paintSave(); toast(on ? "Collection saved on this device" : "Collection removed"); });
    paintSave();

    const rb = $("#reactBtn");
    const paintReact = () => { const on = store.get("reacted", false); rb.setAttribute("aria-pressed", String(on)); $("#reactCount").textContent = 1 + (on ? 1 : 0); };
    rb.addEventListener("click", () => { store.set("reacted", !store.get("reacted", false)); paintReact(); });
    paintReact();

    $("#shareTop").addEventListener("click", () => share(C.title, pageUrl()));
    $("#shareDock").addEventListener("click", () => share(C.title, pageUrl()));

    const upd = fmt(C.updated, { day: "numeric", month: "long", year: "numeric" });
    $("#footText").textContent = `${EVENTS.length} Abuja events for December 2026 and New Year, curated from organisers' ticket pages, Instagram and X posts and public listings. Last checked ${upd}. Finished events drop off automatically. Where sources disagree, the card says so.`;
    const srcs = Array.from(new Set(window.EVENTS.map((e) => e.source)));
    $("#sourceList").innerHTML = srcs.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(domain(u))}${new URL(u).pathname.length > 1 ? esc(new URL(u).pathname.replace(/\/$/, "")) : ""}</a></li>`).join("");
  }

  /* When the date changes in Abuja (page left open past midnight), reload so finished events drop off. */
  setInterval(() => {
    const now = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());
    if (now !== TODAY) location.reload();
  }, 5 * 60 * 1000);

  /* ---------- disclaimer ---------- */
  function disclaimerHtml() {
    return `<p>This site is an independent events listing. Its owner is not the organiser of any event listed here and has no affiliation with any event organiser, promoter, venue or ticket seller.</p>
      <p>The site and its owner accept no legal liability for fraudulent, cancelled or misrepresented events, for criminal activity connected to any event, or for any loss, injury or damage arising from attending an event or buying a ticket. Listings are for information only and can change without notice.</p>
      <p>Check details with the organiser, buy only from official channels, and report a suspicious listing <a href="#feedback" data-feedback="report">here</a>.</p>`;
  }

  /* ---------- suggest an event ---------- */
  const sModal = $("#suggestModal");
  const sForm = $("#suggestForm");
  let sLastFocus = null;
  function openSuggest() {
    closePops();
    sLastFocus = document.activeElement;
    sForm.hidden = false; $("#suggestDone").hidden = true; $("#suggestError").hidden = true;
    sModal.hidden = false; document.body.style.overflow = "hidden";
    sForm.querySelector('[name="start_date"]').min = TODAY;
    sForm.querySelector('[name="end_date"]').min = TODAY;
    setTimeout(() => sForm.querySelector('[name="name"]').focus(), 30);
  }
  function closeSuggest() {
    sModal.hidden = true; document.body.style.overflow = "";
    if (location.hash === "#suggest") history.replaceState(null, "", location.pathname + location.search);
    if (sLastFocus && sLastFocus.focus) sLastFocus.focus();
  }
  document.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-suggest]")) { ev.preventDefault(); openSuggest(); }
    else if (ev.target.closest("[data-close-suggest]")) { ev.preventDefault(); closeSuggest(); }
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !sModal.hidden) closeSuggest(); });
  if (location.hash === "#suggest") openSuggest();

  const flyerInput = $("#flyerInput");
  flyerInput.addEventListener("change", () => {
    const f = flyerInput.files[0], img = $("#flyerPreview");
    if (!f) { img.hidden = true; $("#uploadZone").classList.remove("has-file"); return; }
    img.src = URL.createObjectURL(f); img.hidden = false; $("#uploadZone").classList.add("has-file");
  });
  $$("[data-count-for]", sForm).forEach((c) => {
    const input = sForm.querySelector(`[name="${c.dataset.countFor}"]`);
    const upd = () => (c.textContent = `${input.value.length} / ${input.maxLength}`);
    input.addEventListener("input", upd);
  });

  function suggestionError(fd) {
    for (const el of sForm.querySelectorAll("[required]")) {
      if (el.type === "checkbox" ? !el.checked : !String(el.value).trim()) {
        el.focus();
        return el.name === "agree" ? "Please tick the confirmation box to submit." : "Please fill in every field marked *.";
      }
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fd.get("email"))) return "Please enter a valid email address.";
    if (fd.get("start_date") < TODAY) return "The start date can't be in the past.";
    if (fd.get("end_date") && fd.get("end_date") < fd.get("start_date")) return "The end date is before the start date.";
    const link = fd.get("ticket_link");
    if (link && !/^https?:\/\//i.test(link)) return "The ticket link should start with https://";
    const f = flyerInput.files[0];
    if (f && !/^image\/(jpeg|png|webp)$/.test(f.type)) return "The flyer must be a JPG, PNG or WebP image.";
    if (f && f.size > 5 * 1024 * 1024) return "The flyer is larger than 5 MB.";
    return "";
  }
  function summary(fd, withContact) {
    const v = (k) => String(fd.get(k) || "").trim();
    const lines = [
      ["Event", v("name")], ["Dates", v("start_date") + (v("end_date") ? " to " + v("end_date") : "")],
      ["Time", [v("start_time"), v("end_time")].filter(Boolean).join(" – ")], ["Venue", v("venue")],
      ["Category", v("category")], ["Price", v("price")], ["Tickets", v("ticket_link")],
      ["Family friendly", v("family_friendly") ? "Yes" : "No"], ["18+ only", v("adults_only") ? "Yes" : "No"],
      ["Organiser", v("organiser")], ["Handle", v("handle")]
    ];
    if (withContact) lines.push(["Email", v("email")], ["Phone", v("phone")]);
    return lines.filter(([, x]) => x).map(([k, x]) => `**${k}:** ${x}`).join("\n") + "\n\n**Description**\n" + v("description") +
      "\n\n_Submitter confirmed they are the organiser or have permission, the details are accurate, and they accept the disclaimer._";
  }
  function done(html) { sForm.hidden = true; const d = $("#suggestDone"); d.innerHTML = html; d.hidden = false; d.scrollIntoView({ block: "nearest" }); }

  sForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(sForm);
    const err = $("#suggestError");
    const msg = suggestionError(fd);
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    if (fd.get("company_website")) return done("<h3>Thanks!</h3>"); // spam trap
    fd.delete("company_website");
    const btn = $("#suggestSubmit");
    const thanks = `<h3>Thanks, your event has been sent for review</h3><p>We check every submission against the organiser's own pages before listing it. If it's approved it will appear here, usually within a day.</p><button class="btn btn-dark" data-close-suggest>Close</button>`;

    if (C.submitEndpoint) {
      btn.disabled = true; btn.textContent = "Sending…";
      fd.append("_subject", "New Abuja event: " + String(fd.get("name")).trim());
      const post = (body) => fetch(C.submitEndpoint, { method: "POST", body, headers: { Accept: "application/json" } });
      try {
        let r = await post(fd);
        let flyerDropped = false;
        const flyer = fd.get("flyer");
        /* Some form plans don't accept file uploads. If the first try fails and there's a flyer,
           send the details again without it so the submission isn't lost. */
        if (!r.ok && flyer && flyer.size) {
          const lite = new FormData();
          for (const [k, v] of fd.entries()) if (k !== "flyer") lite.append(k, v);
          lite.append("flyer_note", "The flyer could not be uploaded. Ask the organiser to email it.");
          r = await post(lite);
          flyerDropped = r.ok;
        }
        if (!r.ok) throw new Error(r.status);
        sForm.reset(); $("#flyerPreview").hidden = true;
        done(flyerDropped
          ? thanks.replace("</p>", " Your details were sent, but the flyer couldn't be attached, so we'll email you to ask for it.</p>")
          : thanks);
      } catch (_) {
        err.textContent = "Sorry, that didn't go through. Please try again in a minute.";
        err.hidden = false;
      } finally { btn.disabled = false; btn.textContent = "Submit event"; }
      return;
    }
    const title = "New event: " + String(fd.get("name")).trim();
    if (C.submitEmail) {
      location.href = `mailto:${C.submitEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(summary(fd, true).replace(/\*\*/g, ""))}`;
      return done(`<h3>Almost there</h3><p>Your email app has opened with the details filled in. <strong>Attach your flyer to the email</strong>, then send it.</p><button class="btn btn-dark" data-close-suggest>Close</button>`);
    }
    err.textContent = "Submissions aren't open right now. Please try again later.";
    err.hidden = false;
  });

  /* ---------- feedback / report a listing ---------- */
  const fModal = $("#feedbackModal");
  const fForm = $("#feedbackForm");
  let fLastFocus = null;
  function setFeedbackType(type) {
    const isReport = type === "Report a listing";
    fForm.querySelectorAll('input[name="type"]').forEach((r) => { r.checked = r.value === type; });
    $$(".fb-report-only", fForm).forEach((el) => { el.hidden = !isReport; });
    $("#fbListing").required = $("#fbReason").required = isReport;
    $("#fbTitle").textContent = isReport ? "Report a listing" : "Feedback";
    $("#fbMessageLabel").textContent = isReport ? "Details *" : "Your message *";
  }
  function openFeedback(kind, listingId) {
    closePops();
    if (!modal.hidden) closeModal();
    fLastFocus = document.activeElement;
    $("#fbListing").innerHTML = '<option value="">Choose an event</option>' +
      EVENTS.map((e) => `<option value="${esc(e.title)}"${e.id === listingId ? " selected" : ""}>${esc(e.title)}</option>`).join("") +
      '<option value="Not listed / general">Not listed / general</option>';
    fForm.reset();
    $$("[data-count-for]", fForm).forEach((c) => { c.textContent = "0 / 1500"; });
    if (listingId && byId[listingId]) $("#fbListing").value = byId[listingId].title;
    setFeedbackType(kind === "report" ? "Report a listing" : "Comment or feedback");
    fForm.hidden = false; $("#feedbackDone").hidden = true; $("#feedbackError").hidden = true;
    fModal.hidden = false; document.body.style.overflow = "hidden";
    setTimeout(() => (kind === "report" && !listingId ? $("#fbListing") : fForm.querySelector("textarea")).focus(), 30);
  }
  function closeFeedback() {
    fModal.hidden = true; document.body.style.overflow = "";
    if (location.hash === "#feedback") history.replaceState(null, "", location.pathname + location.search);
    if (fLastFocus && fLastFocus.focus) fLastFocus.focus();
  }
  document.addEventListener("click", (ev) => {
    const o = ev.target.closest("[data-feedback]");
    if (o) { ev.preventDefault(); ev.stopPropagation(); openFeedback(o.dataset.feedback, o.dataset.listing); return; }
    const c = ev.target.closest("[data-close-feedback]");
    if (c) {
      if (c.getAttribute("href") === "#disclaimer") { closeFeedback(); const d = $("#disclaimer"); if (d) { d.scrollIntoView(); if (d.tagName === "DETAILS") d.open = true; } ev.preventDefault(); return; }
      ev.preventDefault(); closeFeedback();
    }
  }, true);
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !fModal.hidden) closeFeedback(); });
  fForm.addEventListener("change", (ev) => { if (ev.target.name === "type") setFeedbackType(ev.target.value); });
  fForm.addEventListener("input", (ev) => {
    const c = fForm.querySelector(`[data-count-for="${ev.target.name}"]`);
    if (c) c.textContent = `${ev.target.value.length} / ${ev.target.maxLength}`;
  });
  if (location.hash === "#feedback") openFeedback("comment");

  fForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(fForm);
    const err = $("#feedbackError");
    const isReport = fd.get("type") === "Report a listing";
    const v = (k) => String(fd.get(k) || "").trim();
    let msg = "";
    if (isReport && !v("listing")) msg = "Choose the listing you're reporting.";
    else if (isReport && !v("reason")) msg = "Choose what's wrong with the listing.";
    else if (v("message").length < 5) msg = "Add a few words so we know what to look at.";
    else if (v("email") && !fForm.querySelector('[name="email"]').checkValidity()) msg = "That email address doesn't look right.";
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    const closeBtn = `<button class="btn btn-dark" data-close-feedback>Close</button>`;
    const thanks = isReport
      ? `<h3>Thanks for the report</h3><p>We'll check it against the organiser's own pages and fix or remove the listing if needed.</p>${closeBtn}`
      : `<h3>Thanks for your message</h3><p>It's been sent to the site owner.</p>${closeBtn}`;
    if (v("company_website")) { fForm.hidden = true; $("#feedbackDone").innerHTML = thanks; $("#feedbackDone").hidden = false; return; }
    fd.delete("company_website");
    if (!isReport) { fd.delete("listing"); fd.delete("reason"); }
    fd.append("form_type", isReport ? "Report a listing" : "Feedback");
    fd.append("_subject", isReport ? "Listing report: " + v("listing") : "Site feedback");
    fd.append("page", location.href.split("#")[0]);
    const btn = $("#feedbackSubmit");
    if (!C.submitEndpoint) {
      if (C.submitEmail) {
        const body = [...fd.entries()].filter(([k]) => !k.startsWith("_")).map(([k, x]) => `${k}: ${x}`).join("\n");
        location.href = `mailto:${C.submitEmail}?subject=${encodeURIComponent(fd.get("_subject"))}&body=${encodeURIComponent(body)}`;
        fForm.hidden = true; $("#feedbackDone").innerHTML = thanks; $("#feedbackDone").hidden = false;
      } else { err.textContent = "Messages can't be sent right now. Please try again later."; err.hidden = false; }
      return;
    }
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const r = await fetch(C.submitEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(r.status);
      fForm.hidden = true; $("#feedbackDone").innerHTML = thanks; $("#feedbackDone").hidden = false;
    } catch (_) {
      err.textContent = "Sorry, that didn't go through. Please try again in a minute."; err.hidden = false;
    } finally { btn.disabled = false; btn.textContent = "Send"; }
  });

  let rw, lastCols = colCount();
  window.addEventListener("resize", () => {
    clearTimeout(rw);
    rw = setTimeout(() => { const c = colCount(); if (c !== lastCols && state.view === "grid") { lastCols = c; render(); } else fitPosterTags(); }, 150);
  });

  /* ---------- boot ---------- */
  setupChrome();
  renderChips();
  render();
  openFromHash();
})();

(function () {
  "use strict";

  const C = window.COLLECTION;
  const SECTIONS = window.SECTIONS;
  const CATS = window.CATEGORIES;
  /* Today's date in Abuja. Events whose last day is before it are dropped from the page. */
  const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());
  const EVENTS = window.EVENTS.filter((e) => (e.end || e.start) >= TODAY);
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

  function poster(e, big) {
    if (!e.cover) return "";
    const c = e.cover;
    return `<div class="poster tone-${c.tone}${big ? " big" : ""}" aria-hidden="true">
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
      ${e.flyer || e.cover ? `<div class="card-media">${media(e)}</div>` : ""}
      <div class="panel">
        ${tags(e)}
        <p class="when">${esc(dateLabel(e))}${e.time ? " · " + esc(e.time) : ""}</p>
        <p class="desc">${esc(e.desc)}</p>
        <p class="where">${esc(e.venue || "")}</p>
        <hr />
        <h3 class="card-title"><a class="stretch" href="#find=${e.id}">${esc(e.title)}</a></h3>
        <div class="card-foot">
          <span class="price">${esc(e.price || "")}</span>
          ${ticketBtn(e, "btn-sm card-cta")}
        </div>
        <div class="domain">${ICON_LINK}<span>${esc(domain(linkOf(e)))}</span></div>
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
      </div>`;
  }

  /* ---------- render ---------- */
  const feed = $("#feed");
  function colCount() {
    const w = feed.clientWidth || window.innerWidth;
    return w >= 900 ? 4 : w >= 680 ? 3 : w >= 440 ? 2 : 1;
  }
  const estimate = (e) => (e.flyer ? 290 : e.cover ? 210 : 0) + 190 + Math.min(e.desc.length, 360) * 0.42;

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

    const cols = colCount();
    feed.innerHTML = groups.map((s) => {
      let body;
      if (state.view === "grid") {
        const colsArr = Array.from({ length: cols }, () => ({ h: 0, html: [] }));
        s.items.forEach((e) => {
          const c = colsArr.reduce((a, b) => (b.h < a.h ? b : a));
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
          ${e.flyer || e.cover ? media(e) : `<div class="g-tile-text">${esc(e.title)}<small>${esc(dateLabel(e))}</small></div>`}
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
    $("#avatar").textContent = C.curatorInitials;
    $("#curatorName").textContent = C.curator;
    $("#curator").addEventListener("click", () => $("#sources").scrollIntoView());

    const short = C.blurb.slice(0, 150).replace(/\s+\S*$/, "") + "…";
    let open = false;
    const paint = () => { $("#blurbText").textContent = open ? C.blurb : short; $("#blurbMore").textContent = open ? "Less" : "More"; };
    $("#blurbMore").addEventListener("click", () => { open = !open; paint(); });
    paint();

    ["#menuSubmit", "#submitTop", "#submitFoot", "#addBtn", "#commentBtn"].forEach((s) => ($(s).href = C.submitUrl));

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
    $("#footText").textContent = `${EVENTS.length} Abuja events for December 2026 and New Year, curated by ${C.curator} from organisers' ticket pages, Instagram and X posts and public listings. Last checked ${upd}. Finished events drop off automatically. Where sources disagree, the card says so.`;
    const srcs = Array.from(new Set(window.EVENTS.map((e) => e.source)));
    $("#sourceList").innerHTML = srcs.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(domain(u))}${new URL(u).pathname.length > 1 ? esc(new URL(u).pathname.replace(/\/$/, "")) : ""}</a></li>`).join("");
  }

  /* When the date changes in Abuja (page left open past midnight), reload so finished events drop off. */
  setInterval(() => {
    const now = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());
    if (now !== TODAY) location.reload();
  }, 5 * 60 * 1000);

  /* ---------- boot ---------- */
  setupChrome();
  renderChips();
  render();
  openFromHash();
  let rw, lastCols = colCount();
  window.addEventListener("resize", () => {
    clearTimeout(rw);
    rw = setTimeout(() => { const c = colCount(); if (c !== lastCols && state.view === "grid") { lastCols = c; render(); } }, 150);
  });
})();

"use strict";

const EMBLEMS = {
  star: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M32 2l4.6 18.4L56 14l-11.2 15L62 32l-17.2 3L56 50 36.6 43.6 32 62l-4.6-18.4L8 50l11.2-15L2 32l17.2-3L8 14l19.4 6.4z"/></svg>',
  tree: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M32 58V30M32 46c-8 1-14 6-16 10M32 40c8 1 16 5 20 10M32 34c-10-4-14-12-12-20 6 1 11 6 12 12M32 30c10-6 18-6 22-2-2 8-10 14-16 14M22 58h20"/></svg>',
  eye: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" d="M6 32c8-12 16-18 26-18s18 6 26 18c-8 12-16 18-26 18S14 44 6 32z"/><circle cx="32" cy="32" r="6" fill="currentColor"/></svg>',
  anvil: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M10 26h44l-6 10H18L10 26zm8 12h28v4H18zm6 6h16v6H24z"/></svg>',
  horse: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M14 40c2-14 10-22 20-22 2-6 8-10 14-8-2 6 0 10 4 12-6 2-8 8-8 14H30l-4 10h-8l2-8c-6 0-8-4-6 2z"/></svg>',
  leaf: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M14 40c2-16 16-28 36-30-2 20-12 36-30 38-6 4-10 2-12 0 4-2 6-4 6-8z"/></svg>',
  ring: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  ship: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M8 40h40l-6 10H16zM32 40V14M32 16l16 12H32"/></svg>',
  sun: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M32 8v8M32 48v8M8 32h8M48 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6"/></svg>',
  crown: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M8 44l6-20 10 12 8-18 8 18 10-12 6 20z"/></svg>',
  sword: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M32 6v36M24 46h16M28 52h8M20 18h24"/></svg>',
  horn: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M16 40c8-2 20-8 32-20-6 14-8 22-6 28-8 2-18 0-26-8z"/></svg>'
};

const THEMES = {
  obsidian: { bg0: "#2a2118", bg1: "#0c0a08", ink: "#f6efe2", gold: "#e7c56a", muted: "#cbbda6", card: "#1b150f", line: "#e7c56a" },
  parchment: { bg0: "#f4e6c8", bg1: "#e2cfA4", ink: "#2a2116", gold: "#6b4a1d", muted: "#5c4630", card: "#f8efd8", line: "#6b4a1d" },
  silver: { bg0: "#1c2838", bg1: "#0c121b", ink: "#e7f0f8", gold: "#d5e4f2", muted: "#a9bfd4", card: "#152033", line: "#d5e4f2" }
};

const HASH_OF = { timeline: "aikajana", trees: "sukupuut", map: "kartta", rings: "sormukset", works: "teokset", posters: "julisteet" };
const VIEW_OF = { aikajana: "timeline", kronologia: "timeline", timeline: "timeline", causal: "timeline", sukupuut: "trees", trees: "trees", genealogy: "trees", kartta: "map", map: "map", sormukset: "rings", rings: "rings", teokset: "works", works: "works", julisteet: "posters", posters: "posters" };

const state = {
  lang: "fi",
  view: "timeline",
  mode: "graph",
  age: "all",
  work: "",
  hoverId: null,
  openId: null,
  openChar: null,
  bloodline: "kings",
  treeSub: "trees",
  kind: "all",
  place: "rivendell",
  routes: { hobbit: false, fellowship: true, mordor: true, hunters: false, west: false },
  mapScale: 1,
  tourTimer: null,
  tourStep: 0,
  worksSub: "guide",
  order: "chrono",
  done: [],
  quiz: { i: 0, score: 0, answered: false, finished: false },
  quizBest: 0,
  theme: "obsidian",
  audio: null,
  posterId: null,
  posterUrl: "",
  posterCache: {}
};

function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function L(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[state.lang] || v.fi || "";
}
function t(key) {
  return (UI[state.lang] && UI[state.lang][key]) || UI.fi[key] || key;
}
function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
}
function reduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function workById(id) { return WORKS.find((w) => w.id === id); }
function locById(id) { return LOCATIONS.find((l) => l.id === id); }
function ageById(id) { return AGES.find((a) => a.id === id); }

function crest(kind, emblem, large) {
  return `<span class="crest${large ? " lg" : ""}" data-kind="${esc(kind || "man")}">${EMBLEMS[emblem] || EMBLEMS.star}</span>`;
}

function filteredEvents() {
  const q = norm(document.getElementById("q-events")?.value || "");
  return EVENTS.filter((ev) => {
    if (state.age !== "all" && ev.age !== state.age) return false;
    if (state.work && !ev.works.includes(state.work)) return false;
    if (!q) return true;
    const blob = norm([ev.title.fi, ev.title.en, ev.summary.fi, ev.summary.en, ev.year, ...ev.characters.map((id) => CHARACTERS[id]?.name || "")].join(" "));
    return blob.includes(q);
  });
}

function closure(id, key) {
  const seen = new Set();
  const stack = [...(EVENT_BY_ID[id]?.[key] || [])];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    const ev = EVENT_BY_ID[n];
    if (ev) stack.push(...ev[key]);
  }
  return seen;
}

function activeId() { return state.hoverId || state.openId; }

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.title = t("docTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.getElementById("lang-fi").setAttribute("aria-pressed", state.lang === "fi" ? "true" : "false");
  document.getElementById("lang-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
}

function syncTabs() {
  ["timeline", "trees", "map", "rings", "works", "posters"].forEach((id) => {
    const on = state.view === id;
    document.getElementById("view-" + id).hidden = !on;
    const tab = document.getElementById("tab-" + id);
    tab.setAttribute("aria-selected", on ? "true" : "false");
    tab.tabIndex = on ? 0 : -1;
  });
}

function writeHash() {
  let h = HASH_OF[state.view] || "aikajana";
  if (state.view === "timeline" && state.openId) h += "/" + state.openId;
  if (state.view === "trees" && state.openChar) h += "/hahmo/" + state.openChar;
  if (state.view === "map" && state.place) h += "/" + state.place;
  const next = "#" + h;
  if (location.hash !== next) history.replaceState(null, "", next);
}

function readHash() {
  const raw = (location.hash || "").replace(/^#/, "");
  if (!raw) return;
  const parts = raw.split("/");
  state.view = VIEW_OF[parts[0]] || "timeline";
  if (state.view === "timeline" && EVENT_BY_ID[parts[1]]) state.openId = parts[1];
  if (state.view === "trees" && parts[1] === "hahmo" && CHARACTERS[parts[2]]) {
    state.openChar = parts[2];
    state.treeSub = "chars";
  }
  if (state.view === "map" && locById(parts[1])) state.place = parts[1];
}

function setView(id) {
  state.view = id;
  if (id !== "timeline") state.hoverId = null;
  render();
  writeHash();
  if (id === "map") requestAnimationFrame(fitMap);
  if (id === "timeline" && state.mode === "graph") requestAnimationFrame(() => paintChain());
}

function show(el) {
  el.hidden = false;
  document.body.style.overflow = "hidden";
  const btn = el.querySelector("[data-action='close']");
  if (btn) btn.focus();
}
function hideDialogs() {
  ["drawer", "char-modal", "search-modal", "poster-modal"].forEach((id) => { document.getElementById(id).hidden = true; });
  document.body.style.overflow = "";
}

function typeLabel(type) {
  if (type === "book") return t("book");
  if (type === "series") return t("series");
  return t("film");
}

/* ---------- zoom / pan ---------- */
function attachZoom(viewport) {
  const sizer = viewport.querySelector(".z-sizer");
  const stage = viewport.querySelector(".z-stage");
  const api = { scale: 1, w: 10, h: 10 };
  api.layout = (w, h) => {
    api.w = w;
    api.h = h;
    stage.style.width = w + "px";
    stage.style.height = h + "px";
    api.apply(api.scale);
  };
  api.apply = (next, focal) => {
    const prev = api.scale || 1;
    api.scale = Math.min(1.85, Math.max(0.32, next));
    stage.style.transformOrigin = "0 0";
    stage.style.transform = `scale(${api.scale})`;
    sizer.style.width = api.w * api.scale + "px";
    sizer.style.height = api.h * api.scale + "px";
    if (focal) {
      const ratio = api.scale / prev;
      viewport.scrollLeft = (viewport.scrollLeft + focal.x) * ratio - focal.x;
      viewport.scrollTop = (viewport.scrollTop + focal.y) * ratio - focal.y;
    }
  };
  api.zoomBy = (factor) => {
    const r = viewport.getBoundingClientRect();
    api.apply(api.scale * factor, { x: r.width / 2, y: r.height / 2 });
  };
  bindPan(viewport, {
    onPinch: (factor, focal) => api.apply(api.scale * factor, focal)
  });
  return api;
}

function bindPan(viewport, hooks) {
  const pts = new Map();
  let lastDist = 0;
  const distance = () => {
    const a = [...pts.values()];
    if (a.length < 2) return 0;
    return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
  };
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    if (e.target.closest("button, a, input, select, textarea, .pin")) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY, sl: viewport.scrollLeft, st: viewport.scrollTop });
    lastDist = distance();
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    if (pts.size === 1) {
      const p = pts.get(e.pointerId);
      viewport.scrollLeft = p.sl - (e.clientX - p.x);
      viewport.scrollTop = p.st - (e.clientY - p.y);
      return;
    }
    const p = pts.get(e.pointerId);
    p.x = e.clientX;
    p.y = e.clientY;
    const d = distance();
    if (lastDist && d && hooks.onPinch) {
      const rect = viewport.getBoundingClientRect();
      const vals = [...pts.values()];
      hooks.onPinch(d / lastDist, {
        x: (vals[0].x + vals[1].x) / 2 - rect.left,
        y: (vals[0].y + vals[1].y) / 2 - rect.top
      });
      lastDist = d;
    }
  });
  const end = (e) => { pts.delete(e.pointerId); lastDist = distance(); };
  viewport.addEventListener("pointerup", end);
  viewport.addEventListener("pointercancel", end);
  viewport.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    if (hooks.onPinch) hooks.onPinch(e.deltaY < 0 ? 1.08 : 0.92, { x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, { passive: false });
}

/* ---------- events ---------- */
function renderEvents() {
  const counts = `<div class="stat"><b>${EVENTS.length}</b><span>${esc(t("statEvents"))}</span></div><div class="stat"><b>${CHARACTER_LIST.length}</b><span>${esc(t("statPeople"))}</span></div><div class="stat"><b>${LOCATIONS.length}</b><span>${esc(t("statPlaces"))}</span></div>`;
  document.getElementById("stat-row").innerHTML = counts;
  const pills = document.getElementById("age-pills");
  pills.innerHTML = [`<button type="button" data-action="age" data-id="all" aria-pressed="${state.age === "all"}">${esc(t("allAges"))}</button>`]
    .concat(AGES.map((a) => `<button type="button" data-action="age" data-id="${a.id}" aria-pressed="${state.age === a.id}">${esc(L(a))}</button>`))
    .join("");
  const sel = document.getElementById("work-filter");
  const current = state.work;
  sel.innerHTML = `<option value="">${esc(t("allWorks"))}</option>` + WORKS.map((w) => `<option value="${w.id}">${esc(L(w.title))}</option>`).join("");
  sel.value = current;
  document.querySelectorAll("[data-action='mode']").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.id === state.mode ? "true" : "false"));
  document.getElementById("graph-zoom-controls").hidden = state.mode !== "graph";
  const mount = document.getElementById("timeline-mount");
  const list = filteredEvents();
  if (!list.length) {
    mount.innerHTML = `<div class="panel"><p>${esc(t("emptyFilter"))}</p></div>`;
    return;
  }
  if (state.mode === "list") mount.innerHTML = renderList(list);
  else if (state.mode === "timeline") mount.innerHTML = renderTimeline(list);
  else mount.innerHTML = renderGraph(list);
  paintChain();
}

function eventButton(ev, cls, style) {
  const loc = locById(ev.locationId);
  return `<button type="button" class="${cls}" style="${style || ""}" data-action="event" data-id="${ev.id}" data-event="${ev.id}">
    <div class="year">${esc(ev.year)}</div>
    <h3>${esc(L(ev.title))}</h3>
    <p class="summary">${esc(L(ev.summary))}</p>
    <div class="chips">${ev.works.slice(0, 2).map((wid) => `<span class="chip">${esc(L(workById(wid)?.title || { fi: wid, en: wid }))}</span>`).join("")}${loc ? `<span class="chip place">${esc(L(loc.name))}</span>` : ""}</div>
  </button>`;
}

function renderList(list) {
  return `<div class="timeline" style="margin-top:8px">${list.map((ev) => `<article class="tl-item"><button type="button" class="card" data-action="event" data-id="${ev.id}" data-event="${ev.id}"><span class="year">${esc(ev.year)}</span> <strong>${esc(L(ev.title))}</strong><p class="summary">${esc(L(ev.summary))}</p></button></article>`).join("")}</div>`;
}

function renderTimeline(list) {
  let html = `<div id="tl-root"><svg class="links" id="tl-svg" aria-hidden="true"></svg>`;
  let lastAge = "";
  let open = false;
  list.forEach((ev, i) => {
    if (ev.age !== lastAge) {
      if (open) html += `</div>`;
      const age = ageById(ev.age);
      html += `<div class="age-banner"><div><h2>${esc(L(age))}</h2><p>${esc(age.span)}</p></div></div><div class="timeline">`;
      lastAge = ev.age;
      open = true;
    }
    const side = i % 2 ? "right" : "left";
    html += `<article class="tl-item ${side}"><span class="tl-dot" data-dot="${ev.id}"></span>${eventButton(ev, "card")}</article>`;
  });
  if (open) html += `</div>`;
  html += `</div>`;
  return html;
}

function graphLayout(list) {
  const colW = 276, head = 74, nodeH = 132, gapX = 78, gapY = 16, pad = 16;
  const ages = AGES.map((a) => ({ ...a, events: list.filter((e) => e.age === a.id) })).filter((a) => a.events.length);
  const pos = {};
  ages.forEach((age, col) => {
    age.x = pad + col * (colW + gapX);
    age.events.forEach((ev, row) => {
      pos[ev.id] = { x: age.x, y: pad + head + row * (nodeH + gapY), w: colW, h: nodeH - 8 };
    });
  });
  const width = pad * 2 + ages.length * (colW + gapX);
  const rows = Math.max(1, ...ages.map((a) => a.events.length));
  const height = pad + head + rows * (nodeH + gapY) + 24;
  return { ages, pos, width, height, colW };
}

function edgePath(a, b, lane) {
  const same = Math.abs(a.x - b.x) < 8;
  if (same) {
    const x = a.x + a.w + lane;
    const y1 = a.y + a.h / 2;
    const y2 = b.y + 18;
    return `M ${a.x + a.w} ${y1} H ${x} V ${y2} H ${b.x + b.w}`;
  }
  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x;
  const y2 = b.y + b.h / 2;
  const c = Math.max(36, Math.abs(x2 - x1) * 0.45);
  return `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
}

function renderGraph(list) {
  const lay = graphLayout(list);
  const titles = lay.ages.map((a) => `<h3 class="g-col-title" style="left:${a.x}px;top:12px;width:${lay.colW}px">${esc(L(a))}<small>${esc(a.span)}</small></h3>`).join("");
  const nodes = list.map((ev) => {
    const p = lay.pos[ev.id];
    if (!p) return "";
    return eventButton(ev, "g-node", `left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px`);
  }).join("");
  let paths = "";
  list.forEach((ev) => {
    ev.effects.forEach((to) => {
      if (!lay.pos[ev.id] || !lay.pos[to]) return;
      const lane = 12 + ((ev.id.length + to.length) % 5) * 8;
      paths += `<path class="edge" data-from="${ev.id}" data-to="${to}" d="${edgePath(lay.pos[ev.id], lay.pos[to], lane)}" marker-end="url(#arrow)"/>`;
    });
  });
  requestAnimationFrame(() => {
    const vp = document.getElementById("graph-zoom");
    if (!vp || vp.dataset.bound) {
      const api = vp && vp._zoom;
      if (api) {
        api.layout(lay.width, lay.height);
        fitWidth(vp, api, window.innerWidth < 800 ? 320 : lay.width);
      }
      return;
    }
    const api = attachZoom(vp);
    vp._zoom = api;
    vp.dataset.bound = "1";
    api.layout(lay.width, lay.height);
    fitWidth(vp, api, window.innerWidth < 800 ? 320 : lay.width);
  });
  return `<div class="zoomer" id="graph-zoom"><div class="z-sizer"><div class="z-stage" id="graph-stage">
    <svg class="graph-svg" width="${lay.width}" height="${lay.height}" aria-hidden="true"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#e7c56a"/></marker></defs>${paths}</svg>
    ${titles}${nodes}
  </div></div></div>`;
}

function fitWidth(vp, api, target) {
  const s = Math.min(1, (vp.clientWidth - 8) / target);
  api.apply(Math.max(0.4, s));
  vp.scrollTop = 0;
  vp.scrollLeft = 0;
}

function paintChain() {
  const id = activeId();
  const causes = id ? new Set(EVENT_BY_ID[id].causes) : new Set();
  const effects = id ? new Set(EVENT_BY_ID[id].effects) : new Set();
  const farC = id ? closure(id, "causes") : new Set();
  const farE = id ? closure(id, "effects") : new Set();
  document.querySelectorAll("[data-event]").forEach((el) => {
    const eid = el.dataset.event;
    el.classList.remove("is-hit", "is-cause", "is-effect", "is-dim", "is-far");
    if (!id) return;
    if (eid === id) el.classList.add("is-hit");
    else if (causes.has(eid)) el.classList.add("is-cause");
    else if (effects.has(eid)) el.classList.add("is-effect");
    else if (farC.has(eid)) el.classList.add("is-cause", "is-far");
    else if (farE.has(eid)) el.classList.add("is-effect", "is-far");
    else el.classList.add("is-dim");
  });
  document.querySelectorAll(".graph-svg .edge").forEach((p) => {
    const f = p.dataset.from, to = p.dataset.to;
    p.classList.remove("cause", "effect", "far", "dim");
    if (!id) return;
    if (to === id && causes.has(f)) p.classList.add("cause");
    else if (f === id && effects.has(to)) p.classList.add("effect");
    else if ((farC.has(f) || f === id || causes.has(f)) && (farE.has(to) || to === id || effects.has(to)) && (farC.has(f) || farE.has(to) || f === id || to === id)) p.classList.add("far");
    else p.classList.add("dim");
  });
  drawTimelineLinks(id, causes, effects);
}

function drawTimelineLinks(id, causes, effects) {
  const root = document.getElementById("tl-root");
  const svg = document.getElementById("tl-svg");
  if (!root || !svg) return;
  const rb = root.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${root.offsetWidth} ${root.offsetHeight}`);
  svg.setAttribute("width", root.offsetWidth);
  svg.setAttribute("height", root.offsetHeight);
  if (!id) { svg.innerHTML = ""; return; }
  const dot = (eid) => {
    const el = root.querySelector(`[data-dot="${eid}"]`);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left - rb.left + r.width / 2, y: r.top - rb.top + r.height / 2 };
  };
  const here = dot(id);
  if (!here) { svg.innerHTML = ""; return; }
  let d = "";
  causes.forEach((cid) => {
    const p = dot(cid);
    if (!p) return;
    const mid = (p.y + here.y) / 2;
    d += `<path class="edge cause" d="M ${p.x} ${p.y} C ${p.x} ${mid}, ${here.x} ${mid}, ${here.x} ${here.y}"/>`;
  });
  effects.forEach((eid) => {
    const p = dot(eid);
    if (!p) return;
    const mid = (p.y + here.y) / 2;
    d += `<path class="edge effect" d="M ${here.x} ${here.y} C ${here.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}"/>`;
  });
  svg.innerHTML = d;
}

function openEvent(id) {
  hideDialogs();
  state.openChar = null;
  state.openId = id;
  state.view = "timeline";
  state.hoverId = null;
  render();
  fillDrawer();
  show(document.getElementById("drawer"));
  writeHash();
  const el = document.querySelector(`[data-event="${id}"]`);
  if (el) el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
}

function fillDrawer() {
  const ev = EVENT_BY_ID[state.openId];
  if (!ev) return;
  const age = ageById(ev.age);
  const loc = locById(ev.locationId);
  document.getElementById("drawer-kicker").textContent = `${L(age)} · ${ev.year}`;
  document.getElementById("drawer-title").textContent = L(ev.title);
  const causeHtml = ev.causes.length
    ? ev.causes.map((id) => `<button type="button" class="result-btn" data-action="event" data-id="${id}"><span>${esc(L(EVENT_BY_ID[id].title))}</span><span class="year">${esc(EVENT_BY_ID[id].year)}</span></button>`).join("")
    : `<p class="muted">${esc(t("noCauses"))}</p>`;
  const effectHtml = ev.effects.length
    ? ev.effects.map((id) => `<button type="button" class="result-btn" data-action="event" data-id="${id}"><span>${esc(L(EVENT_BY_ID[id].title))}</span><span class="year">${esc(EVENT_BY_ID[id].year)}</span></button>`).join("")
    : `<p class="muted">${esc(state.openId === "ev_fourth" ? t("noEffects") : t("branchEnd"))}</p>`;
  const people = ev.characters.map((id) => {
    const c = CHARACTERS[id];
    return `<button type="button" class="chip" data-action="char" data-id="${id}">${esc(c.name)}</button>`;
  }).join("");
  const works = ev.works.map((id) => `<button type="button" class="chip" data-action="filter-work" data-id="${id}">${esc(L(workById(id).title))}</button>`).join("");
  document.getElementById("drawer-body").innerHTML = `
    <p class="summary" style="font-size:1.35rem">${esc(L(ev.summary))}</p>
    ${loc ? `<p><button type="button" class="chip place" data-action="place-go" data-id="${loc.id}">${esc(L(loc.name))} · ${esc(t("onMap"))}</button></p>` : ""}
    <h3>${esc(t("causes"))}</h3><div class="chain">${causeHtml}</div>
    <h3>${esc(t("effects"))}</h3><div class="chain">${effectHtml}</div>
    <h3>${esc(t("adapt"))}</h3><p class="summary">${esc(L(ev.adapt))}</p>
    <h3>${esc(t("people"))}</h3><div class="chips">${people}</div>
    <h3>${esc(t("works"))}</h3><div class="chips">${works}</div>`;
}

/* ---------- trees ---------- */
const TREE = { cardW: 214, cardH: 108, gapX: 26, gapY: 58, pad: 26 };

function treeLayout(tree) {
  const nodes = tree.nodes.map((n) => ({
    ...n,
    ch: CHARACTERS[n.id],
    px: TREE.pad + n.x * (TREE.cardW + TREE.gapX),
    py: TREE.pad + n.y * (TREE.cardH + TREE.gapY),
    w: TREE.cardW,
    h: TREE.cardH
  }));
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const width = Math.max(...nodes.map((n) => n.px + n.w)) + TREE.pad;
  const height = Math.max(...nodes.map((n) => n.py + n.h)) + TREE.pad + 10;
  return { nodes, byId, width, height };
}

function nodeCenter(n) { return { x: n.px + n.w / 2, y: n.py + n.h / 2 }; }

function linkPaths(tree, lay) {
  const paths = [];
  tree.links.forEach((link) => {
    if (link.type === "marriage") {
      const A = lay.byId[link.a], B = lay.byId[link.b];
      if (!A || !B) return;
      const left = A.px < B.px ? A : B;
      const right = A.px < B.px ? B : A;
      const y = left.py + left.h / 2;
      const x1 = left.px + left.w, x2 = right.px;
      paths.push({ type: "marriage", d: `M ${x1} ${y} H ${x2}`, label: link.label, x: (x1 + x2) / 2, y: y - 8 });
      return;
    }
    const sources = [];
    if (String(link.from).includes("+")) {
      const [a, b] = link.from.split("+");
      const A = lay.byId[a], B = lay.byId[b];
      if (!A || !B) return;
      if (Math.abs(nodeCenter(A).x - nodeCenter(B).x) > TREE.cardW * 2.1) sources.push(a, b);
      else sources.push(link.from);
    } else sources.push(link.from);
    sources.forEach((src, idx) => {
      const target = lay.byId[link.to];
      if (!target) return;
      let from;
      if (String(src).includes("+")) {
        const [a, b] = src.split("+");
        const A = lay.byId[a], B = lay.byId[b];
        from = { x: (nodeCenter(A).x + nodeCenter(B).x) / 2, y: Math.max(A.py + A.h, B.py + B.h) };
      } else {
        const n = lay.byId[src];
        if (!n) return;
        const c = nodeCenter(n);
        const tc = nodeCenter(target);
        if (Math.abs(n.py - target.py) < 24) from = { x: c.x < tc.x ? n.px + n.w : n.px, y: c.y };
        else from = { x: c.x, y: tc.y > c.y ? n.py + n.h : n.py };
      }
      const tc = nodeCenter(target);
      const to = Math.abs(from.y - tc.y) < 30
        ? { x: from.x < tc.x ? target.px : target.px + target.w, y: tc.y }
        : { x: tc.x, y: from.y < tc.y ? target.py : target.py + target.h };
      const d = Math.abs(from.y - to.y) < 8
        ? `M ${from.x} ${from.y} H ${to.x}`
        : Math.abs(from.x - to.x) < 8
          ? `M ${from.x} ${from.y} V ${to.y}`
          : `M ${from.x} ${from.y} V ${(from.y + to.y) / 2} H ${to.x} V ${to.y}`;
      paths.push({
        type: link.type,
        d,
        label: idx === 0 ? link.label : null,
        x: (from.x + to.x) / 2 + 6,
        y: (from.y + to.y) / 2 - 6
      });
    });
  });
  return paths;
}

function renderTrees() {
  document.getElementById("sub-trees").setAttribute("aria-pressed", state.treeSub === "trees" ? "true" : "false");
  document.getElementById("sub-chars").setAttribute("aria-pressed", state.treeSub === "chars" ? "true" : "false");
  const pills = document.getElementById("bloodline-pills");
  pills.hidden = state.treeSub !== "trees";
  pills.innerHTML = BLOODLINES.map((b) => `<button type="button" data-action="bloodline" data-id="${b.id}" aria-pressed="${state.bloodline === b.id}">${esc(L(b.title))}</button>`).join("");
  document.querySelector("[data-id='active-tree']").hidden = state.treeSub !== "trees";
  document.getElementById("tree-tools").hidden = state.treeSub !== "trees";
  document.getElementById("char-search-wrap").hidden = state.treeSub === "trees";
  document.getElementById("kind-pills").hidden = state.treeSub === "trees";
  const legend = document.getElementById("tree-legend");
  if (state.treeSub === "trees") {
    const tree = BLOODLINES.find((b) => b.id === state.bloodline);
    legend.innerHTML = `<span>${esc(L(tree.blurb))}</span>`;
    renderBloodline(tree);
  } else {
    legend.innerHTML = KINDS.map((k) => `<button type="button" class="pill" data-action="kind" data-id="${k.id}" aria-pressed="${state.kind === k.id}">${esc(L(k))}</button>`).join("");
    renderPeople();
  }
}

function renderBloodline(tree) {
  const q = norm(document.getElementById("q-tree")?.value || "");
  const lay = treeLayout(tree);
  const paths = linkPaths(tree, lay);
  const svg = `<svg class="tree-svg" width="${lay.width}" height="${lay.height}" aria-hidden="true">${paths.map((p) => `<path class="edge ${p.type}" d="${p.d}"></path>${p.label ? `<text class="link-label" x="${p.x}" y="${p.y}">${esc(L(p.label))}</text>` : ""}`).join("")}</svg>`;
  const nodes = lay.nodes.map((n) => {
    const hit = !q || norm(n.ch.name + " " + L(n.ch.race) + " " + (n.ch.aliases || "")).includes(q);
    const cap = n.caption ? L(n.caption) : L(n.ch.race);
    return `<button type="button" class="t-node${hit ? "" : " is-dim"}${q && hit ? " is-hit" : ""}" style="left:${n.px}px;top:${n.py}px;width:${n.w}px;height:${n.h}px" data-action="char" data-id="${n.id}">
      ${crest(n.ch.kind, n.ch.emblem)}
      <span class="meta"><strong>${esc(n.ch.name)}</strong><em>${esc(cap)}</em><em>${esc(L(n.ch.lifespan))}</em></span>
    </button>`;
  }).join("");
  document.getElementById("tree-mount").innerHTML = `<div class="zoomer" id="tree-zoom"><div class="z-sizer"><div class="z-stage">${svg}${nodes}</div></div></div>`;
  requestAnimationFrame(() => {
    const vp = document.getElementById("tree-zoom");
    if (!vp) return;
    const api = attachZoom(vp);
    vp._zoom = api;
    api.layout(lay.width, lay.height);
    const target = window.innerWidth < 800 ? TREE.cardW + 80 : lay.width;
    fitWidth(vp, api, target);
    if (q) {
      const hit = vp.querySelector(".is-hit");
      if (hit) hit.scrollIntoView({ inline: "center", block: "center" });
    }
  });
}

function renderPeople() {
  const q = norm(document.getElementById("q-chars")?.value || "");
  const people = CHARACTER_LIST.filter((c) => (state.kind === "all" || c.kind === state.kind) && (!q || norm(c.name + c.aliases + L(c.race) + L(c.bio)).includes(q)));
  document.getElementById("tree-mount").innerHTML = people.length
    ? `<div class="person-grid">${people.map((c) => `<button type="button" class="person" data-action="char" data-id="${c.id}">${crest(c.kind, c.emblem)}<span><h3>${esc(c.name)}</h3><div class="faint">${esc(L(c.race))}</div><p class="summary">${esc(L(c.bio))}</p></span></button>`).join("")}</div>`
    : `<div class="panel"><p>${esc(t("noResults"))}</p></div>`;
}

function openChar(id) {
  hideDialogs();
  state.openId = null;
  state.openChar = id;
  fillChar();
  show(document.getElementById("char-modal"));
  if (state.view === "trees") writeHash();
}

function fillChar() {
  const c = CHARACTERS[state.openChar];
  if (!c) return;
  document.getElementById("char-kicker").textContent = L(c.race);
  document.getElementById("char-title").textContent = c.name;
  const events = (c.events || []).map((id) => EVENT_BY_ID[id]).filter(Boolean);
  document.getElementById("char-body").innerHTML = `
    <div class="split" style="align-items:center;margin:8px 0 12px">${crest(c.kind, c.emblem, true)}
      <div><div class="muted">${esc(c.aliases || "")}</div><div class="year">${esc(t("lifespan"))}: ${esc(L(c.lifespan))}</div></div>
    </div>
    <p class="summary" style="font-size:1.3rem">${esc(L(c.bio))}</p>
    <h3>${esc(t("eventsOf"))}</h3>
    <div class="chain">${events.map((ev) => `<button type="button" class="result-btn" data-action="event" data-id="${ev.id}"><span>${esc(L(ev.title))}</span><span class="year">${esc(ev.year)}</span></button>`).join("") || `<p class="muted">—</p>`}</div>`;
}

/* ---------- map ---------- */
function renderMap() {
  const row = document.getElementById("route-row");
  row.innerHTML = ROUTES.map((r) => `<button type="button" class="route-btn" data-action="route" data-route="${r.id}" aria-pressed="${state.routes[r.id] ? "true" : "false"}" style="border-color:${r.color}">${esc(t("route" + r.id[0].toUpperCase() + r.id.slice(1)))}</button>`).join("");
  const jump = document.getElementById("place-jump");
  const keep = state.place;
  jump.innerHTML = LOCATIONS.map((l) => `<option value="${l.id}">${esc(L(l.name))}</option>`).join("");
  jump.value = keep;
  const g = document.getElementById("map-routes");
  g.innerHTML = ROUTES.map((r) => `<path id="route-${r.id}" class="journey" stroke="${r.color}" d="${r.d}" ${state.routes[r.id] ? "" : "hidden"}></path>`).join("");
  renderPins();
  renderLoc();
  const vp = document.getElementById("map-viewport");
  if (!vp.dataset.bound) {
    vp.dataset.bound = "1";
    bindPan(vp, { onPinch: (factor, focal) => zoomMap(factor, focal) });
  }
}

const MAJOR_PLACES = new Set(["valinor", "numenor", "shire", "rivendell", "moria", "lothlorien", "erebor", "edoras", "minas_tirith", "mount_doom", "isengard", "mirkwood", "grey_havens", "helms_deep"]);
const PIN_LABEL = {
  valinor: { dx: 8, dy: -8 },
  numenor: { dx: 8, dy: 18 },
  grey_havens: { dx: -10, dy: -8, anchor: "end" },
  shire: { dx: 8, dy: 18 },
  rivendell: { dx: -8, dy: -12, anchor: "end" },
  moria: { dx: -8, dy: 16, anchor: "end" },
  lothlorien: { dx: 8, dy: 4 },
  mirkwood: { dx: 8, dy: -10 },
  erebor: { dx: 8, dy: -10 },
  isengard: { dx: -10, dy: 4, anchor: "end" },
  helms_deep: { dx: -10, dy: 18, anchor: "end" },
  edoras: { dx: 8, dy: -10 },
  minas_tirith: { dx: -8, dy: 18, anchor: "end" },
  mount_doom: { dx: -8, dy: -12, anchor: "end" }
};
function renderPins() {
  const g = document.getElementById("map-pins");
  g.innerHTML = LOCATIONS.map((loc) => {
    const lab = PIN_LABEL[loc.id] || { dx: 9, dy: -8 };
    return `<g class="pin${MAJOR_PLACES.has(loc.id) ? " major" : ""}${loc.id === state.place ? " is-selected" : ""}" data-action="place" data-id="${loc.id}" tabindex="0" role="button" aria-label="${esc(L(loc.name))}">
      <circle class="pin-hit" cx="${loc.x}" cy="${loc.y}" r="18" fill="transparent"></circle>
      <circle class="pin-pulse" cx="${loc.x}" cy="${loc.y}" r="8" fill="none" stroke="#f8e7b0" stroke-width="1.4"></circle>
      <circle class="pin-dot" cx="${loc.x}" cy="${loc.y}" r="5.5"></circle>
      <text class="pin-label" text-anchor="${lab.anchor || "start"}" x="${loc.x + lab.dx}" y="${loc.y + lab.dy}">${esc(L(loc.name))}</text>
    </g>`;
  }).join("");
}

function renderLoc() {
  const loc = locById(state.place) || LOCATIONS[0];
  const events = EVENTS.filter((e) => e.locationId === loc.id);
  document.getElementById("loc-panel").innerHTML = `
    <p class="kicker">${esc(L(loc.region))}</p>
    <h3>${esc(L(loc.name))}</h3>
    <p class="summary">${esc(L(loc.desc))}</p>
    <h3 style="font-size:1rem;margin-top:14px">${esc(t("here"))}</h3>
    <div class="chain">${events.length ? events.map((ev) => `<button type="button" class="result-btn" data-action="event" data-id="${ev.id}"><span>${esc(L(ev.title))}</span><span class="year">${esc(ev.year)}</span></button>`).join("") : `<p class="muted">${esc(t("noEventsHere"))}</p>`}</div>`;
}

function applyMapScale(focal) {
  const svg = document.getElementById("map-svg");
  const vp = document.getElementById("map-viewport");
  const prev = Number(svg.dataset.scale || state.mapScale || 1);
  state.mapScale = Math.min(2.6, Math.max(0.35, state.mapScale));
  svg.dataset.scale = String(state.mapScale);
  svg.setAttribute("width", 1200 * state.mapScale);
  svg.setAttribute("height", 800 * state.mapScale);
  svg.classList.toggle("is-compact", state.mapScale < 0.78);
  if (focal) {
    const ratio = state.mapScale / prev;
    vp.scrollLeft = (vp.scrollLeft + focal.x) * ratio - focal.x;
    vp.scrollTop = (vp.scrollTop + focal.y) * ratio - focal.y;
  }
}
function zoomMap(factor, focal) {
  state.mapScale *= factor;
  applyMapScale(focal);
}
function fitMap() {
  const vp = document.getElementById("map-viewport");
  if (!vp || state.view !== "map") return;
  const s = Math.min(vp.clientWidth / 1200, vp.clientHeight / 800);
  state.mapScale = Math.max(0.35, s);
  applyMapScale();
  vp.scrollLeft = 0;
  vp.scrollTop = 0;
}
function panToPlace(id) {
  const loc = locById(id);
  const vp = document.getElementById("map-viewport");
  if (!loc || !vp) return;
  vp.scrollTo({
    left: loc.x * state.mapScale - vp.clientWidth / 2,
    top: loc.y * state.mapScale - vp.clientHeight / 2,
    behavior: reduced() ? "auto" : "smooth"
  });
}
function selectPlace(id) {
  state.place = id;
  renderPins();
  renderLoc();
  panToPlace(id);
  if (state.view === "map") writeHash();
  const jump = document.getElementById("place-jump");
  if (jump) jump.value = id;
}
function syncRoute(id) {
  state.routes[id] = !state.routes[id];
  const path = document.getElementById("route-" + id);
  if (path) path.toggleAttribute("hidden", !state.routes[id]);
  document.querySelectorAll("[data-route]").forEach((btn) => btn.setAttribute("aria-pressed", state.routes[btn.dataset.route] ? "true" : "false"));
}
function stopTour() {
  if (state.tourTimer) clearInterval(state.tourTimer);
  state.tourTimer = null;
  const banner = document.getElementById("tour-banner");
  if (banner) banner.hidden = true;
  const btn = document.getElementById("tour-btn");
  if (btn) btn.setAttribute("aria-pressed", "false");
}
function startTour() {
  stopTour();
  state.routes.fellowship = true;
  const path = document.getElementById("route-fellowship");
  if (path) path.removeAttribute("hidden");
  document.querySelector("[data-route='fellowship']")?.setAttribute("aria-pressed", "true");
  state.tourStep = 0;
  const btn = document.getElementById("tour-btn");
  btn.setAttribute("aria-pressed", "true");
  showTour();
  state.tourTimer = setInterval(() => {
    state.tourStep = (state.tourStep + 1) % TOUR.length;
    showTour();
  }, 5200);
}
function showTour() {
  const step = TOUR[state.tourStep];
  document.getElementById("tour-banner").hidden = false;
  document.getElementById("tour-step").textContent = `${state.tourStep + 1} / ${TOUR.length}`;
  document.getElementById("tour-text").textContent = L(step.text);
  selectPlace(step.locationId);
}

/* ---------- rings ---------- */
function ringSvg(tone) {
  if (tone === "gold") {
    return `<svg class="ring-art one-glow" viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="48" fill="none" stroke="#f8e7b0" stroke-width="10"/><circle cx="80" cy="80" r="48" fill="none" stroke="#a97820" stroke-width="2"/><circle cx="80" cy="80" r="34" fill="none" stroke="rgba(248,231,176,.45)" stroke-width="1.5" stroke-dasharray="3 4"/></svg>`;
  }
  if (tone === "elf") {
    return `<svg class="ring-art" viewBox="0 0 160 160" aria-hidden="true"><circle cx="62" cy="78" r="28" fill="none" stroke="#d4654a" stroke-width="5"/><circle cx="98" cy="78" r="28" fill="none" stroke="#d5e4f2" stroke-width="5"/><circle cx="80" cy="98" r="28" fill="none" stroke="#e7c56a" stroke-width="5"/></svg>`;
  }
  if (tone === "dwarf") {
    return `<svg class="ring-art" viewBox="0 0 160 160" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${28 + (i % 4) * 34}" cy="${58 + Math.floor(i / 4) * 40}" r="14" fill="none" stroke="#e2a45a" stroke-width="4"/>`).join("")}</svg>`;
  }
  return `<svg class="ring-art" viewBox="0 0 160 160" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle cx="${30 + (i % 5) * 26}" cy="${60 + Math.floor(i / 5) * 36}" r="12" fill="none" stroke="#9aa4b0" stroke-width="3" opacity="${1 - i * 0.07}"/>`).join("")}</svg>`;
}

function renderRings() {
  document.getElementById("rings-mount").innerHTML = `
    <div class="ring-grid">${RINGS.map((r) => `<article class="ring-card panel">
      ${ringSvg(r.tone)}
      <div>
        <p class="kicker">${esc(r.count)}</p>
        <h3>${esc(L(r.name))}</h3>
        <dl>
          <dt>${esc(t("forger"))}</dt><dd>${esc(L(r.forger))}</dd>
          <dt>${esc(t("bearers"))}</dt><dd>${esc(L(r.bearers))}</dd>
          <dt>${esc(t("powers"))}</dt><dd>${esc(L(r.powers))}</dd>
          <dt>${esc(t("fate"))}</dt><dd>${esc(L(r.fate))}</dd>
        </dl>
      </div>
    </article>`).join("")}</div>
    <h2 style="margin:22px 0 10px">${esc(t("artifacts"))}</h2>
    <div class="artifact-grid">${ARTIFACTS.map((a) => `<button type="button" class="artifact" data-action="event" data-id="${a.eventId}">${crest("elf", a.emblem)}<h3>${esc(L(a.name))}</h3><div class="faint">${esc(a.owner)}</div><p class="summary">${esc(L(a.desc))}</p></button>`).join("")}</div>`;
}

/* ---------- works & quiz ---------- */
function renderWorks() {
  const pct = Math.round((state.done.length / WORKS.length) * 100);
  document.getElementById("progress-label").textContent = `${state.done.length} / ${WORKS.length} (${pct}%)`;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("sub-guide").setAttribute("aria-pressed", state.worksSub === "guide" ? "true" : "false");
  document.getElementById("sub-quiz").setAttribute("aria-pressed", state.worksSub === "quiz" ? "true" : "false");
  document.getElementById("order-row").hidden = state.worksSub !== "guide";
  document.querySelectorAll("[data-action='order']").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.id === state.order ? "true" : "false"));
  const mount = document.getElementById("works-mount");
  if (state.worksSub === "quiz") { mount.innerHTML = `<div class="panel quiz" id="quiz-box"></div>`; renderQuiz(); return; }
  const sorted = [...WORKS].sort((a, b) => state.order === "release" ? a.releaseYear - b.releaseYear : state.order === "beginner" ? a.beginnerOrder - b.beginnerOrder : a.chronoOrder - b.chronoOrder);
  mount.innerHTML = `<div class="work-grid">${sorted.map((w, i) => {
    const done = state.done.includes(w.id);
    return `<article class="work"><header><span>#${i + 1} · ${esc(typeLabel(w.type))}</span><span>${w.releaseYear}</span></header><h3>${esc(L(w.title))}</h3><p class="faint">${esc(L(w.era))}</p><p class="summary">${esc(L(w.desc))}</p><div class="split" style="margin-top:10px;justify-content:space-between"><label class="check"><input type="checkbox" data-action="toggle-work" data-id="${w.id}" ${done ? "checked" : ""}/> ${esc(t("done"))}</label><button type="button" class="chip" data-action="filter-work" data-id="${w.id}">${esc(t("showEvents"))}</button></div></article>`;
  }).join("")}</div>`;
}

function renderQuiz() {
  const box = document.getElementById("quiz-box");
  if (!box) return;
  if (state.quiz.finished) {
    const s = state.quiz.score;
    if (s > state.quizBest) { state.quizBest = s; save("mec_v4_quiz", s); }
    const rank = s >= 11 ? t("rank4") : s >= 8 ? t("rank3") : s >= 5 ? t("rank2") : t("rank1");
    box.innerHTML = `<div style="text-align:center"><p class="kicker">${esc(t("rank"))}</p><h2>${esc(rank)}</h2><p class="lede">${esc(t("score"))}: ${s} / ${QUIZ.length}</p><p class="muted">${esc(t("best"))}: ${state.quizBest} / ${QUIZ.length}</p><button type="button" class="text-btn" data-action="quiz-restart" style="background:var(--gold);color:#1a1208">${esc(t("again"))}</button></div>`;
    return;
  }
  const q = QUIZ[state.quiz.i];
  box.innerHTML = `<div class="split" style="justify-content:space-between"><span class="year">${esc(t("qOf"))} ${state.quiz.i + 1} / ${QUIZ.length}</span><span>${esc(t("score"))}: ${state.quiz.score} · ${esc(t("best"))}: ${state.quizBest}</span></div>
    <h2 style="font-size:1.35rem">${esc(L(q.q))}</h2>
    <div class="chain">${q.opts[state.lang].map((opt, i) => `<button type="button" class="quiz-opt" id="opt-${i}" data-action="quiz" data-id="${i}">${esc(opt)}</button>`).join("")}</div>
    <div id="quiz-fb" class="feedback" hidden></div>`;
}

function answerQuiz(idx) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  const q = QUIZ[state.quiz.i];
  const ok = Number(idx) === q.ans;
  if (ok) state.quiz.score += 1;
  q.opts[state.lang].forEach((_, i) => {
    const btn = document.getElementById("opt-" + i);
    if (!btn) return;
    if (i === q.ans) btn.classList.add("is-right");
    else if (i === Number(idx)) btn.classList.add("is-wrong");
  });
  const fb = document.getElementById("quiz-fb");
  const last = state.quiz.i === QUIZ.length - 1;
  fb.hidden = false;
  fb.innerHTML = `<p>${ok ? "✓" : "×"} ${esc(L(q.exp))}</p><button type="button" class="text-btn" data-action="quiz-next" style="background:var(--gold);color:#1a1208">${esc(last ? t("results") : t("next"))}</button>`;
}

/* ---------- posters ---------- */
function renderPosters() {
  const root = document.getElementById("view-posters");
  root.dataset.theme = state.theme;
  document.querySelectorAll("[data-action='theme']").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.id === state.theme ? "true" : "false"));
  document.getElementById("poster-grid").innerHTML = POSTERS.map((p) => `<article class="poster-card">
      <button type="button" class="poster-face" data-action="poster-open" data-id="${p.id}" style="width:100%">
        ${p.id === "rings" ? '<i class="mini-ring"></i>' : crest("man", p.id === "fellowship" ? "crown" : p.id === "map" ? "ship" : "star", true)}
        <strong>${esc(L(p.title))}</strong>
        <span>${esc(t("preview"))}</span>
      </button>
      <div class="poster-actions"><button type="button" class="text-btn" data-action="poster-open" data-id="${p.id}">${esc(t("preview"))}</button></div>
    </article>`).join("");
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function posterFrame(ctx, W, H, th) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, th.bg0);
  g.addColorStop(1, th.bg1);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = th.line;
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, W - 104, H - 104);
  ctx.fillStyle = th.gold;
  ctx.font = "600 18px Cinzel, serif";
  ctx.textAlign = "center";
  ctx.fillText("KESKI-MAAN KRONIKKA", W / 2, H - 78);
  ctx.font = "500 16px Outfit, sans-serif";
  ctx.fillStyle = th.muted;
  ctx.fillText("middle-earth chronicle", W / 2, H - 54);
}

function paintTreePoster(ctx, th, tree) {
  const lay = treeLayout(tree);
  const paths = linkPaths(tree, lay);
  ctx.fillStyle = th.muted;
  ctx.font = "italic 26px Cormorant Garamond, serif";
  ctx.textAlign = "center";
  const words = L(tree.blurb);
  wrapText(ctx, words, 600, 230, 980, 32);
  const box = { x: 80, y: 380, w: 1040, h: 1120 };
  const s = Math.min(box.w / lay.width, box.h / lay.height);
  ctx.save();
  ctx.translate(box.x + (box.w - lay.width * s) / 2, box.y);
  ctx.scale(s, s);
  ctx.lineWidth = 3;
  paths.forEach((p) => {
    ctx.beginPath();
    ctx.strokeStyle = p.type === "marriage" || p.type === "friendship" || p.type === "kinship" ? "#c98bc4" : p.type === "corruption" ? "#d4654a" : th.line;
    ctx.setLineDash(p.type === "generations" || p.type === "lost" || p.type === "creation" ? [8, 8] : p.type === "ring" ? [12, 8] : []);
    ctx.stroke(new Path2D(p.d));
  });
  ctx.setLineDash([]);
  lay.nodes.forEach((n) => {
    roundRect(ctx, n.px, n.py, n.w, n.h, 16);
    ctx.fillStyle = th.card;
    ctx.fill();
    ctx.strokeStyle = th.line;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = th.gold;
    ctx.font = "700 20px Cinzel, serif";
    ctx.textAlign = "center";
    ctx.fillText(n.ch.name, n.px + n.w / 2, n.py + 46, n.w - 16);
    ctx.fillStyle = th.muted;
    ctx.font = "500 16px Outfit, sans-serif";
    ctx.fillText(L(n.ch.lifespan), n.px + n.w / 2, n.py + 74, n.w - 16);
  });
  ctx.restore();
}

function wrapText(ctx, text, x, y, max, lh) {
  const words = String(text).split(" ");
  let line = "";
  let yy = y;
  words.forEach((w) => {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = test;
  });
  if (line) ctx.fillText(line, x, yy);
  return yy;
}

function paintPoster(meta) {
  const key = `${meta.id}|${state.lang}|${state.theme}`;
  if (state.posterCache[key]) return state.posterCache[key];
  const W = 1200, H = 1680;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const th = THEMES[state.theme];
  posterFrame(ctx, W, H, th);
  ctx.fillStyle = th.gold;
  ctx.textAlign = "center";
  ctx.font = "700 54px Cinzel, serif";
  ctx.fillText(L(meta.title).toUpperCase(), W / 2, 150, W - 160);
  const isFi = state.lang === "fi";
  if (meta.bloodline) {
    paintTreePoster(ctx, th, BLOODLINES.find((b) => b.id === meta.bloodline));
  } else if (meta.id === "ages") {
    AGES.forEach((age, i) => {
      const y = 280 + i * 250;
      roundRect(ctx, 120, y, W - 240, 210, 18);
      ctx.fillStyle = th.card;
      ctx.fill();
      ctx.strokeStyle = th.line;
      ctx.stroke();
      ctx.fillStyle = th.gold;
      ctx.font = "700 36px Cinzel, serif";
      ctx.fillText(L(age), W / 2, y + 80);
      ctx.fillStyle = th.muted;
      ctx.font = "italic 28px Cormorant Garamond, serif";
      ctx.fillText(age.span, W / 2, y + 130);
    });
  } else if (meta.id === "rings") {
    ctx.lineWidth = 14;
    ctx.strokeStyle = th.gold;
    ctx.beginPath();
    ctx.arc(W / 2, 340, 90, 0, Math.PI * 2);
    ctx.stroke();
    RINGS.forEach((r, i) => {
      const y = 520 + i * 250;
      roundRect(ctx, 110, y, W - 220, 210, 16);
      ctx.fillStyle = th.card;
      ctx.fill();
      ctx.strokeStyle = th.line;
      ctx.stroke();
      ctx.fillStyle = th.gold;
      ctx.font = "700 30px Cinzel, serif";
      ctx.fillText(`${r.count}  ${L(r.name)}`, W / 2, y + 70, W - 280);
      ctx.fillStyle = th.ink;
      ctx.font = "500 22px Outfit, sans-serif";
      ctx.fillText(L(r.fate), W / 2, y + 120, W - 280);
    });
  } else if (meta.id === "map") {
    roundRect(ctx, 100, 240, 1000, 680, 20);
    ctx.fillStyle = state.theme === "parchment" ? "#d7e3ea" : "#121820";
    ctx.fill();
    ctx.strokeStyle = th.line;
    ctx.stroke();
    LOCATIONS.forEach((loc) => {
      const x = 100 + (loc.x / 1200) * 1000;
      const y = 240 + (loc.y / 800) * 680;
      ctx.fillStyle = th.gold;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ["shire", "rivendell", "erebor", "minas_tirith", "mount_doom", "valinor"].forEach((id) => {
      const loc = locById(id);
      const x = 100 + (loc.x / 1200) * 1000;
      const y = 240 + (loc.y / 800) * 680;
      ctx.fillStyle = th.ink;
      ctx.font = "600 18px Cinzel, serif";
      ctx.fillText(L(loc.name), x, y - 12);
    });
    ctx.fillStyle = th.muted;
    ctx.font = "italic 26px Cormorant Garamond, serif";
    ctx.fillText(isFi ? "Kaavio, ei mittakaavassa" : "A diagram, not to scale", W / 2, 980);
  } else if (meta.id === "works") {
    const sorted = [...WORKS].sort((a, b) => a.chronoOrder - b.chronoOrder);
    ctx.textAlign = "left";
    sorted.forEach((w, i) => {
      const col = i < 8 ? 0 : 1;
      const row = i % 8;
      const x = col === 0 ? 110 : 630;
      const y = 280 + row * 155;
      ctx.fillStyle = th.gold;
      ctx.font = "700 22px Cinzel, serif";
      ctx.fillText(String(i + 1).padStart(2, "0"), x, y);
      ctx.fillStyle = th.ink;
      ctx.font = "600 22px Cinzel, serif";
      ctx.fillText(L(w.title).slice(0, 32), x + 50, y);
      ctx.fillStyle = th.muted;
      ctx.font = "500 18px Outfit, sans-serif";
      ctx.fillText(`${w.releaseYear} · ${L(w.era)}`, x + 50, y + 28);
    });
  } else if (meta.id === "artifacts") {
    ARTIFACTS.forEach((a, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col === 0 ? 100 : 630;
      const y = 250 + row * 320;
      roundRect(ctx, x, y, 470, 280, 16);
      ctx.fillStyle = th.card;
      ctx.fill();
      ctx.strokeStyle = th.line;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = th.gold;
      ctx.font = "700 28px Cinzel, serif";
      ctx.fillText(L(a.name), x + 235, y + 80, 420);
      ctx.fillStyle = th.muted;
      ctx.font = "500 18px Outfit, sans-serif";
      ctx.fillText(a.owner, x + 235, y + 120, 420);
      ctx.fillStyle = th.ink;
      ctx.font = "italic 22px Cormorant Garamond, serif";
      wrapText(ctx, L(a.desc), x + 235, y + 170, 400, 30);
    });
  } else if (meta.id === "fellowship") {
    FELLOWSHIP.forEach(([id, role], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 120 + col * 330;
      const y = 260 + row * 420;
      roundRect(ctx, x, y, 300, 360, 18);
      ctx.fillStyle = th.card;
      ctx.fill();
      ctx.strokeStyle = th.line;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 150, y + 110, 48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = th.gold;
      ctx.font = "700 26px Cinzel, serif";
      ctx.fillText(CHARACTERS[id].name, x + 150, y + 210, 260);
      ctx.fillStyle = th.muted;
      ctx.font = "italic 24px Cormorant Garamond, serif";
      ctx.fillText(L(role), x + 150, y + 255);
    });
  }
  const url = canvas.toDataURL("image/png");
  state.posterCache[key] = url;
  return url;
}

function posterMeta(id) {
  if (id === "active-tree") {
    const b = BLOODLINES.find((x) => x.id === state.bloodline);
    return { id: "bloodline-" + b.id, bloodline: b.id, title: b.title, file: "sukupuu-" + b.id };
  }
  const known = POSTERS.find((p) => p.id === id);
  if (known) return known;
  if (id && String(id).startsWith("bloodline-")) {
    const b = BLOODLINES.find((x) => x.id === id.slice("bloodline-".length));
    if (b) return { id, bloodline: b.id, title: b.title, file: "sukupuu-" + b.id };
  }
  return null;
}

async function openPoster(id) {
  const meta = posterMeta(id);
  if (!meta) return;
  state.posterId = meta.id;
  const modal = document.getElementById("poster-modal");
  document.getElementById("poster-title").textContent = L(meta.title);
  document.getElementById("poster-status").textContent = t("rendering");
  document.getElementById("poster-img").removeAttribute("src");
  show(modal);
  await document.fonts.ready;
  const url = paintPoster(meta);
  state.posterUrl = url;
  const img = document.getElementById("poster-img");
  img.src = url;
  img.alt = L(meta.title);
  document.getElementById("poster-status").textContent = "";
}

function downloadPoster() {
  const meta = posterMeta(state.posterId) || POSTERS.find((p) => p.id === state.posterId) || posterMeta("active-tree");
  if (!state.posterUrl) return;
  const a = document.createElement("a");
  a.href = state.posterUrl;
  a.download = `${(meta && meta.file) || "juliste"}_${state.theme}_${state.lang}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ---------- search & audio ---------- */
function runSearch() {
  const q = norm(document.getElementById("q-global").value || "");
  const box = document.getElementById("search-results");
  if (q.length < 2) { box.innerHTML = `<p class="hint">${esc(t("searchHint"))}</p>`; return; }
  const blocks = [];
  const evs = EVENTS.filter((e) => norm(e.title.fi + e.title.en + e.year + e.summary.fi + e.summary.en).includes(q)).slice(0, 6);
  const people = CHARACTER_LIST.filter((c) => norm(c.name + c.aliases + L(c.bio)).includes(q)).slice(0, 6);
  const places = LOCATIONS.filter((l) => norm(l.name.fi + l.name.en + l.desc.fi + l.desc.en).includes(q)).slice(0, 6);
  const works = WORKS.filter((w) => norm(w.title.fi + w.title.en).includes(q)).slice(0, 4);
  if (evs.length) blocks.push(`<h4>${esc(t("searchEvents"))}</h4>` + evs.map((e) => `<button type="button" class="result-btn" data-action="event" data-id="${e.id}"><span>${esc(L(e.title))}</span><span class="year">${esc(e.year)}</span></button>`).join(""));
  if (people.length) blocks.push(`<h4>${esc(t("searchPeople"))}</h4>` + people.map((c) => `<button type="button" class="result-btn" data-action="char" data-id="${c.id}"><span>${esc(c.name)}</span><span>${esc(L(c.race))}</span></button>`).join(""));
  if (places.length) blocks.push(`<h4>${esc(t("searchPlaces"))}</h4>` + places.map((l) => `<button type="button" class="result-btn" data-action="place-go" data-id="${l.id}"><span>${esc(L(l.name))}</span><span>${esc(L(l.region))}</span></button>`).join(""));
  if (works.length) blocks.push(`<h4>${esc(t("searchWorks"))}</h4>` + works.map((w) => `<button type="button" class="result-btn" data-action="filter-work" data-id="${w.id}"><span>${esc(L(w.title))}</span></button>`).join(""));
  box.innerHTML = blocks.length ? blocks.join("") : `<p class="hint">${esc(t("noResults"))}</p>`;
}

function openSearch() {
  show(document.getElementById("search-modal"));
  const input = document.getElementById("q-global");
  input.value = "";
  input.focus();
  runSearch();
}

function toggleAudio() {
  const btn = document.getElementById("audio-btn");
  const slash = document.getElementById("audio-slash");
  if (state.audio) {
    state.audio.ctx.close();
    state.audio = null;
    btn.setAttribute("aria-pressed", "false");
    if (slash) slash.hidden = false;
    return;
  }
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const gain = ctx.createGain();
  gain.gain.value = 0.0001;
  gain.connect(ctx.destination);
  gain.gain.exponentialRampToValueAtTime(0.028, ctx.currentTime + 1.2);
  const oscs = [73.42, 110, 164.81].map((freq) => {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    o.connect(gain);
    o.start();
    return o;
  });
  state.audio = { ctx, oscs };
  btn.setAttribute("aria-pressed", "true");
  if (slash) slash.hidden = true;
}

function initEmbers() {
  if (reduced()) return;
  const canvas = document.getElementById("embers");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  resize();
  window.addEventListener("resize", resize);
  const pts = Array.from({ length: 36 }, () => ({
    x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.4,
    v: Math.random() * 0.15 + 0.05, a: Math.random() * 0.35 + 0.15
  }));
  const tick = () => {
    if (document.hidden) { requestAnimationFrame(tick); return; }
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p) => {
      p.y -= p.v / h;
      if (p.y < 0) p.y = 1;
      ctx.fillStyle = `rgba(248,231,176,${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };
  tick();
}

function copyLink() {
  const btn = document.getElementById("copy-btn");
  const text = location.href;
  const done = () => {
    btn.textContent = t("copied");
    setTimeout(() => { btn.textContent = t("copy"); }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);
  else done();
}

function render() {
  applyI18n();
  syncTabs();
  if (state.view === "timeline") renderEvents();
  if (state.view === "trees") renderTrees();
  if (state.view === "map") renderMap();
  if (state.view === "rings") renderRings();
  if (state.view === "works") renderWorks();
  if (state.view === "posters") renderPosters();
  if (state.openId && !document.getElementById("drawer").hidden) fillDrawer();
  if (state.openChar && !document.getElementById("char-modal").hidden) fillChar();
}

function onAction(el) {
  const { action, id } = el.dataset;
  if (action === "view") setView(id);
  else if (action === "lang") { state.lang = id; save("mec_v4_lang", state.lang); state.posterCache = {}; render(); }
  else if (action === "age") { state.age = id; renderEvents(); }
  else if (action === "mode") { state.mode = id; renderEvents(); }
  else if (action === "event") openEvent(id);
  else if (action === "char") openChar(id);
  else if (action === "close") { hideDialogs(); state.openId = null; state.openChar = null; paintChain(); writeHash(); }
  else if (action === "search-open") openSearch();
  else if (action === "audio") toggleAudio();
  else if (action === "copy") copyLink();
  else if (action === "filter-work") {
    state.work = id;
    hideDialogs();
    state.openId = null;
    setView("timeline");
    renderEvents();
  }
  else if (action === "place-go") { hideDialogs(); setView("map"); selectPlace(id); }
  else if (action === "place") selectPlace(id);
  else if (action === "route") syncRoute(el.dataset.route);
  else if (action === "tour") { if (state.tourTimer) stopTour(); else startTour(); }
  else if (action === "tour-stop") stopTour();
  else if (action === "zoom") {
    const dir = el.dataset.dir;
    if (id === "map") {
      if (dir === "fit") fitMap();
      else zoomMap(dir === "in" ? 1.15 : 0.87, { x: document.getElementById("map-viewport").clientWidth / 2, y: document.getElementById("map-viewport").clientHeight / 2 });
    } else {
      const vp = document.getElementById(id === "graph" ? "graph-zoom" : "tree-zoom");
      if (!vp || !vp._zoom) return;
      if (dir === "fit") fitWidth(vp, vp._zoom, id === "graph" && window.innerWidth < 800 ? 320 : vp._zoom.w);
      else vp._zoom.zoomBy(dir === "in" ? 1.12 : 0.9);
    }
  }
  else if (action === "tree-sub") { state.treeSub = id; renderTrees(); }
  else if (action === "bloodline") { state.bloodline = id; renderTrees(); }
  else if (action === "kind") { state.kind = id; renderPeople(); document.querySelectorAll("[data-action='kind']").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false")); }
  else if (action === "works-sub") { state.worksSub = id; renderWorks(); }
  else if (action === "order") { state.order = id; renderWorks(); }
  else if (action === "quiz") answerQuiz(id);
  else if (action === "quiz-next") {
    state.quiz.answered = false;
    if (state.quiz.i < QUIZ.length - 1) state.quiz.i += 1;
    else state.quiz.finished = true;
    renderQuiz();
  }
  else if (action === "quiz-restart") {
    state.quiz = { i: 0, score: 0, answered: false, finished: false };
    renderQuiz();
  }
  else if (action === "theme") { state.theme = id; state.posterCache = {}; renderPosters(); }
  else if (action === "poster-open") openPoster(id);
  else if (action === "poster-download") downloadPoster();
}

function boot() {
  const savedLang = load("mec_v4_lang", null);
  state.lang = savedLang === "en" || savedLang === "fi" ? savedLang : "fi";
  state.done = load("mec_v4_works", []);
  if (!Array.isArray(state.done)) state.done = [];
  state.quizBest = Number(load("mec_v4_quiz", 0)) || 0;
  if (window.matchMedia("(max-width: 800px)").matches) state.mode = "timeline";
  readHash();
  document.body.addEventListener("click", (e) => {
    if (e.target.classList && (e.target.classList.contains("drawer-back") || e.target.classList.contains("modal-back"))) {
      hideDialogs();
      state.openId = null;
      state.openChar = null;
      paintChain();
      writeHash();
      return;
    }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    onAction(el);
  });
  document.body.addEventListener("change", (e) => {
    const el = e.target;
    if (el.id === "work-filter") { state.work = el.value; renderEvents(); }
    if (el.id === "place-jump") selectPlace(el.value);
    if (el.dataset.action === "toggle-work") {
      const id = el.dataset.id;
      if (el.checked) { if (!state.done.includes(id)) state.done.push(id); }
      else state.done = state.done.filter((x) => x !== id);
      save("mec_v4_works", state.done);
      renderWorks();
    }
  });
  document.getElementById("q-events").addEventListener("input", () => renderEvents());
  document.getElementById("q-tree").addEventListener("input", () => { if (state.view === "trees" && state.treeSub === "trees") renderTrees(); });
  document.getElementById("q-chars").addEventListener("input", () => { if (state.view === "trees" && state.treeSub === "chars") renderPeople(); });
  document.getElementById("q-global").addEventListener("input", runSearch);
  document.body.addEventListener("mouseover", (e) => {
    const card = e.target.closest("[data-event]");
    if (!card || state.view !== "timeline") return;
    state.hoverId = card.dataset.event;
    paintChain();
  });
  document.body.addEventListener("mouseout", (e) => {
    const card = e.target.closest("[data-event]");
    if (!card) return;
    if (card.contains(e.relatedTarget)) return;
    state.hoverId = null;
    paintChain();
  });
  document.body.addEventListener("focusin", (e) => {
    const card = e.target.closest("[data-event]");
    if (!card) return;
    state.hoverId = card.dataset.event;
    paintChain();
  });
  document.body.addEventListener("focusout", (e) => {
    const card = e.target.closest("[data-event]");
    if (!card) return;
    state.hoverId = null;
    paintChain();
  });
  window.addEventListener("hashchange", () => { readHash(); render(); if (state.openId) { fillDrawer(); show(document.getElementById("drawer")); } });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { hideDialogs(); state.openId = null; state.openChar = null; paintChain(); writeHash(); }
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      openSearch();
    }
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("pin")) {
      selectPlace(e.target.dataset.id);
    }
  });
  window.addEventListener("resize", () => {
    if (state.view === "timeline") paintChain();
  });
  render();
  writeHash();
  if (state.openId) { fillDrawer(); show(document.getElementById("drawer")); }
  if (state.openChar && state.view === "trees") { fillChar(); show(document.getElementById("char-modal")); }
  if (state.view === "map") requestAnimationFrame(fitMap);
  initEmbers();
}

boot();

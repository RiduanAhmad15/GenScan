import { SLANG, GEN, DICT_VERSION, detect, findSlang, words, offlineTranslate } from "./slang.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MAX = 200;
const KEY = "genscan:v1";
const BY_ID = Object.fromEntries(SLANG.map((s) => [s.id, s]));

const defaults = { from: "auto", to: "genz", intensity: "standard", vibe: "casual", theme: "dark", tsize: 100, voice: "natural", reduce: false, mask: true, caught: {}, fresh: 0, fb: { up: 0, down: 0 }, scans: 0 };
let st;
try { st = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { st = { ...defaults }; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };

const FROM_OPTS = [
  { v: "auto", em: "✨", label: "Auto-detect", sub: "We'll figure it out — and ask if unsure" },
  { v: "standard", em: "📘", label: "Standard English", sub: "Plain, everyday English" },
  { v: "genz", em: "⚡", label: "Gen Z", sub: "no cap, it's giving, delulu, ate…" },
  { v: "genalpha", em: "🌀", label: "Gen Alpha", sub: "skibidi, aura, chat, 6 7, cooked…" },
];
const TO_OPTS = FROM_OPTS.slice(1);
const optOf = (v) => FROM_OPTS.find((o) => o.v === v);
const shortLbl = (v) => (v === "auto" ? "✨ Auto" : v === "standard" ? "📘 Standard" : v === "genz" ? "⚡ Gen Z" : "🌀 Gen Alpha");

/* ───────── helpers ───────── */
let toastT;
function toast(msg, ms = 2200) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms);
}
function radios(group, value, onPick) {
  const el = $(group);
  const set = (v) => $$("[role=radio]", el).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.v === v)));
  set(value);
  el.addEventListener("click", (e) => { const b = e.target.closest("[role=radio]"); if (!b) return; set(b.dataset.v); onPick(b.dataset.v); });
  return set;
}
const RUDE = /\b(f+u+c+k\w*|sh[i1]t\w*|bitch\w*|asshole\w*|bastard\w*|dick\w*|crap|damn)\b/gi;
const mask = (t) => (st.mask ? t.replace(RUDE, (w) => w[0] + "*".repeat(Math.max(2, w.length - 1))) : t);
const stripEmoji = (t) => t.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s{2,}/g, " ");

/* ───────── settings ───────── */
function applySettings() {
  document.documentElement.dataset.theme = st.theme;
  document.documentElement.style.setProperty("--fs", (16 * st.tsize) / 100 + "px");
  document.body.classList.toggle("reduce", st.reduce);
  document.body.classList.toggle("chaos", st.intensity === "chaos");
  document.body.classList.toggle("alpha-mode", st.to === "genalpha");
  $('meta[name=theme-color]').content = st.theme === "dark" ? "#0B0B0F" : "#F4F4F7";
  $("#fromLbl").textContent = shortLbl(st.from);
  $("#toLbl").textContent = shortLbl(st.to);
  $("#toBtn").className = "dir-btn " + (st.to === "genalpha" ? "alpha" : st.to === "genz" ? "z" : "");
  $("#tuneSum").textContent = `${{ light: "Light", standard: "Standard", chaos: "Full Chaos" }[st.intensity]} · ${st.vibe[0].toUpperCase() + st.vibe.slice(1)}`;
  $("#tune").style.display = st.to === "standard" ? "none" : "";
}

radios("#intensity", st.intensity, (v) => { st.intensity = v; save(); applySettings(); });
radios("#vibe", st.vibe, (v) => { st.vibe = v; save(); applySettings(); });
radios("#theme", st.theme, (v) => { st.theme = v; save(); applySettings(); });
radios("#voice", st.voice, (v) => { st.voice = v; save(); speak("Voice check. No cap, this is " + v + ".", null, true); });
$("#tsize").value = st.tsize;
$("#tsize").addEventListener("input", (e) => { st.tsize = +e.target.value; e.target.setAttribute("aria-valuetext", st.tsize + "%"); save(); applySettings(); });
$("#motion").checked = st.reduce;
$("#motion").addEventListener("change", (e) => { st.reduce = e.target.checked; save(); applySettings(); });
$("#mask").checked = st.mask;
$("#mask").addEventListener("change", (e) => { st.mask = e.target.checked; save(); });
$("#resetBtn").addEventListener("click", () => { if (confirm("Reset your card collection?")) { st.caught = {}; st.fresh = 0; save(); renderDeck(); renderStats(); updateBadge(); toast("Collection reset 🧹"); } });
$("#dictV").textContent = DICT_VERSION;
$("#termCount").textContent = SLANG.length;

/* ───────── direction picker (bottom sheet) ───────── */
let sheetFor = null, lastFocus = null;
function openSheet(which) {
  sheetFor = which; lastFocus = document.activeElement;
  $("#sheetTitle").textContent = which === "from" ? "Translate from" : "Translate to";
  const opts = which === "from" ? FROM_OPTS : TO_OPTS;
  const cur = st[which];
  $("#sheetOpts").innerHTML = opts.map((o) => `<button class="opt" role="radio" aria-checked="${o.v === cur}" data-v="${o.v}"><span class="em">${o.em}</span><span><b>${o.label}</b><small>${o.sub}</small></span></button>`).join("");
  $("#sheetOpts").setAttribute("role", "radiogroup");
  $("#sheetWrap").hidden = false;
  $(".opt[aria-checked=true]", $("#sheetOpts"))?.focus();
}
function closeSheet() { $("#sheetWrap").hidden = true; lastFocus?.focus(); }
$("#fromBtn").addEventListener("click", () => openSheet("from"));
$("#toBtn").addEventListener("click", () => openSheet("to"));
$("#sheetWrap").addEventListener("click", (e) => {
  if (e.target.id === "sheetWrap") return closeSheet();
  const b = e.target.closest(".opt"); if (!b) return;
  const v = b.dataset.v;
  if (sheetFor === "from") { if (v === st.to) st.to = st.from === "auto" || st.from === v ? (v === "genz" ? "standard" : "genz") : st.from; st.from = v; }
  else { if (v === st.from) st.from = "auto"; st.to = v; }
  save(); applySettings(); closeSheet();
});
$("#swapBtn").addEventListener("click", () => {
  const f = st.from === "auto" ? lastDetected || "standard" : st.from;
  [st.from, st.to] = [st.to, f];
  if (st.from === st.to) st.to = st.from === "genz" ? "standard" : "genz";
  save(); applySettings();
  if (lastOut) { $("#inp").value = lastOut; onInput(); }
});

/* ───────── input ───────── */
const inp = $("#inp");
function onInput() {
  const n = words(inp.value);
  const wc = $("#wc"); wc.textContent = `${n} / ${MAX} words`; wc.classList.toggle("over", n > MAX);
  inp.style.height = "auto"; inp.style.height = Math.min(inp.scrollHeight, 320) + "px";
}
inp.addEventListener("input", onInput);
inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) scan(); });
$("#clearBtn").addEventListener("click", () => { inp.value = ""; onInput(); $("#result").innerHTML = ""; $("#confirm").hidden = true; inp.focus(); });
$("#pasteBtn").addEventListener("click", async () => {
  try { inp.value = (await navigator.clipboard.readText()).slice(0, 1800); onInput(); toast("Pasted 📋"); }
  catch { inp.focus(); toast("Long-press the box to paste"); }
});

const TRIES = [
  { t: "That presentation was amazing, honestly. You did really well and everyone was impressed.", l: "📘 Compliment" },
  { t: "no cap the new café is bussin, lowkey entering my brunch era fr", l: "⚡ Gen Z text" },
  { t: "chat is this real, he crashed out over one L and lost all his aura 💀", l: "🌀 Gen Alpha text" },
  { t: "I'm in big trouble. The exam is tomorrow and I need to focus.", l: "📘 Exam stress" },
  { t: "Stop glazing him bro, that skin is mid. Skill issue.", l: "🌀 Gaming chat" },
];
$("#tryChips").innerHTML = TRIES.map((x, i) => `<button data-i="${i}">${x.l}</button>`).join("");
$("#tryChips").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  inp.value = TRIES[b.dataset.i].t; onInput();
  st.from = "auto"; if (b.textContent.startsWith("📘") && st.to === "standard") st.to = "genz";
  if (!b.textContent.startsWith("📘") && st.to !== "standard") st.to = "standard";
  save(); applySettings(); scan();
});

/* ───────── scan flow ───────── */
let lastDetected = null, lastOut = "", busy = false;

function askConfirm(title, sub, options, cb) {
  const box = $("#confirm");
  $("#confirmTitle").textContent = title; $("#confirmSub").textContent = sub;
  $("#confirmChips").innerHTML = options.map((v) => `<button data-v="${v}">${optOf(v).em} ${optOf(v).label}</button>`).join("");
  box.hidden = false;
  $("#confirmChips").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; box.hidden = true; cb(b.dataset.v); };
  $("button", box).focus();
}

function scan(forceFrom) {
  if (busy) return;
  const text = inp.value.trim();
  $("#confirm").hidden = true;
  if (!text) { const c = $("#inputCard"); c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake"); inp.focus(); return toast("Type or paste something first ✍️"); }
  if (words(text) > MAX) return showError(`That's ${words(text)} words — the limit is ${MAX}. Trim it down a bit ✂️`);
  let from = forceFrom || st.from;
  if (from === "auto") {
    const d = detect(text);
    if (d.guess === "ambiguous") {
      const opts = ["genz", "genalpha", "standard"].filter((v) => v !== st.to);
      return askConfirm("🤔 Which one is this?", "These words are used by more than one generation — tell us so we get it right.", opts, (v) => scan(v));
    }
    from = d.guess;
    if (from === st.to) {
      const opts = TO_OPTS.map((o) => o.v).filter((v) => v !== from);
      return askConfirm(`👀 This already looks like ${GEN[from].label}`, "Translate it into…", opts, (v) => { st.to = v; save(); applySettings(); scan(from); });
    }
  }
  if (from === st.to) return showError("Pick two different languages 🔁");
  lastDetected = from;
  run(text, from, st.to, st.from === "auto" && !forceFrom);
}

async function run(text, from, to, wasAuto) {
  busy = true;
  stopSpeaking();
  const card = $("#inputCard"), btn = $("#scanBtn");
  card.classList.add("scanning"); btn.classList.add("busy"); btn.disabled = true; $("#scanTxt").textContent = "Scanning…";
  $("#result").innerHTML = "";
  const t0 = performance.now();
  let res;
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch("/api/translate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, from, to, intensity: st.intensity, vibe: st.vibe }), signal: ctl.signal });
    clearTimeout(tm);
    if (!r.ok) throw new Error("HTTP " + r.status);
    res = await r.json();
    if (!res.translation) throw new Error("empty");
  } catch (e) {
    res = offlineTranslate(text, from, to, st.intensity, st.vibe);
  }
  const wait = 650 - (performance.now() - t0);
  if (wait > 0 && !st.reduce) await new Promise((r) => setTimeout(r, wait));
  card.classList.remove("scanning"); btn.classList.remove("busy"); btn.disabled = false; $("#scanTxt").textContent = "Scan";
  busy = false;
  st.scans++; save();
  renderResult(text, from, to, res, wasAuto);
}

function showError(msg) {
  $("#result").innerHTML = `<div class="rcard glass err" role="alert">⚠️ ${msg}</div>`;
}

/* ───────── result card ───────── */
function dictFor(term) {
  const low = term.toLowerCase().trim();
  return SLANG.find((s) => s.t.toLowerCase() === low || (s.alt || []).some((a) => a.toLowerCase() === low)) || (findSlang(term)[0] || {}).s || null;
}

function renderResult(input, from, to, res, wasAuto) {
  const out = mask(res.translation);
  lastOut = out;
  // ranges to highlight
  const ranges = [];
  if (to !== "standard") {
    for (const h of findSlang(out)) ranges.push({ a: h.index, b: h.index + h.length, s: h.s });
    for (const x of res.slang || []) {
      const i = out.toLowerCase().indexOf(x.term.toLowerCase());
      if (i >= 0 && !ranges.some((r) => i < r.b && i + x.term.length > r.a)) ranges.push({ a: i, b: i + x.term.length, s: dictFor(x.term), meaning: x.meaning });
    }
    ranges.sort((p, q) => p.a - q.a);
  }
  // why-list
  const seen = new Set(); const why = [];
  for (const x of res.slang || []) { const s = dictFor(x.term); const k = (s ? s.id : x.term.toLowerCase()); if (seen.has(k)) continue; seen.add(k); why.push({ term: x.term, meaning: x.meaning || s?.m || "", s }); }
  for (const r of ranges) { const k = r.s ? r.s.id : null; if (k && !seen.has(k)) { seen.add(k); why.push({ term: r.s.t, meaning: r.s.m, s: r.s }); } }
  if (to === "standard") for (const h of findSlang(input)) if (!seen.has(h.s.id)) { seen.add(h.s.id); why.push({ term: h.s.t, meaning: h.s.m, s: h.s }); }

  const cls = to === "genz" ? "z" : to === "genalpha" ? "alpha" : "std";
  const el = document.createElement("article");
  el.className = "rcard glass";
  el.setAttribute("aria-label", "Translation result");
  el.innerHTML = `
    <div class="r-head"><span class="pill ${cls}">${GEN[to].emoji} ${GEN[to].label}</span>
      <span class="label-ai">${res.engine === "ai" ? "✦ AI-generated" : "📖 Offline dictionary mode"}</span></div>
    ${wasAuto ? `<p class="note" style="margin:0 0 6px">Detected: <b>${GEN[from].label}</b> → ${GEN[to].label}</p>` : ""}
    <p class="out" lang="en"></p>
    <p class="note cap" aria-live="off" hidden></p>
    <div class="r-actions">
      <button class="chip-btn listen" data-act="listen" aria-label="Listen to translation"><span>🔊 Listen</span><span class="wave" aria-hidden="true">${"<i></i>".repeat(10)}</span></button>
      <button class="chip-btn" data-act="copy">📄 Copy</button>
      <button class="chip-btn" data-act="share">↗ Share</button>
    </div>
    ${why.length ? `<details class="why" open><summary>💡 Why this translation?</summary><ul></ul></details>` : ""}
    ${res.note ? `<p class="note">🌍 ${escapeHtml(res.note)}</p>` : ""}
    ${res.engine !== "ai" ? `<p class="note">The AI was busy, so this came from our built-in dictionary — simpler, but still on-vibe.</p>` : ""}
    <div class="fb"><span>Was this accurate?</span><button data-act="up" aria-pressed="false" aria-label="Yes, accurate">👍</button><button data-act="down" aria-pressed="false" aria-label="No, not accurate">👎</button></div>`;
  // build output text safely with tappable slang
  const outEl = $(".out", el);
  let pos = 0;
  for (const r of ranges) {
    if (r.a < pos) continue;
    outEl.append(out.slice(pos, r.a));
    const b = document.createElement("span");
    b.setAttribute("role", "button"); b.tabIndex = 0;
    b.className = "slang" + (r.s && r.s.g === "a" ? " a" : "");
    b.textContent = out.slice(r.a, r.b);
    b.setAttribute("aria-label", `${b.textContent}: tap for meaning`);
    b.dataset.id = r.s ? r.s.id : "";
    b.dataset.meaning = r.meaning || (r.s ? r.s.m : "");
    outEl.append(b);
    pos = r.b;
  }
  outEl.append(out.slice(pos));
  const ul = $(".why ul", el);
  for (const w of why) {
    const li = document.createElement("li");
    const b = document.createElement("b"); b.textContent = w.term;
    li.append(b, " — " + w.meaning);
    if (w.s) { const c = document.createElement("button"); c.textContent = "See card →"; c.dataset.card = w.s.id; li.append(c); }
    ul.append(li);
  }
  el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("slang")) { e.preventDefault(); e.target.click(); } });
  el.addEventListener("click", (e) => {
    const s = e.target.closest(".slang");
    if (s) { s.classList.remove("pulse"); void s.offsetWidth; s.classList.add("pulse"); return s.dataset.id ? openCard(s.dataset.id) : toast(`${s.textContent}: ${s.dataset.meaning}`, 3200); }
    const c = e.target.closest("[data-card]"); if (c) return openCard(c.dataset.card);
    const a = e.target.closest("[data-act]"); if (!a) return;
    const act = a.dataset.act;
    if (act === "listen") return speaking ? stopSpeaking() : speak(out, el);
    if (act === "copy") return navigator.clipboard.writeText(out).then(() => toast("Copied ✅"), () => toast("Couldn't copy — long-press to select"));
    if (act === "share") { const text = `${out}\n\n— decoded with GenScan 🔍 genscan.listedin.org`; return navigator.share ? navigator.share({ title: "GenScan", text }).catch(() => {}) : navigator.clipboard.writeText(text).then(() => toast("Copied to share ✅")); }
    if (act === "up" || act === "down") {
      if ($("[aria-pressed=true]", el)) return;
      a.setAttribute("aria-pressed", "true"); st.fb[act]++; save(); renderStats();
      toast(act === "up" ? "W feedback, thanks 🙌" : "Noted — we'll do better 🛠️");
    }
  });
  $("#result").replaceChildren(el);
  // catch cards
  const ids = [...new Set([...ranges.filter((r) => r.s).map((r) => r.s.id), ...why.filter((w) => w.s).map((w) => w.s.id)])];
  const fresh = ids.filter((id) => !st.caught[id]);
  fresh.forEach((id) => (st.caught[id] = Date.now()));
  if (fresh.length) {
    st.fresh += fresh.length; save(); updateBadge(); renderDeck();
    setTimeout(() => toast(`🃏 +${fresh.length} card${fresh.length > 1 ? "s" : ""} caught!`, 2200), 500);
  }
  el.scrollIntoView({ behavior: st.reduce ? "auto" : "smooth", block: "nearest" });
}
const escapeHtml = (t) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ───────── audio (text-to-speech + live waveform + captions) ───────── */
let speaking = false, waveT = null, curCard = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  return vs.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) || vs.find((v) => /en-(US|GB)/i.test(v.lang)) || vs[0];
}
function speak(text, card, quiet) {
  if (!("speechSynthesis" in window)) return toast("Audio isn't supported on this browser 😕");
  stopSpeaking();
  const clean = stripEmoji(text).replace(/\b6 ?7\b/g, "six seven").trim();
  const u = new SpeechSynthesisUtterance(clean);
  const v = pickVoice(); if (v) u.voice = v;
  u.lang = v?.lang || "en-US";
  if (st.voice === "expressive") { u.rate = 1.12; u.pitch = 1.35; } else { u.rate = 1; u.pitch = 1; }
  curCard = card;
  const btn = card && $("[data-act=listen]", card);
  const cap = card && $(".cap", card);
  const bars = btn ? $$(".wave i", btn) : [];
  u.onstart = () => {
    speaking = true; btn?.classList.add("speaking"); if (btn) btn.firstElementChild.textContent = "⏹ Stop";
    if (cap) cap.hidden = false;
    waveT = setInterval(() => bars.forEach((b) => (b.style.height = 4 + Math.random() * 14 + "px")), 110);
  };
  u.onboundary = (e) => {
    if (!cap || e.name !== "word") return;
    const i = e.charIndex, j = clean.slice(i).search(/\s|$/) + i;
    cap.replaceChildren("🗨️ ", clean.slice(0, i), Object.assign(document.createElement("mark"), { className: "w-active", textContent: clean.slice(i, j) }), clean.slice(j));
    bars.forEach((b) => (b.style.height = 8 + Math.random() * 10 + "px"));
  };
  u.onend = u.onerror = () => stopSpeaking();
  speechSynthesis.speak(u);
  if (cap) { cap.hidden = false; cap.textContent = "🗨️ " + clean; }
  if (!quiet && !card) toast("🔊 Playing…");
}
function stopSpeaking() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  speaking = false; clearInterval(waveT);
  if (curCard) {
    const btn = $("[data-act=listen]", curCard);
    if (btn) { btn.classList.remove("speaking"); btn.firstElementChild.textContent = "🔊 Listen"; $$(".wave i", btn).forEach((b) => (b.style.height = "4px")); }
  }
}
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};

/* ───────── slang trading cards ───────── */
const RAR = { common: "●", rare: "★", holo: "✦ HOLO" };
const STAGE = { z: "Gen Z", a: "Gen Alpha", b: "Shared" };
const CRINGE = { z: "Med", a: "High", b: "Low" };
const pad = (n) => String(n).padStart(3, "0");
function cardHTML(s, mini) {
  const locked = mini && !st.caught[s.id];
  return `<div class="tcard t-${s.g} ${s.r} ${mini ? "mini" : ""} ${locked ? "locked" : ""}">
    ${locked ? `<span class="lock">Not caught</span>` : ""}
    <div class="in">
      <div class="ctop"><span class="stage">${STAGE[s.g]}</span><span class="heat">${s.h}<small> HEAT</small></span></div>
      <div class="name">${escapeHtml(s.t)}</div>
      <div class="art"><span>${s.e}</span></div>
      <div class="strip">${escapeHtml(s.p.join(" · "))}</div>
      <p class="mm">${escapeHtml(s.m)}</p>
      <div class="moves">
        <div class="move"><span class="ico">💡</span><p><b>Means</b> ${escapeHtml(s.m)}</p></div>
        <div class="move"><span class="ico">💬</span><p><b>Use it</b> <span class="ex">“${escapeHtml(s.ex)}”</span></p></div>
      </div>
      <div class="wk"><div><b>CRINGE RISK</b>${CRINGE[s.g]}</div><div><b>PLAIN WORD</b>${escapeHtml(s.std.replace(/^\(|\)$/g, "").split(" ").slice(0, 3).join(" "))}</div><div><b>RARITY</b>${RAR[s.r]}</div></div>
      <div class="foot"><span>#${pad(s.no)}/${pad(SLANG.length)}</span><span>${RAR[s.r]}</span><span>GenScan Set 1</span></div>
    </div></div>`;
}
let filter = "all";
radios("#filter", filter, (v) => { filter = v; renderDeck(); });
$("#q").addEventListener("input", () => renderDeck());
function renderDeck() {
  const q = $("#q").value.trim().toLowerCase();
  const list = SLANG.filter((s) =>
    (filter === "all" || (filter === "caught" ? st.caught[s.id] : filter === "holo" ? s.r === "holo" : s.g === filter)) &&
    (!q || (s.t + " " + s.m + " " + (s.alt || []).join(" ")).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.length
    ? list.map((s) => `<button class="cell" data-id="${s.id}" aria-label="${escapeHtml(s.t)} card${st.caught[s.id] ? "" : ", not caught yet"}" style="padding:0">${cardHTML(s, true)}</button>`).join("")
    : `<p class="empty">No cards match. Try another word 🔍</p>`;
  const n = Object.keys(st.caught).filter((k) => BY_ID[k]).length;
  $("#caughtTxt").textContent = `${n} / ${SLANG.length} caught`;
  $("#progress i").style.width = (100 * n) / SLANG.length + "%";
  $("#progress").setAttribute("aria-valuenow", n); $("#progress").setAttribute("aria-valuemax", SLANG.length);
}
$("#grid").addEventListener("click", (e) => { const c = e.target.closest(".cell"); if (c) openCard(c.dataset.id); });

let modalId = null;
function openCard(id) {
  const s = BY_ID[id]; if (!s) return;
  modalId = id; lastFocus = document.activeElement;
  const wasNew = !st.caught[id];
  if (wasNew) { st.caught[id] = Date.now(); save(); renderDeck(); }
  $("#modalCard").innerHTML = `<div class="flipper ${wasNew ? "catch-burst" : ""}"><div class="flip-inner">
     <div class="face">${cardHTML(s, false)}</div>
     <div class="face back"><div class="cardback"><div class="in">
       <span class="k">Field notes</span><h3>${escapeHtml(s.t)}</h3>
       <div><span class="k">Origin</span><p>${escapeHtml(s.o)}</p></div>
       <div><span class="k">Where you'll see it</span><p>${escapeHtml(s.p.join(", "))}</p></div>
       <div><span class="k">Plain English</span><p>${escapeHtml(s.std)}</p></div>
       ${s.note ? `<div><span class="k">Heads up</span><p>${escapeHtml(s.note)}</p></div>` : ""}
       <p style="opacity:.7;font-size:.82rem">Slang shifts by region, platform and friend group — use it where it fits.</p>
       <div class="logo-back">Gen<span style="color:#C6FF3D">Scan</span></div>
     </div></div></div>
   </div></div>`;
  $("#modalWrap").hidden = false;
  $("#flipBtn").focus();
  if (wasNew) toast(`🃏 Caught: ${s.t}!`);
  const fl = $(".flipper");
  fl.addEventListener("pointermove", (e) => {
    if (st.reduce) return;
    const r = fl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const tc = $(".face .tcard", fl);
    tc.style.setProperty("--mx", x * 100 + "%"); tc.style.setProperty("--my", y * 100 + "%");
    if (!fl.classList.contains("flipped")) tc.style.transform = `rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 16}deg)`;
  });
  fl.addEventListener("pointerleave", () => { const tc = $(".face .tcard", fl); if (tc) tc.style.transform = ""; });
  fl.addEventListener("click", () => fl.classList.toggle("flipped"));
}
function closeModal() { $("#modalWrap").hidden = true; stopSpeaking(); lastFocus?.focus(); }
$("#closeModal").addEventListener("click", closeModal);
$("#flipBtn").addEventListener("click", () => $(".flipper").classList.toggle("flipped"));
$("#sayBtn").addEventListener("click", () => { const s = BY_ID[modalId]; speak(`${s.t}. ${s.m} For example: ${s.ex}`, null, true); });
$("#modalWrap").addEventListener("click", (e) => { if (e.target.id === "modalWrap") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!$("#modalWrap").hidden) closeModal(); else if (!$("#sheetWrap").hidden) closeSheet(); } });

/* ───────── nav ───────── */
function updateBadge() { const b = $("#newBadge"); b.hidden = !st.fresh; b.textContent = st.fresh > 9 ? "9+" : st.fresh; }
function renderStats() {
  const n = Object.keys(st.caught).length;
  $("#stats").innerHTML = `<span>🔍 ${st.scans} scans</span><span>🃏 ${n} cards</span><span>👍 ${st.fb.up}</span><span>👎 ${st.fb.down}</span>`;
}
function show(view) {
  $$(".view").forEach((v) => { const on = v.id === "view-" + view; v.hidden = !on; v.classList.toggle("active", on); });
  $$(".tab").forEach((t) => { const on = t.dataset.view === view; t.classList.toggle("active", on); on ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current"); });
  $("#dock").classList.toggle("hide", view !== "scan");
  if (view === "cards") { st.fresh = 0; save(); updateBadge(); renderDeck(); }
  if (view === "me") renderStats();
  stopSpeaking();
  window.scrollTo({ top: 0, behavior: "instant" });
  history.replaceState(null, "", view === "scan" ? location.pathname : "#" + view);
}
$$(".tab").forEach((t) => t.addEventListener("click", () => show(t.dataset.view)));
$("#scanBtn").addEventListener("click", () => scan());

applySettings(); onInput(); renderDeck(); updateBadge();
const h = location.hash.slice(1); if (["cards", "me"].includes(h)) show(h);

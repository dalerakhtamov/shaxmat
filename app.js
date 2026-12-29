const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const GLYPH = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const glyph = p => GLYPH[p[1]] + "︎";

// ---------- Rux brendi: logo va donalar (brendbukdan) ----------
const SHAPES = {
  P: `M22.33 8.77C22.5 8.77 22.66 8.78 22.83 8.79C22.99 8.8 23.15 8.81 23.31 8.84C23.48 8.86 23.64 8.88 23.8 8.92C23.96 8.95 24.12 8.98 24.28 9.03C24.43 9.07 24.59 9.12 24.74 9.17C24.9 9.22 25.05 9.28 25.2 9.34C25.36 9.41 25.5 9.47 25.65 9.55C25.8 9.62 25.94 9.69 26.08 9.78C26.23 9.86 26.36 9.95 26.5 10.04C26.64 10.13 26.77 10.22 26.9 10.32C27.03 10.42 27.15 10.53 27.28 10.63C27.4 10.74 27.52 10.85 27.64 10.97C27.75 11.08 27.86 11.2 27.97 11.33C28.08 11.45 28.18 11.58 28.28 11.71C28.38 11.84 28.48 11.97 28.57 12.11C28.66 12.24 28.75 12.38 28.83 12.52C28.91 12.66 28.99 12.81 29.06 12.95C29.13 13.1 29.2 13.25 29.26 13.4C29.32 13.55 29.38 13.71 29.43 13.86C29.49 14.02 29.53 14.17 29.58 14.33C29.62 14.49 29.65 14.65 29.69 14.81C29.72 14.97 29.75 15.13 29.77 15.29C29.79 15.45 29.8 15.62 29.81 15.78C29.83 15.94 29.83 16.11 29.83 16.27C29.83 16.43 29.83 16.6 29.81 16.76C29.8 16.92 29.79 17.09 29.77 17.25C29.75 17.41 29.72 17.57 29.69 17.73C29.65 17.89 29.62 18.05 29.57 18.21C29.53 18.37 29.49 18.53 29.43 18.68C29.38 18.84 29.32 18.99 29.26 19.14C29.2 19.29 29.13 19.44 29.06 19.59C28.98 19.73 28.91 19.88 28.83 20.02C28.74 20.16 28.66 20.3 28.57 20.44C28.48 20.57 28.38 20.7 28.28 20.83C28.18 20.96 28.08 21.09 27.97 21.21C27.86 21.34 27.75 21.46 27.63 21.57C27.52 21.69 27.4 21.8 27.28 21.91C27.15 22.02 27.03 22.12 26.9 22.22C26.77 22.32 26.63 22.41 26.5 22.5C26.36 22.59 26.22 22.68 26.08 22.76C25.94 22.84 25.8 22.92 25.65 22.99C25.5 23.07 25.35 23.13 25.2 23.2C25.05 23.26 24.9 23.32 24.74 23.37C24.59 23.42 24.43 23.47 24.27 23.51C24.11 23.55 23.96 23.59 23.8 23.62C23.63 23.66 23.47 23.68 23.31 23.7C23.15 23.72 22.99 23.74 22.82 23.75C22.66 23.76 22.5 23.77 22.33 23.77C22.17 23.77 22.01 23.76 21.84 23.75C21.68 23.74 21.52 23.72 21.35 23.7C21.19 23.68 21.03 23.66 20.87 23.62C20.71 23.59 20.55 23.55 20.39 23.51C20.23 23.47 20.08 23.42 19.92 23.37C19.77 23.32 19.61 23.26 19.46 23.2C19.31 23.13 19.16 23.07 19.02 22.99C18.87 22.92 18.73 22.84 18.58 22.76C18.44 22.68 18.3 22.59 18.17 22.5C18.03 22.41 17.9 22.32 17.77 22.22C17.64 22.12 17.51 22.02 17.39 21.91C17.27 21.8 17.15 21.69 17.03 21.57C16.92 21.46 16.8 21.34 16.7 21.21C16.59 21.09 16.48 20.96 16.38 20.83C16.28 20.7 16.19 20.57 16.1 20.44C16.01 20.3 15.92 20.16 15.84 20.02C15.76 19.88 15.68 19.73 15.61 19.59C15.54 19.44 15.47 19.29 15.41 19.14C15.34 18.99 15.29 18.84 15.23 18.68C15.18 18.53 15.13 18.37 15.09 18.21C15.05 18.05 15.01 17.89 14.98 17.73C14.95 17.57 14.92 17.41 14.9 17.25C14.88 17.09 14.86 16.92 14.85 16.76C14.84 16.6 14.83 16.43 14.83 16.27C14.83 16.11 14.84 15.94 14.85 15.78C14.86 15.62 14.88 15.45 14.9 15.29C14.92 15.13 14.95 14.97 14.98 14.81C15.01 14.65 15.05 14.49 15.09 14.33C15.13 14.17 15.18 14.02 15.23 13.86C15.28 13.71 15.34 13.55 15.4 13.4C15.47 13.25 15.53 13.1 15.61 12.95C15.68 12.81 15.76 12.66 15.84 12.52C15.92 12.38 16.01 12.24 16.1 12.11C16.19 11.97 16.28 11.84 16.38 11.71C16.48 11.58 16.59 11.45 16.69 11.33C16.8 11.2 16.91 11.08 17.03 10.97C17.14 10.85 17.26 10.74 17.39 10.63C17.51 10.53 17.64 10.42 17.77 10.32C17.9 10.22 18.03 10.13 18.17 10.04C18.3 9.95 18.44 9.86 18.58 9.78C18.72 9.69 18.87 9.62 19.01 9.55C19.16 9.47 19.31 9.41 19.46 9.34C19.61 9.28 19.77 9.22 19.92 9.17C20.08 9.12 20.23 9.07 20.39 9.03C20.55 8.98 20.71 8.95 20.87 8.92C21.03 8.88 21.19 8.86 21.35 8.84C21.51 8.81 21.68 8.8 21.84 8.79C22 8.78 22.17 8.77 22.33 8.77L22.33 8.77ZM15.08 24.73L29.59 24.73L29.59 28.12L26.2 28.12C26.69 31.51 29.59 33.44 32.98 34.89L11.69 34.89C15.08 33.44 17.98 31.51 18.46 28.12L15.08 28.12L15.08 24.73ZM6.85 36.34L37.81 36.34L37.81 42.15L6.85 42.15Z`,
  R: `M6.94 7.32L15.17 7.32L15.17 13.12L19.04 13.12L19.04 7.32L25.81 7.32L25.81 13.12L29.68 13.12L29.68 7.32L37.9 7.32L37.9 18.93L33.55 18.93L33.55 34.89L11.3 34.89L11.3 18.93L6.94 18.93L6.94 7.32ZM6.94 36.34L37.9 36.34L37.9 42.15L6.94 42.15Z`,
  B: `M22.39 4.42C32.07 11.19 34.49 20.38 29.65 27.64L25.3 27.64L31.1 15.54L27.72 13.61L20.94 27.64L15.14 27.64C10.3 20.38 12.72 11.19 22.39 4.42ZM13.69 29.09L31.1 29.09L34 34.89L10.78 34.89L13.69 29.09ZM6.91 36.34L37.87 36.34L37.87 42.15L6.91 42.15Z`,
  N: `M22.36 4.9L27.69 8.77C35.91 13.12 37.84 23.77 36.88 34.89L12.69 34.89C13.17 29.57 19.95 27.64 21.4 22.32L15.11 26.67L8.34 25.22L5.92 19.9L14.62 11.67L22.36 4.9ZM6.88 36.34L37.84 36.34L37.84 42.15L6.88 42.15Z`,
  Q: `M6.01 10.22L14.71 17.96L22.45 4.9L30.19 17.96L38.9 10.22L32.61 27.64L12.3 27.64L6.01 10.22ZM13.75 29.09L31.16 29.09L34.06 34.89L10.84 34.89L13.75 29.09ZM6.97 36.34L37.93 36.34L37.93 42.15L6.97 42.15Z`,
  K: `M22.48 3.45L26.84 8.29L22.48 13.12L18.13 8.29L22.48 3.45ZM9.42 14.09L15.71 14.09L15.71 17.96L19.58 17.96L19.58 14.09L25.39 14.09L25.39 17.96L29.26 17.96L29.26 14.09L35.55 14.09L32.16 27.64L12.81 27.64L9.42 14.09ZM13.78 29.09L31.19 29.09L34.09 34.89L10.87 34.89L13.78 29.09ZM7 36.34L37.96 36.34L37.96 42.15L7 42.15Z`,
};
const DETAILS = { N: `<circle cx="20.4" cy="14.1" r="1.55"/>` };
const RUX_MARK = `M0 0L16 0L16 14.4L24 14.4L24 0L40 0L40 14.4L48 14.4L48 0L64 0L64 25.6L56 25.6L56 52.8L64 52.8L64 64L0 64L0 52.8L8 52.8L8 25.6L0 25.6L0 0Z`;
const RUX_CUT = `M39.6 34.8a7.6 7.6 0 1 1-15.2 0a7.6 7.6 0 1 1 15.2 0ZM28.8 40L35.2 40C35.2 51.2 38.4 57.6 44 64L20 64C25.6 57.6 28.8 51.2 28.8 40ZM23.2 42L40.8 42L40.8 46L23.2 46Z`;
const RUX_WORD = `M0 0L30 0L30 24.5L23.5 24.5L31 40L20 40L12.75 24.5L9.5 24.5L9.5 40L0 40L0 0ZM9.5 8.5L9.5 16L20.5 16L20.5 8.5L9.5 8.5ZM38 0L47.5 0L47.5 31.5L59.5 31.5L59.5 0L69 0L69 40L38 40L38 0ZM74.5 0L85.75 0L93 13L100.25 0L111.5 0L99.25 20L111.5 40L100.25 40L93 27L85.75 40L74.5 40L86.75 20L74.5 0Z`;
document.body.insertAdjacentHTML("afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <mask id="rux-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/><path d="${RUX_CUT}" fill="#000"/></mask>
    <symbol id="rux-mark" viewBox="0 0 64 64"><path d="${RUX_MARK}" fill="currentColor" mask="url(#rux-cut)"/></symbol>
    <symbol id="rux-word" viewBox="0 0 111.5 40"><path d="${RUX_WORD}" fill="currentColor" fill-rule="evenodd"/></symbol>
    ${Object.entries(SHAPES).map(([k, d]) =>
    `<symbol id="p-${k}" viewBox="0 0 45 45"><path d="${d}" style="fill:var(--pf);stroke:var(--ps);stroke-width:1.1;stroke-linejoin:round"/><g style="fill:var(--pd)">${DETAILS[k] || ""}</g></symbol>`).join("")}</defs></svg>`);
const markSVG = (cls = "") => `<svg class="mark ${cls}" viewBox="0 0 64 64" aria-hidden="true"><use href="#rux-mark"/></svg>`;
const pieceSVG = p => `<svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p-${p[1]}"/></svg>`;

const OPENINGS = [
  ["e4 e5 Nf3 Nc6 Bb5", "Ispan partiyasi · Yopiq"],
  ["e4 e5 Nf3 Nc6 Bc4", "Italyan partiyasi"],
  ["e4 e5 Nf3 Nc6", "Ruy / Shotland tizimi"],
  ["e4 e5 Nf3", "Shoh gambiti · Nf3"],
  ["e4 e5", "Ochiq o'yin"],
  ["e4 c5", "Sitsiliya himoyasi"],
  ["e4 e6", "Fransuz himoyasi"],
  ["e4 c6", "Karo-Kann himoyasi"],
  ["e4", "Shoh piyodasi ochilishi"],
  ["d4 d5 c4", "Ferz gambiti"],
  ["d4 Nf6", "Hind himoyasi"],
  ["d4 d5", "Ferz piyodasi o'yini"],
  ["d4", "Ferz piyodasi ochilishi"],
  ["c4", "Ingliz ochilishi"],
  ["Nf3", "Reti ochilishi"],
];

const BOT_LINES = ["Yaxshi yurish!", "Hmm, qiziq...", "Ehtiyot bo'ling 😉", "Yaxshi o'yin!", "Vaqt ketmoqda ⏱", "Bu kutilmagan edi."];

const G = {};
let tickTimer = null, toastTimer = null;

// ---------- yordamchi ----------
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
}
function show(view) {
  $$(".view").forEach(v => v.classList.add("hidden"));
  $("#" + view).classList.remove("hidden");
  if (view === "lobby") { stopTick(); renderRecent(); refreshProfileUI(); }
}
const fmt = ms => {
  if (ms > 0 && ms < 10000) return "00:0" + (ms / 1000).toFixed(1);
  const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };

// ---------- taxta chizish ----------
function drawBoard(el, st, opts = {}) {
  const { flipped = false, sel = -1, targets = [], last = null, onClick = null, hint = -1 } = opts;
  el.innerHTML = "";
  const chkSq = st && inCheck(st) ? kingSq(st.b, st.turn) : -1;
  for (let i = 0; i < 64; i++) {
    const s = flipped ? 63 - i : i;
    const r = s >> 3, f = s & 7;
    const d = document.createElement("div");
    d.className = "sq " + ((r + f) % 2 ? "dark" : "light");
    d.dataset.s = s;
    if (last && (s === last.from || s === last.to)) d.classList.add("last");
    if (s === sel) d.classList.add("sel");
    if (s === hint) d.classList.add("hint");
    if (s === chkSq) d.classList.add("check");
    const p = st.b[s];
    if (p) { const sp = document.createElement("span"); sp.className = "pc " + p[0]; sp.innerHTML = pieceSVG(p); d.appendChild(sp); }
    const tg = targets.find(m => m.to === s);
    if (tg) { const dot = document.createElement("i"); dot.className = p || tg.ep ? "ring" : "dot"; d.appendChild(dot); }
    if (!opts.mini) {
      if (f === (flipped ? 7 : 0)) { const n = document.createElement("b"); n.className = "rk"; n.textContent = 8 - r; d.appendChild(n); }
      if (r === (flipped ? 0 : 7)) { const n = document.createElement("b"); n.className = "fl"; n.textContent = FILES[f]; d.appendChild(n); }
    }
    if (onClick) d.onclick = () => onClick(s);
    el.appendChild(d);
  }
}

// ---------- o'yinni boshlash ----------
const LEVELS = {
  oddiy:  { label: "Oddiy",   rating: 1200, depth: 1, noise: 120, desc: "Yangi boshlovchilar uchun" },
  orta:   { label: "O'rtacha", rating: 1650, depth: 2, noise: 25,  desc: "Teng kuchli rakib" },
  pro:    { label: "Pro",     rating: 2100, depth: 3, noise: 0,   desc: "Qiyin, puxta hisoblaydi" },
};

function askLevel(opts) {
  openModal(`<h3 class="display">Darajani tanlang</h3><p class="muted">Kompyuter qanchalik kuchli bo'lsin?</p>
    <div class="levels">${Object.entries(LEVELS).map(([k, l]) => `<button class="level" data-l="${k}"><b>${l.label}</b><small>${l.desc}</small><em>${l.rating}</em></button>`).join("")}</div>
    <button class="btn ghost" id="lvl-cancel">Bekor qilish</button>`);
  $$("#modal-box [data-l]").forEach(b => b.onclick = () => askTime({ ...opts, level: b.dataset.l }));
  $("#lvl-cancel").onclick = closeModal;
}

const TIMES = [1, 3, 5, 10, 15, 30];
const timeName = m => (m < 3 ? "Bullet" : m <= 5 ? "Blitz" : m <= 15 ? "Rapid" : "Klassik");
function askTime(opts) {
  openModal(`<h3 class="display">Vaqtni tanlang</h3><p class="muted">Har bir o'yinchiga necha daqiqa</p>
    <div class="times">${TIMES.map((m, k) => `<button class="time${m === opts.minutes ? " on" : ""}" data-k="${k}"><b>${m} daqiqa</b><small>${timeName(m)}</small></button>`).join("")}</div>
    <div class="btn-row center"><button class="btn ghost" id="time-back">← Orqaga</button></div>`);
  $$("#modal-box [data-k]").forEach(b => b.onclick = () => {
    const m = TIMES[+b.dataset.k];
    closeModal();
    newGame({ ...opts, minutes: m, inc: 0, name: timeName(m) });
  });
  $("#time-back").onclick = () => askLevel(opts);
}

function newGame({ mode = "ai", minutes = 5, inc = 3, name = "Blitz", fen = START_FEN, puzzle = false, level = "orta", pz = null } = {}) {
  clearInterval(tickTimer);
  leaveReview();
  const st = parseFEN(fen);
  const me = puzzle ? st.turn : mode === "ai" ? (Math.random() < 0.5 ? "w" : "b") : "w"; // tasodifiy rang
  Object.assign(G, {
    st, mode, name, minutes, inc, puzzle, level, pz, hint: -1,
    hist: [], sel: -1, targets: [], last: null, over: false,
    me, flipped: me === "b", tab: "moves", pending: null,
    clocks: { w: minutes * 60000, b: minutes * 60000 },
    lastTick: Date.now(),
  });
  $("#g-title").textContent = puzzle ? `Masala ${pz.idx + 1}/${PUZZLES[pz.level].length} · ${LEVELS[pz.level].label}` : `${name} · ${minutes} daqiqa`;
  $("#g-sub").textContent = puzzle ? `${pz.n} YURISHDA MAT · ${me === "w" ? "OQ" : "QORA"} YURADI` : mode === "pvp" ? "DO'ST BILAN O'YIN" : `KOMPYUTERGA QARSHI · ${LEVELS[level].label.toUpperCase()}`;
  const opp = mode === "pvp" ? ["DO", "Do'st", "● mehmon"] : puzzle ? ["♟", "Masala", "● mat qiling"] : ["AK", "Alisher K.", "● " + LEVELS[level].rating];
  $("#top-av").textContent = opp[0]; $("#top-name").textContent = opp[1]; $("#top-rt").textContent = opp[2];
  const prof = getProfile();
  $("#bot-name").textContent = prof.name; $("#bot-av").textContent = initials(prof.name);
  $("#bot-rt").textContent = (me === "w" ? "○ " : "● ") + prof.rating + (mode === "ai" && !puzzle ? (me === "w" ? " · Oq" : " · Qora") : "");
  $("#clock-top").style.visibility = $("#clock-bot").style.visibility = puzzle ? "hidden" : "visible";
  $$(".tc").forEach(e => { e.textContent = `⏱ ${minutes} daqiqa`; e.style.visibility = puzzle ? "hidden" : "visible"; });
  $("#a-resign").innerHTML = puzzle ? "<i>↻</i>Qayta" : "<i>⚑</i>Taslim";
  $("#a-draw").innerHTML = puzzle ? "<i>✦</i>Maslahat" : "<i>½</i>Durang";
  $("#msgs").innerHTML = "";
  if (!puzzle) { addMsg("them", "ALISHER K.", "Omad tilayman, yaxshi o'yin!"); addMsg("me", prof.name.toUpperCase(), "Rahmat, sizga ham!"); }
  setTab("moves");
  show("game");
  render();
  if (!puzzle) startTick();
  if (mode === "ai" && !puzzle) {
    toast(me === "w" ? "Siz OQ bilan o'ynaysiz — birinchi yurish sizniki" : "Siz QORA bilan o'ynaysiz — rakib boshlaydi");
    if (me === "b") setTimeout(aiMove, 900);
  }
}

function startTick() {
  G.lastTick = Date.now();
  tickTimer = setInterval(() => {
    if (G.over) return;
    const now = Date.now(), dt = now - G.lastTick;
    G.lastTick = now;
    G.clocks[G.st.turn] -= dt;
    if (G.clocks[G.st.turn] <= 0) {
      G.clocks[G.st.turn] = 0;
      finish(G.st.turn === "w" ? "Vaqt tugadi — qora g'alaba qozondi" : "Vaqt tugadi — oq g'alaba qozondi", G.st.turn === G.me ? "lose" : "win");
    }
    renderClocks();
  }, 100);
}
function stopTick() { clearInterval(tickTimer); }

// ---------- render ----------
function render() {
  const top = G.flipped ? G.me : (G.me === "w" ? "b" : "w");
  drawBoard($("#board"), G.st, { flipped: G.flipped, sel: G.sel, targets: G.targets, last: G.last, onClick, hint: G.hint });
  renderClocks();
  renderMoves();
  renderEval();
  $("#opening").textContent = openingName();
  $("#a-undo").disabled = G.hist.length === 0 || G.over || G.puzzle;
  if (G.tab === "analysis") renderAnalysis();
}
function renderClocks() {
  const topC = G.flipped ? "w" : "b", botC = G.flipped ? "b" : "w";
  $("#clock-top").textContent = fmt(G.clocks[topC]);
  $("#clock-bot").textContent = fmt(G.clocks[botC]);
  $("#clock-top").classList.toggle("active", !G.over && G.st.turn === topC);
  $("#clock-bot").classList.toggle("active", !G.over && G.st.turn === botC);
  $("#clock-top").classList.toggle("low", G.clocks[topC] < 30000);
  $("#clock-bot").classList.toggle("low", G.clocks[botC] < 30000);
}
function renderMoves() {
  const el = $("#movelist");
  const list = G.review ? G.full : G.hist; // qayta ko'rishda barcha yurishlar ko'rinadi
  let html = "";
  for (let i = 0; i < list.length; i += 2) {
    const a = list[i], b = list[i + 1];
    const cur = n => (n === G.hist.length - 1 ? " cur" : "");
    html += `<span class="n">${i / 2 + 1}.</span><span class="mv${cur(i)}" data-ply="${i + 1}">${a.san}</span><span class="mv${b ? cur(i + 1) : ""}"${b ? ` data-ply="${i + 2}"` : ""}>${b ? b.san : ""}</span>`;
  }
  el.innerHTML = html || `<p class="muted empty">Hali yurish qilinmadi. Oq boshlaydi.</p>`;
  if (!G.review) el.scrollTop = el.scrollHeight;
  else if (!G.hist.length) el.scrollTop = 0;
  else el.querySelector(".cur")?.scrollIntoView({ block: "nearest" });
}
function renderEval() {
  const cp = evaluate(G.st);
  const pct = 50 + 50 * Math.tanh(cp / 500);
  $("#evalfill").style.height = pct + "%";
}
function openingName() {
  const line = G.hist.map(h => h.san.replace(/[+#]/g, "")).join(" ");
  if (!line) return "Boshlang'ich holat";
  for (const [seq, name] of OPENINGS) if (line === seq || line.startsWith(seq + " ")) return name;
  return G.hist.length > 12 ? "O'rta o'yin" : "Noma'lum ochilish";
}
function renderAnalysis() {
  const cp = evaluate(G.st);
  let mat = { w: 0, b: 0 };
  G.st.b.forEach(p => { if (p && p[1] !== "K") mat[p[0]] += VAL[p[1]] / 100; });
  let hint = "—";
  if (!G.over || G.review) { const bm = bestMove(G.st, 2); if (bm.move) hint = san(G.st, bm.move); }
  $("#analysis").innerHTML = `
    <div class="stat"><small>Baho</small><b>${cp >= 0 ? "+" : ""}${(cp / 100).toFixed(1)}</b></div>
    <div class="stat"><small>Material (oq / qora)</small><b>${mat.w} / ${mat.b}</b></div>
    <div class="stat"><small>Eng yaxshi yurish</small><b>${hint}</b></div>
    <div class="stat"><small>Yurishlar soni</small><b>${G.hist.length}</b></div>`;
}
function setTab(t) {
  G.tab = t;
  $$(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === t));
  $("#pane-moves").classList.toggle("hidden", t === "chat" ? false : t !== "moves");
  $("#pane-analysis").classList.toggle("hidden", t !== "analysis");
  $("#chat").classList.toggle("hidden", false);
  if (t === "chat") { $("#pane-moves").classList.add("hidden"); $("#chat").classList.add("big"); } else $("#chat").classList.remove("big");
  if (t === "analysis") renderAnalysis();
}

// ---------- o'yin mantiqi ----------
function humanTurn() { return !G.over && (G.mode === "pvp" || G.st.turn === G.me); }

function onClick(s) {
  if (!humanTurn() || G.pending) return;
  const p = G.st.b[s];
  if (p && p[0] === G.st.turn) {
    G.sel = s;
    G.targets = legal(G.st).filter(m => m.from === s);
    return render();
  }
  if (G.sel >= 0) {
    const ms = G.targets.filter(m => m.to === s);
    if (ms.length) {
      if (ms[0].promo) return askPromo(ms);
      play(ms[0]);
      return;
    }
  }
  G.sel = -1; G.targets = [];
  render();
}

function askPromo(ms) {
  G.pending = ms;
  const color = G.st.turn;
  openModal(`<h3 class="display">Piyodani almashtiring</h3><div class="promo">${["Q", "R", "B", "N"].map(t => `<button data-p="${t}"><span class="pc ${color}">${pieceSVG(color + t)}</span></button>`).join("")}</div>`);
  $$("#modal-box [data-p]").forEach(b => b.onclick = () => {
    const m = ms.find(x => x.promo === b.dataset.p);
    G.pending = null; closeModal(); play(m);
  });
}

function play(m) {
  const before = G.st, mover = before.turn;
  if (G.puzzle && mover === G.me) { // yurish mat tomon olib borishini tekshiramiz
    const after = apply(before, m);
    const ok = status(after) === "mate" || (G.pz.left > 1 && defLoses(after, G.pz.left));
    if (!ok) {
      G.sel = -1; G.targets = []; render();
      $("#board").animate([{ transform: "translateX(0)" }, { transform: "translateX(-9px)" }, { transform: "translateX(9px)" }, { transform: "translateX(-6px)" }, { transform: "translateX(0)" }], { duration: 320 });
      return toast("Noto'g'ri yurish — yana urinib ko'ring");
    }
  }
  const notation = san(before, m);
  G.hist.push({ san: notation, m, before, clocks: { ...G.clocks } });
  if (!G.puzzle) G.clocks[mover] += G.inc * 1000;
  G.st = apply(before, m);
  G.last = m; G.sel = -1; G.targets = [];
  const stt = status(G.st);
  render();
  animateMove(m, G.st.captured, mover);

  if (G.puzzle) {
    G.hint = -1;
    if (stt === "mate") return solved();
    if (mover === G.me) { // rakib eng yaxshi himoya bilan javob beradi
      G.pz.left--;
      setTimeout(() => { const r = bestMove(G.st, 2, 0).move; if (r) play(r); }, 600);
    }
    return;
  }
  if (stt === "mate") return finish(mover === "w" ? "Mat! Oq g'alaba qozondi" : "Mat! Qora g'alaba qozondi", mover === G.me || G.mode === "pvp" ? "win" : "lose");
  if (stt === "stalemate") return finish("Pat — durang", "draw");
  if (stt === "insufficient") return finish("Material yetarli emas — durang", "draw");
  if (G.mode === "ai" && G.st.turn !== G.me) setTimeout(aiMove, 450);
}

// ---------- animatsiyalar ----------
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || !getSettings().anim;

function animateMove(m, captured, mover) {
  if (reduceMotion()) return;
  const b = $("#board");
  const q = s => b.querySelector(`[data-s="${s}"]`);
  const slide = (from, to, ms = 320) => {
    const a = q(from), c = q(to);
    const pc = c && c.querySelector(".pc");
    if (!a || !pc) return;
    const ra = a.getBoundingClientRect(), rc = c.getBoundingClientRect();
    pc.animate(
      [{ transform: `translate(${ra.left - rc.left}px,${ra.top - rc.top}px) scale(1.18)`, zIndex: 9 },
       { transform: "translate(0,0) scale(1)", zIndex: 9 }],
      { duration: ms, easing: "cubic-bezier(.22,.9,.28,1)" });
  };
  slide(m.from, m.to);
  if (m.castle) { const row = mover === "w" ? 56 : 0; m.castle === "K" ? slide(row + 7, row + 5) : slide(row, row + 3); }
  if (captured) {
    const at = m.ep ? m.to + (mover === "w" ? 8 : -8) : m.to;
    const sq = q(at);
    if (sq) {
      const g = document.createElement("span");
      g.className = "pc ghost " + captured[0];
      g.innerHTML = pieceSVG(captured);
      sq.appendChild(g);
      g.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.6) rotate(18deg)" }], { duration: 420, easing: "ease-out" }).onfinish = () => g.remove();
    }
  }
}

function confetti() {
  if (reduceMotion()) return;
  const wrap = document.createElement("div");
  wrap.className = "confetti";
    for (let i = 0; i < 46; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.width = s.style.height = 9 + Math.random() * 14 + "px";
    s.style.animationDuration = 2.2 + Math.random() * 2 + "s";
    s.style.animationDelay = Math.random() * 0.8 + "s";
    s.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 5200);
}

function aiMove() {
  if (G.over || G.st.turn === G.me) return;
  const L = LEVELS[G.level];
  const { move } = bestMove(G.st, L.depth, L.noise);
  if (move) play(move);
}

function finish(text, kind) {
  if (G.over) return;
  G.over = true; stopTick(); render();
  if (kind === "win") confetti();
  const title = kind === "win" ? "G'alaba" : kind === "lose" ? "Bu partiya ketdi" : "Durang";
  let ratingLine = "";
  if (G.mode === "ai" && !G.puzzle) {
    const delta = recordGame(kind, text);
    ratingLine = `<p class="delta ${delta >= 0 ? "up" : "down"}">Reyting ${delta >= 0 ? "+" : "−"}${Math.abs(delta)} → <b>${getProfile().rating}</b></p>`;
  }
  openModal(`<span class="trophy ${kind}">${kind === "draw" ? "½" : markSVG()}</span><h3 class="display">${title}</h3><p class="muted">${text}</p>${ratingLine}
    <div class="btn-row center"><button class="btn primary" id="m-again">Yangi o'yin</button><button class="btn ghost" id="m-lobby">Lobbiga</button></div>`);
  $("#m-again").onclick = () => { closeModal(); startFrom(G); };
  $("#m-lobby").onclick = () => { closeModal(); show("lobby"); };
}
function startFrom(g) {
  if (g.puzzle) return startPuzzle(g.pz.level, g.pz.idx);
  if (g.mode === "ai") return askLevel({ mode: "ai", minutes: g.minutes, inc: g.inc, name: g.name });
  newGame({ mode: g.mode, minutes: g.minutes, inc: g.inc, name: g.name });
}
// ---------- masalalar ----------
const LEVEL_KEYS = ["oddiy", "orta", "pro"];
const solvedMap = () => { try { return JSON.parse(localStorage.getItem("shaxmat.solved")) || {}; } catch { return {}; } };
const isSolved = (lv, i) => (solvedMap()[lv] || []).includes(i);
function markSolved(lv, i) {
  const m = solvedMap();
  m[lv] = [...new Set([...(m[lv] || []), i])];
  localStorage.setItem("shaxmat.solved", JSON.stringify(m));
}

function startPuzzle(level = dailyPuzzle().level, idx = dailyPuzzle().idx) {
  const p = PUZZLES[level] && PUZZLES[level][idx];
  if (!p) return toast("Masala topilmadi");
  newGame({ mode: "ai", minutes: 0, inc: 0, name: "Masala", fen: p.fen, puzzle: true, pz: { level, idx, n: p.n, left: p.n } });
}

function dailyPuzzle() {
  const day = Math.floor(Date.now() / 86400000);
  const lv = PUZZLES.orta.length ? "orta" : "oddiy";
  return { level: lv, idx: day % PUZZLES[lv].length };
}

function solved() {
  G.over = true;
  const { level, idx } = G.pz;
  markSolved(level, idx);
  confetti();
  const hasNext = idx + 1 < PUZZLES[level].length;
  const count = (solvedMap()[level] || []).length;
  openModal(`<span class="trophy win">${markSVG()}</span><h3 class="display">Masala yechildi!</h3>
    <p class="muted">${LEVELS[level].label} daraja · ${count}/${PUZZLES[level].length} masala yechildi</p>
    <div class="btn-row center">${hasNext ? `<button class="btn primary" id="m-next">Keyingi masala →</button>` : ""}<button class="btn ghost" id="m-list">Masalalar</button></div>`);
  if (hasNext) $("#m-next").onclick = () => { closeModal(); startPuzzle(level, idx + 1); };
  $("#m-list").onclick = () => { closeModal(); showPuzzles(level); };
}

let pzLevel = "oddiy";
function showPuzzles(level) {
  if (level) pzLevel = level;
  show("puzzles");
  const total = LEVEL_KEYS.reduce((a, k) => a + PUZZLES[k].length, 0);
  const done = LEVEL_KEYS.reduce((a, k) => a + (solvedMap()[k] || []).filter(i => i < PUZZLES[k].length).length, 0);
  $("#pz-total").innerHTML = `<b>${done}</b><small>/ ${total} yechildi</small>`;
  $("#pz-tabs").innerHTML = LEVEL_KEYS.map(k => {
    const n = (solvedMap()[k] || []).filter(i => i < PUZZLES[k].length).length;
    return `<button class="pz-tab${k === pzLevel ? " active" : ""}" data-pl="${k}"><b>${LEVELS[k].label}</b><small>${n}/${PUZZLES[k].length}</small></button>`;
  }).join("");
  $$("#pz-tabs [data-pl]").forEach(b => b.onclick = () => showPuzzles(b.dataset.pl));
  const grid = $("#pz-grid");
  grid.innerHTML = "";
  PUZZLES[pzLevel].forEach((p, i) => {
    const st = parseFEN(p.fen);
    const card = document.createElement("button");
    card.className = "pz-card" + (isSolved(pzLevel, i) ? " done" : "");
    card.style.animationDelay = i * 25 + "ms";
    card.innerHTML = `<div class="board mini"></div><div class="pz-meta"><b>№ ${i + 1}</b><small>${p.n} yurishda mat · ${st.turn === "w" ? "Oq" : "Qora"}</small></div><span class="pz-check">✓</span>`;
    drawBoard(card.querySelector(".board"), st, { mini: true, flipped: st.turn === "b" });
    card.onclick = () => startPuzzle(pzLevel, i);
    grid.appendChild(card);
  });
}

// ---------- profil ----------
const PROFILE_KEY = "shaxmat.profile";
const TITLES = [[0, "Boshlovchi"], [1000, "Havaskor"], [1400, "Klub o'yinchisi"], [1800, "Kuchli o'yinchi"], [2200, "Usta"], [2500, "Grossmeyster"]];
const defProfile = () => ({ name: "Siz", rating: 1888, games: [], ratings: [1888] });
function getProfile() {
  try { return { ...defProfile(), ...(JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}) }; } catch { return defProfile(); }
}
const saveProfile = p => localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
const initials = n => { const w = n.trim().split(/\s+/); return ((w.length > 1 ? w[0][0] + w[1][0] : n.trim().slice(0, 2)) || "?").toUpperCase(); };
const RES = { win: ["G'alaba", "win"], lose: ["Mag'lubiyat", "lose"], draw: ["Durang", "draw"] };

function recordGame(res, text) {
  const p = getProfile(), L = LEVELS[G.level];
  const S = { win: 1, draw: 0.5, lose: 0 }[res];
  const E = 1 / (1 + Math.pow(10, (L.rating - p.rating) / 400));
  const delta = Math.round(32 * (S - E));
  p.rating += delta;
  p.ratings = [...p.ratings, p.rating].slice(-60);
  p.games = [...p.games, { ts: Date.now(), res, level: G.level, color: G.me, minutes: G.minutes, plies: G.hist.length, delta, text, moves: G.hist.map(h => h.m) }].slice(-200);
  saveProfile(p);
  refreshProfileUI();
  return delta;
}

function refreshProfileUI() {
  const p = getProfile();
  $$(".me-card small").forEach(e => (e.textContent = "Reyting " + p.rating));
  $$(".me-name").forEach(e => (e.textContent = p.name));
  $$(".me-av").forEach(e => (e.textContent = initials(p.name)));
  $$(".my-rating").forEach(e => (e.textContent = p.rating));
  // bosh sahifa statistikasi
  if ($("#hs-rating")) {
    const g = p.games;
    let cur = 0;
    for (let i = g.length - 1; i >= 0 && g[i].res === "win"; i--) cur++;
    const puz = LEVEL_KEYS.reduce((a, k) => a + (solvedMap()[k] || []).filter(i => i < PUZZLES[k].length).length, 0);
    $("#hs-rating").textContent = p.rating;
    $("#hs-wins").textContent = g.filter(x => x.res === "win").length;
    $("#hs-streak").textContent = cur;
    $("#hs-puz").textContent = puz;
  }
}

function renderRecent() {
  const g = getProfile().games.slice(-3).reverse();
  $("#recent-rows").innerHTML = g.length ? g.map(x => {
    const [label, cls] = RES[x.res];
    return `<div class="rrow" data-game="${x.ts}" title="O'yinni ko'rish"><span class="avatar">AK</span><b>Alisher K.</b><small>${timeName(x.minutes)} ${x.minutes} daqiqa · ${Math.ceil(x.plies / 2)} yurish · ${LEVELS[x.level].label}</small><em class="tag ${cls}">${label}</em><span class="${x.delta > 0 ? "pos" : x.delta < 0 ? "neg" : ""}">${x.delta > 0 ? "+" : x.delta < 0 ? "−" : ""}${Math.abs(x.delta)}</span></div>`;
  }).join("") : `<p class="muted empty-note">Hali o'yin o'ynalmagan. Birinchi o'yinni boshlang!</p>`;
}

function ratingChart(r) {
  if (r.length < 2) return `<p class="muted empty-note">Reyting grafigi birinchi o'yindan keyin paydo bo'ladi.</p>`;
  const W = 560, H = 150, pad = 18, min = Math.min(...r) - 10, max = Math.max(...r) + 10;
  const pts = r.map((v, i) => [pad + (i * (W - 2 * pad)) / (r.length - 1), H - pad - ((v - min) / (max - min)) * (H - 2 * pad)]);
  const line = pts.map(p => p.join(",")).join(" ");
  const area = `${pad},${H - pad} ${line} ${W - pad},${H - pad}`;
  const last = pts[pts.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" class="chart"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".4"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>
    <polygon points="${area}" fill="url(#cg)"/><polyline points="${line}" fill="none" style="stroke:var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" class="chart-line"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="5" style="fill:var(--accent)"/><text x="${pad}" y="12" style="fill:var(--muted)" font-size="11">${max - 10}</text><text x="${pad}" y="${H - 4}" style="fill:var(--muted)" font-size="11">${min + 10}</text></svg>`;
}

function showProfile() {
  show("profile");
  const p = getProfile(), g = p.games;
  const W = g.filter(x => x.res === "win").length, D = g.filter(x => x.res === "draw").length, L = g.filter(x => x.res === "lose").length;
  const pct = g.length ? Math.round((W / g.length) * 100) : 0;
  let best = 0, run = 0;
  g.forEach(x => { run = x.res === "win" ? run + 1 : 0; best = Math.max(best, run); });
  let cur = 0;
  for (let i = g.length - 1; i >= 0 && g[i].res === "win"; i--) cur++;
  const ti = TITLES.reduce((a, t, i) => (p.rating >= t[0] ? i : a), 0);
  const next = TITLES[ti + 1];
  const prog = next ? Math.round(((p.rating - TITLES[ti][0]) / (next[0] - TITLES[ti][0])) * 100) : 100;
  const solved = k => (solvedMap()[k] || []).filter(i => i < PUZZLES[k].length).length;
  const solvedAll = LEVEL_KEYS.reduce((a, k) => a + solved(k), 0);
  const C = 2 * Math.PI * 40;

  const levelRows = LEVEL_KEYS.map(k => {
    const x = g.filter(y => y.level === k), w = x.filter(y => y.res === "win").length, d = x.filter(y => y.res === "draw").length, l = x.length - w - d;
    return `<div class="lv-row"><div class="lv-name"><b>${LEVELS[k].label}</b><small>${x.length} o'yin</small></div>
      <div class="wdl">${x.length ? `<i class="w" style="flex:${w}" title="G'alaba ${w}"></i><i class="d" style="flex:${d}" title="Durang ${d}"></i><i class="l" style="flex:${l}" title="Mag'lubiyat ${l}"></i>` : `<i class="e" style="flex:1"></i>`}</div>
      <small class="lv-num">${w} / ${d} / ${l}</small></div>`;
  }).join("");
  const puzzleRows = LEVEL_KEYS.map(k => `<div class="lv-row"><div class="lv-name"><b>${LEVELS[k].label}</b><small>${solved(k)}/${PUZZLES[k].length}</small></div><div class="bar"><i style="width:${(solved(k) / PUZZLES[k].length) * 100}%"></i></div></div>`).join("");

  const wonBlack = g.some(x => x.res === "win" && x.color === "b");
  const badges = [
    ["♔", "Birinchi g'alaba", "Birinchi o'yinda g'alaba qozoning", W >= 1],
    ["♞", "Marafonchi", "10 ta o'yin o'ynang", g.length >= 10],
    ["⚡", "Hat-trick", "Ketma-ket 3 marta yuting", best >= 3],
    ["♚", "Qora jangchi", "Qora donalar bilan yuting", wonBlack],
    ["★", "Pro g'olibi", "Pro darajadagi rakibni yenging", g.some(x => x.res === "win" && x.level === "pro")],
    ["◈", "Masalachi", "10 ta masala yeching", solvedAll >= 10],
    ["♛", "Mat ustasi", "Oddiy masalalarning barchasini yeching", solved("oddiy") >= PUZZLES.oddiy.length],
    ["✦", "Daho", "Pro masalalarning barchasini yeching", solved("pro") >= PUZZLES.pro.length],
  ];
  const rows = g.slice(-8).reverse().map(x => {
    const [label, cls] = RES[x.res];
    return `<div class="gr" data-game="${x.ts}" title="O'yinni ko'rish"><span class="dot-c ${x.color}"></span><b>${LEVELS[x.level].label}</b><small>${x.minutes} daqiqa · ${Math.ceil(x.plies / 2)} yurish</small><em class="tag ${cls}">${label}</em><span class="${x.delta > 0 ? "pos" : x.delta < 0 ? "neg" : ""}">${x.delta > 0 ? "+" : x.delta < 0 ? "−" : ""}${Math.abs(x.delta)}</span></div>`;
  }).join("") || `<p class="muted empty-note">O'yinlar tarixi bo'sh.</p>`;

  $("#pf-main").innerHTML = `
    <section class="pf-hero">
      <span class="pf-avatar">${initials(p.name)}</span>
      <div class="pf-id">
        <span class="eyebrow">PROFIL</span>
        <form id="pf-form" class="pf-name"><input id="pf-name" value="${p.name.replace(/"/g, "&quot;")}" maxlength="14" aria-label="Ism"><button class="btn small">Saqlash</button></form>
        <div class="pf-title"><b>${TITLES[ti][1]}</b>${next ? `<small>Keyingi: ${next[1]} (${next[0]})</small>` : `<small>Eng yuqori unvon</small>`}</div>
        <div class="bar"><i style="width:${prog}%"></i></div>
      </div>
      <div class="pf-rating"><b>${p.rating}</b><small>REYTING</small></div>
    </section>
    <section class="pf-stats">
      <div class="stat-tile"><small>O'yinlar</small><b>${g.length}</b></div>
      <div class="stat-tile"><small>G'alabalar</small><b class="pos">${W}</b></div>
      <div class="stat-tile"><small>Duranglar</small><b>${D}</b></div>
      <div class="stat-tile"><small>Mag'lubiyatlar</small><b class="neg">${L}</b></div>
      <div class="stat-tile donut"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" class="ring-bg"/><circle cx="50" cy="50" r="40" class="ring-fg" stroke-dasharray="${(pct / 100) * C} ${C}"/></svg><div><b>${pct}%</b><small>g'alaba</small></div></div>
    </section>
    <section class="pf-grid">
      <div class="panel pf-wide"><h3 class="display">Reyting dinamikasi</h3>${ratingChart(p.ratings)}</div>
      <div class="panel"><h3 class="display">Ketma-ket g'alaba</h3><div class="streak"><div><b>${cur}</b><small>Hozirgi</small></div><div><b>${best}</b><small>Eng yaxshi</small></div></div>
        <h3 class="display" style="margin-top:16px">Masalalar</h3>${puzzleRows}</div>
      <div class="panel"><h3 class="display">Daraja bo'yicha natija</h3>${levelRows}<small class="muted">G'alaba / Durang / Mag'lubiyat</small></div>
      <div class="panel pf-wide"><h3 class="display">Yutuqlar</h3><div class="badges">${badges.map(b => `<div class="badge${b[3] ? " on" : ""}" title="${b[2]}"><span>${b[0]}</span><b>${b[1]}</b><small>${b[2]}</small></div>`).join("")}</div></div>
      <div class="panel pf-wide"><h3 class="display">So'nggi o'yinlar</h3>${rows}</div>
    </section>
    <button class="btn ghost pf-reset" id="pf-reset">Profil ma'lumotlarini tozalash</button>`;
  $("#pf-form").onsubmit = e => {
    e.preventDefault();
    const v = $("#pf-name").value.trim();
    if (!v) return toast("Ism bo'sh bo'lmasligi kerak");
    const pr = getProfile(); pr.name = v; saveProfile(pr); refreshProfileUI(); showProfile(); toast("Ism saqlandi");
  };
  $("#pf-reset").onclick = () => {
    if (!confirm("Reyting, o'yinlar tarixi va yechilgan masalalar o'chiriladi. Davom etasizmi?")) return;
    localStorage.removeItem(PROFILE_KEY); localStorage.removeItem("shaxmat.solved"); refreshProfileUI(); showProfile(); toast("Profil tozalandi");
  };
}

// ---------- o'yinlar tarixi va qayta ko'rish ----------
let replayTimer = null;
const fmtDate = ts => { const d = new Date(ts), p = n => String(n).padStart(2, "0"); return `${p(d.getDate())}.${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`; };

function showHistory() {
  const games = getProfile().games.slice().reverse();
  const rows = games.map(x => {
    const [label, cls] = RES[x.res];
    return `<div class="gr" data-game="${x.ts}"><span class="dot-c ${x.color}"></span><b>${LEVELS[x.level].label}</b><small>${fmtDate(x.ts)} · ${x.minutes} daqiqa · ${Math.ceil(x.plies / 2)} yurish</small><em class="tag ${cls}">${label}</em><span class="${x.delta > 0 ? "pos" : x.delta < 0 ? "neg" : ""}">${x.delta > 0 ? "+" : x.delta < 0 ? "−" : ""}${Math.abs(x.delta)}</span></div>`;
  }).join("") || `<p class="muted empty-note">Hali o'yin o'ynalmagan.</p>`;
  openModal(`<h3 class="display">O'yinlar tarixi</h3><p class="muted">Ko'rish uchun o'yinni bosing</p><div class="history">${rows}</div><button class="btn ghost" id="h-close">Yopish</button>`);
  $("#h-close").onclick = closeModal;
}

function reviewGame(ts) {
  const x = getProfile().games.find(g => g.ts === ts);
  if (!x) return;
  if (!x.moves || !x.moves.length) return toast("Bu o'yinning yurishlari saqlanmagan");
  closeModal();
  clearInterval(tickTimer);
  leaveReview();
  let st = parseFEN(START_FEN);
  const full = x.moves.map(m => {
    const before = st, notation = san(before, m);
    st = apply(before, m);
    return { san: notation, m, before, after: st };
  });
  const me = x.color;
  Object.assign(G, {
    review: true, full, start: parseFEN(START_FEN), st: parseFEN(START_FEN), mode: "review", puzzle: false,
    level: x.level, me, flipped: me === "b", hist: [], sel: -1, targets: [], last: null, hint: -1,
    over: true, pending: null, clocks: { w: 0, b: 0 },
  });
  const prof = getProfile();
  $("#g-title").textContent = `O'yinni ko'rish · ${fmtDate(x.ts)}`;
  $("#g-sub").textContent = `${x.minutes} DAQIQA · ${LEVELS[x.level].label.toUpperCase()}`;
  $("#top-av").textContent = "AK"; $("#top-name").textContent = "Alisher K."; $("#top-rt").textContent = "● " + LEVELS[x.level].rating;
  $("#bot-name").textContent = prof.name; $("#bot-av").textContent = initials(prof.name);
  $("#bot-rt").textContent = me === "w" ? "○ Oq" : "● Qora";
  $("#replay-info").textContent = `${RES[x.res][0]}${x.text ? " — " + x.text : ""}`;
  $("#game").classList.add("reviewing");
  setTab("moves");
  show("game");
  render();
}

// n — nechta yurish qilingan holat
function goPly(n) {
  if (!G.review) return;
  n = Math.max(0, Math.min(G.full.length, n));
  const forward = n === G.hist.length + 1;
  G.hist = G.full.slice(0, n);
  G.st = n ? G.full[n - 1].after : G.start;
  G.last = n ? G.full[n - 1].m : null;
  render();
  if (forward) animateMove(G.last, G.st.captured, G.full[n - 1].before.turn);
}
function stopReplay() {
  clearInterval(replayTimer); replayTimer = null;
  $("#r-play").innerHTML = "<i>▶︎</i>Ijro";
}
function toggleReplay() {
  if (replayTimer) return stopReplay();
  if (G.hist.length === G.full.length) goPly(0);
  $("#r-play").innerHTML = "<i>⏸︎</i>To'xtat";
  replayTimer = setInterval(() => {
    if (!G.review || $("#game").classList.contains("hidden") || G.hist.length >= G.full.length) return stopReplay();
    goPly(G.hist.length + 1);
  }, 900);
}
function leaveReview() {
  stopReplay();
  G.review = false;
  $("#game").classList.remove("reviewing");
}
$("#r-first").onclick = () => { stopReplay(); goPly(0); };
$("#r-prev").onclick = () => { stopReplay(); goPly(G.hist.length - 1); };
$("#r-next").onclick = () => { stopReplay(); goPly(G.hist.length + 1); };
$("#r-last").onclick = () => { stopReplay(); goPly(G.full.length); };
$("#r-play").onclick = toggleReplay;
$("#r-flip").onclick = () => { G.flipped = !G.flipped; render(); };
$("#btn-history").onclick = showHistory;
$("#movelist").onclick = e => { const p = e.target.closest("[data-ply]"); if (p && G.review) { stopReplay(); goPly(+p.dataset.ply); } };
document.addEventListener("click", e => { const row = e.target.closest("[data-game]"); if (row) reviewGame(+row.dataset.game); });
document.addEventListener("keydown", e => {
  if (!G.review || $("#game").classList.contains("hidden") || e.target.tagName === "INPUT") return;
  if (e.key === "ArrowLeft") { stopReplay(); goPly(G.hist.length - 1); }
  else if (e.key === "ArrowRight") { stopReplay(); goPly(G.hist.length + 1); }
  else if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); toggleReplay(); }
});

// ---------- sozlamalar ----------
const BOARDS = {
  rux:      { n: "Rux",      l: "#F2E3DF", d: "#B9727F" },
  klassik:  { n: "Klassik",  l: "#f0dfb8", d: "#a07850" },
  yashil:   { n: "Yashil",   l: "#eeeed2", d: "#769656" },
  okean:    { n: "Okean",    l: "#dee3e6", d: "#7f9cb0" },
  binafsha: { n: "Binafsha", l: "#ece4f3", d: "#8e75b2" },
  grafit:   { n: "Grafit",   l: "#dcdcdc", d: "#666b73" },
  yoqut:    { n: "Yoqut",    l: "#f4ddd0", d: "#b4574b" },
};
const PIECE_SETS = {
  rux:     { n: "Rux",     wf: "#F3EFEA", ws: "#1F0A12", wd: "#1F0A12", bf: "#1F0A12", bs: "#F3EFEA", bd: "#F3EFEA" },
  klassik: { n: "Oq-qora", wf: "#fdfaf2", ws: "#16130d", wd: "#16130d", bf: "#1b1916", bs: "#000000", bd: "#f0e8d4" },
  oltin:   { n: "Oltin",   wf: "#f7e4a0", ws: "#4d3a07", wd: "#4d3a07", bf: "#2b2112", bs: "#120c02", bd: "#e5bf4a" },
  muz:     { n: "Muz",     wf: "#eaf5ff", ws: "#0b2a4a", wd: "#0b2a4a", bf: "#16314f", bs: "#04101e", bd: "#a9d6ff" },
  qizil:   { n: "Yoqut",   wf: "#fff1ee", ws: "#5a1410", wd: "#5a1410", bf: "#5a1a16", bs: "#240705", bd: "#ffb9ad" },
};
const SET_KEY = "shaxmat.settings";
const defSettings = () => ({ v: 2, board: "rux", pieces: "rux", coords: true, anim: true, hints: true });
function getSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SET_KEY)) || {};
    // brend yangilanishi: eski standart ("klassik") tanlovni Rux'ga o'tkazamiz
    if (saved.v !== 2) { if (saved.board === "klassik") delete saved.board; if (saved.pieces === "klassik") delete saved.pieces; }
    return { ...defSettings(), ...saved };
  } catch { return defSettings(); }
}
function setThemeVars(el, b, ps) {
  el.style.setProperty("--light", b.l); el.style.setProperty("--dark", b.d);
  for (const k of ["wf", "ws", "wd", "bf", "bs", "bd"]) el.style.setProperty("--" + k, ps[k]);
}
function applySettings() {
  const s = getSettings();
  setThemeVars(document.documentElement, BOARDS[s.board] || BOARDS.rux, PIECE_SETS[s.pieces] || PIECE_SETS.rux);
  document.body.classList.toggle("no-coords", !s.coords);
  document.body.classList.toggle("no-anim", !s.anim);
  document.body.classList.toggle("no-hints", !s.hints);
}
function updateSetting(key, val) {
  const s = getSettings(); s[key] = val;
  localStorage.setItem(SET_KEY, JSON.stringify(s));
  applySettings();
}

function showSettings() {
  show("settings");
  const s = getSettings();
  const swatch = (b, ps) => { // mini taxta namunasi
    return `<div class="board mini sw" style="--light:${b.l};--dark:${b.d}"></div>`;
  };
  $("#st-main").innerHTML = `
    <header class="pz-head"><div><span class="eyebrow">SOZLAMALAR</span><h1 class="display">Ko'rinish va o'yin</h1><p class="muted">Taxta va donalar dizaynini o'zingizga moslang. O'zgarishlar darhol saqlanadi.</p></div></header>
    <div class="st-layout">
      <div class="st-options">
        <div class="panel"><h3 class="display">Taxta dizayni</h3>
          <div class="opt-grid" id="opt-board">${Object.entries(BOARDS).map(([k, b]) => `<button class="opt${k === s.board ? " on" : ""}" data-k="${k}">${swatch(b)}<b>${b.n}</b><span class="tick">✓</span></button>`).join("")}</div></div>
        <div class="panel"><h3 class="display">Donalar rangi</h3>
          <div class="opt-grid four" id="opt-pieces">${Object.entries(PIECE_SETS).map(([k, p]) => `<button class="opt${k === s.pieces ? " on" : ""}" data-k="${k}"><div class="pset" style="--wf:${p.wf};--ws:${p.ws};--wd:${p.wd};--bf:${p.bf};--bs:${p.bs};--bd:${p.bd};background:${BOARDS[s.board].d}"><span class="pc w">${pieceSVG("wN")}</span><span class="pc b">${pieceSVG("bQ")}</span></div><b>${p.n}</b><span class="tick">✓</span></button>`).join("")}</div></div>
        <div class="panel"><h3 class="display">Qo'shimcha</h3>
          ${[["coords", "Koordinatalarni ko'rsatish", "Taxta chetida harf va raqamlar"], ["hints", "Yurish ko'rsatkichlari", "Tanlangan donaning mumkin bo'lgan yurishlari"], ["anim", "Animatsiyalar", "Dona sirpanishi va sahifa effektlari"]].map(([k, t, d]) =>
            `<label class="switch-row"><div><b>${t}</b><small>${d}</small></div><span class="switch"><input type="checkbox" data-sw="${k}" ${s[k] ? "checked" : ""}><i></i></span></label>`).join("")}
        </div>
        <button class="btn ghost" id="st-reset">Standart holatga qaytarish</button>
      </div>
      <div class="st-preview panel"><h3 class="display">Ko'rinish</h3><div class="board" id="st-board"></div><small class="muted">Namuna: ot yurishlari ko'rsatilgan</small></div>
    </div>`;
  const drawPreview = () => {
    const st = parseFEN("r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1");
    const from = sqIdx("f3");
    drawBoard($("#st-board"), st, { sel: from, targets: legal(st).filter(m => m.from === from), last: { from: sqIdx("f1"), to: sqIdx("c4") } });
  };
  drawPreview();
  $$("#opt-board .opt").forEach(b => b.onclick = () => { updateSetting("board", b.dataset.k); $$("#opt-board .opt").forEach(x => x.classList.toggle("on", x === b)); $$("#opt-pieces .pset").forEach(x => (x.style.background = BOARDS[b.dataset.k].d)); drawPreview(); });
  $$("#opt-pieces .opt").forEach(b => b.onclick = () => { updateSetting("pieces", b.dataset.k); $$("#opt-pieces .opt").forEach(x => x.classList.toggle("on", x === b)); drawPreview(); });
  $$("[data-sw]").forEach(c => c.onchange = () => { updateSetting(c.dataset.sw, c.checked); drawPreview(); });
  $("#st-reset").onclick = () => { localStorage.removeItem(SET_KEY); applySettings(); showSettings(); toast("Standart sozlamalar tiklandi"); };
}

// ---------- modal ----------
function openModal(html) { $("#modal-box").innerHTML = html; $("#modal").classList.remove("hidden"); }
function closeModal() { $("#modal").classList.add("hidden"); }

// ---------- chat ----------
function addMsg(who, name, text) {
  const d = document.createElement("div");
  d.className = "msg " + who;
  d.innerHTML = `<small>${name}</small><p></p>`;
  d.querySelector("p").textContent = text;
  $("#msgs").appendChild(d);
  $("#msgs").scrollTop = 1e6;
}

// ---------- hodisalar ----------

document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) {
    if (!G.over && !G.puzzle && !$("#game").classList.contains("hidden") && G.hist.length && !confirm("O'yindan chiqasizmi?")) return;
    go.dataset.go === "puzzles" ? showPuzzles() : go.dataset.go === "profile" ? showProfile() : go.dataset.go === "settings" ? showSettings() : show(go.dataset.go);
  }
  if (e.target.closest("[data-soon]")) toast("Tez orada qo'shiladi");
  const mode = e.target.closest(".mode");
  if (mode) askLevel({ mode: "ai", minutes: +mode.dataset.t, inc: +mode.dataset.i, name: mode.dataset.n });
});
$("#btn-play").onclick = () => askLevel({ mode: "ai", minutes: 5, inc: 0, name: "Blitz" });
$("#btn-friend").onclick = () => newGame({ mode: "pvp", minutes: 5, inc: 0, name: "Blitz" });
$("#btn-puzzle").onclick = () => startPuzzle();
$$(".tab").forEach(b => b.onclick = () => setTab(b.dataset.tab));

$("#a-flip").onclick = () => { G.flipped = !G.flipped; render(); };
$("#a-undo").onclick = () => {
  if (G.over || !G.hist.length) return;
  const ai = G.mode === "ai" && !G.puzzle;
  let n = ai && G.st.turn === G.me ? 2 : 1;
  if (ai && n > G.hist.length) return toast("Qaytarib bo'lmaydi");
  let h;
  while (n-- && G.hist.length) h = G.hist.pop();
  G.st = h.before; G.clocks = h.clocks; G.sel = -1; G.targets = [];
  G.last = G.hist.length ? G.hist[G.hist.length - 1].m : null;
  render();
  if (ai && G.st.turn !== G.me) setTimeout(aiMove, 500);
};
$("#a-resign").onclick = () => {
  if (G.over) return;
  if (G.puzzle) return startPuzzle(G.pz.level, G.pz.idx);
  finish(G.mode === "pvp" ? (G.st.turn === "w" ? "Oq taslim bo'ldi" : "Qora taslim bo'ldi") : "Siz taslim bo'ldingiz", G.mode === "pvp" ? "draw" : "lose");
};
$("#a-draw").onclick = () => {
  if (G.over) return;
  if (G.puzzle) { // maslahat: to'g'ri yurish qaysi donadan boshlanishini ko'rsatadi
    if (G.st.turn !== G.me) return;
    const mv = mateMoves(G.st, G.pz.left)[0];
    if (mv) { G.hint = mv.from; render(); toast("Maslahat: yoritilgan dona bilan yuring"); }
    return;
  }
  if (G.mode === "pvp") return finish("O'yinchilar durangga kelishdi", "draw");
  const cp = Math.abs(evaluate(G.st));
  if (cp < 150) { addMsg("them", "ALISHER K.", "Durang — rozi."); finish("Durang taklifi qabul qilindi", "draw"); }
  else { addMsg("them", "ALISHER K.", "Yo'q, davom etamiz."); toast("Rakib durangni rad etdi"); }
};
$("#btn-theme").onclick = () => { document.body.classList.toggle("dark-ui"); };
$("#chat-form").onsubmit = e => {
  e.preventDefault();
  const v = $("#chat-in").value.trim();
  if (!v) return;
  addMsg("me", getProfile().name.toUpperCase(), v);
  $("#chat-in").value = "";
  if (G.mode === "ai" && !G.puzzle) setTimeout(() => addMsg("them", "ALISHER K.", BOT_LINES[Math.floor(Math.random() * BOT_LINES.length)]), 800);
};

// lobbidagi mini taxta
applySettings();
$("#art-king").innerHTML = pieceSVG("wK"); $("#art-knight").innerHTML = pieceSVG("bN"); $("#art-pawn").innerHTML = pieceSVG("wP");
{ // "onlayn" hisoblagichi biroz o'zgarib turadi
  let n = 12480;
  setInterval(() => { n += Math.round(Math.random() * 40 - 20); $("#online-n").textContent = n.toLocaleString("ru-RU"); }, 3500);
}
refreshProfileUI();
renderRecent();
{ // lobbidagi kunlik masala
  const d = dailyPuzzle(), p = PUZZLES[d.level][d.idx], st = parseFEN(p.fen);
  drawBoard($("#puzzle-board"), st, { mini: true, flipped: st.turn === "b" });
  $("#pz-daily-title").textContent = `${p.n} yurishda mat`;
  $("#pz-daily-sub").textContent = `${LEVELS[d.level].label} · ${st.turn === "w" ? "Oq" : "Qora"} yuradi`;
}

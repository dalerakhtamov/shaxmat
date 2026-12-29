const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const GLYPH = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const glyph = p => GLYPH[p[1]] + "︎";

// ---------- klassik (Staunton) donalar: SVG ----------
const PLATE = `<rect x="10" y="37" width="25" height="3.5" rx="1.3"/>`;
const FOOT = `<path d="M12.5 37 C12.5 33.5 16 32.5 17.5 29.5 L27.5 29.5 C29 32.5 32.5 33.5 32.5 37Z"/>`;
const SHAPES = {
  P: { body: `<circle cx="22.5" cy="11.5" r="6"/><path d="M17 19.5 H28 L26.6 23 H18.4Z"/><path d="M19 23 C19 28.5 15.5 30.5 13.5 34.5 C12.8 36 12.5 37 12.5 37 H32.5 S32.2 36 31.5 34.5 C29.5 30.5 26 28.5 26 23Z"/>${PLATE}`,
       det: `<path d="M17.6 21.2 H27.4"/><path d="M15.2 34.3 H29.8"/>` },
  R: { body: `<path d="M12 8.5 H16.5 V12 H19.8 V8.5 H25.2 V12 H28.5 V8.5 H33 V17 L30 19.8 H15 L12 17Z"/><path d="M15.6 19.8 L14.2 33 H30.8 L29.4 19.8Z"/><path d="M11.8 33 H33.2 V37 H11.8Z"/>${PLATE}`,
       det: `<path d="M12 17 H33"/><path d="M14 31.5 H31"/>` },
  B: { body: `<circle cx="22.5" cy="5.6" r="2.4"/><path d="M22.5 7.5 C27.5 11.5 29 15 29 18 C29 20.5 26.3 22 22.5 22 C18.7 22 16 20.5 16 18 C16 15 17.5 11.5 22.5 7.5Z"/><path d="M15.5 22 H29.5 V25 H15.5Z"/><path d="M18.3 25 C18.3 29.5 16.3 31.5 14.3 34.3 H30.7 C28.7 31.5 26.7 29.5 26.7 25Z"/><path d="M11.8 34.3 H33.2 V37 H11.8Z"/>${PLATE}`,
       det: `<path d="M22.5 12.5 L26 16.5"/><path d="M15.5 23.5 H29.5"/>` },
  N: { body: `<path d="M12.5 37 C12.5 31 16 26 19 22 C16.5 22.8 15.2 24.8 12.3 25 C10.2 25 9.3 23 10.3 21.3 C11.5 19.3 14.2 16.3 15.2 13.5 L14.3 8 L18.7 10.2 C21 8 24 7.2 27 8.8 C32 11.5 34.5 17.5 33.5 25 C32.8 30 31.6 33 32.6 37Z"/>${PLATE.replace('y="37"','y="36.5"')}`,
       det: `<path d="M23.5 10.5 C28 12.5 30.5 17.5 30 24"/><path d="M26 10 C30 12.5 32 17 31.5 22"/><path d="M17 33 C17.5 29 20 26 22.5 24.5"/><circle cx="17.6" cy="14.6" r="1.1" style="fill:var(--pd)"/><path d="M11.8 22.7 L13.5 22.4"/>` },
  Q: { body: `<path d="M11 17 L15 29 H30 L34 17 L28.5 22.5 L28 12 L25 21 L22.5 9.5 L20 21 L17 12 L16.5 22.5Z"/><circle cx="11" cy="15.3" r="2.1"/><circle cx="17" cy="10.3" r="2.1"/><circle cx="22.5" cy="7.4" r="2.2"/><circle cx="28" cy="10.3" r="2.1"/><circle cx="34" cy="15.3" r="2.1"/>${FOOT}${PLATE}`,
       det: `<path d="M15.2 31 H29.8"/><path d="M14 34.2 H31"/>` },
  K: { body: `<path d="M20.8 2.5 H24.2 V5.2 H27 V8.5 H24.2 V11.5 H20.8 V8.5 H18 V5.2 H20.8Z"/><path d="M13 18.5 C13 14.5 17 12 22.5 12 C28 12 32 14.5 32 18.5 C32 21.5 30 23 29 24.5 L30 29.5 H15 L16 24.5 C15 23 13 21.5 13 18.5Z"/>${FOOT}${PLATE}`,
       det: `<path d="M16 24.6 H29"/><path d="M15.2 31 H29.8"/><path d="M14 34.2 H31"/><path d="M22.5 13 V21"/>` },
};
document.body.insertAdjacentHTML("afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(SHAPES).map(([k, s]) =>
    `<symbol id="p-${k}" viewBox="0 0 45 45"><g style="fill:var(--pf);stroke:var(--ps);stroke-width:1.4;stroke-linejoin:round">${s.body}</g><g style="fill:none;stroke:var(--pd);stroke-width:1.1;stroke-linecap:round">${s.det}</g></symbol>`).join("")}</defs></svg>`);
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
  openModal(`<h3 class="serif">Darajani tanlang</h3><p class="muted">Kompyuter qanchalik kuchli bo'lsin?</p>
    <div class="levels">${Object.entries(LEVELS).map(([k, l]) => `<button class="level" data-l="${k}"><b>${l.label}</b><small>${l.desc}</small><em>${l.rating}</em></button>`).join("")}</div>
    <button class="btn ghost" id="lvl-cancel">Bekor qilish</button>`);
  $$("#modal-box [data-l]").forEach(b => b.onclick = () => askTime({ ...opts, level: b.dataset.l }));
  $("#lvl-cancel").onclick = closeModal;
}

const TIMES = [1, 3, 5, 10, 15, 30];
const timeName = m => (m < 3 ? "Bullet" : m <= 5 ? "Blitz" : m <= 15 ? "Rapid" : "Klassik");
function askTime(opts) {
  openModal(`<h3 class="serif">Vaqtni tanlang</h3><p class="muted">Har bir o'yinchiga necha daqiqa</p>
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
  openModal(`<h3 class="serif">Piyodani almashtiring</h3><div class="promo">${["Q", "R", "B", "N"].map(t => `<button data-p="${t}"><span class="pc ${color}">${pieceSVG(color + t)}</span></button>`).join("")}</div>`);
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
  const chars = ["♔", "♕", "♖", "♗", "♘", "♙", "✦"];
  for (let i = 0; i < 46; i++) {
    const s = document.createElement("span");
    s.textContent = chars[i % chars.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 14 + Math.random() * 22 + "px";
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
  const title = kind === "win" ? "G'alaba" : kind === "lose" ? "Mag'lubiyat" : "Durang";
  let ratingLine = "";
  if (G.mode === "ai" && !G.puzzle) {
    const delta = recordGame(kind, text);
    ratingLine = `<p class="delta ${delta >= 0 ? "up" : "down"}">Reyting ${delta >= 0 ? "+" : "−"}${Math.abs(delta)} → <b>${getProfile().rating}</b></p>`;
  }
  openModal(`<span class="trophy ${kind}">${kind === "win" ? "♔" : kind === "lose" ? "♚" : "½"}</span><h3 class="serif">${title}</h3><p class="muted">${text}</p>${ratingLine}
    <div class="btn-row center"><button class="btn gold" id="m-again">Yangi o'yin</button><button class="btn ghost" id="m-lobby">Lobbiga</button></div>`);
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
  openModal(`<span class="trophy win">♔</span><h3 class="serif">Masala yechildi!</h3>
    <p class="muted">${LEVELS[level].label} daraja · ${count}/${PUZZLES[level].length} masala yechildi</p>
    <div class="btn-row center">${hasNext ? `<button class="btn gold" id="m-next">Keyingi masala →</button>` : ""}<button class="btn ghost" id="m-list">Masalalar</button></div>`);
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
  return `<svg viewBox="0 0 ${W} ${H}" class="chart"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b13b" stop-opacity=".4"/><stop offset="1" stop-color="#d9b13b" stop-opacity="0"/></linearGradient></defs>
    <polygon points="${area}" fill="url(#cg)"/><polyline points="${line}" fill="none" stroke="#d9b13b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" class="chart-line"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="5" fill="#d9b13b"/><text x="${pad}" y="12" fill="#8d8573" font-size="11">${max - 10}</text><text x="${pad}" y="${H - 4}" fill="#8d8573" font-size="11">${min + 10}</text></svg>`;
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
      <div class="panel pf-wide"><h3 class="serif">Reyting dinamikasi</h3>${ratingChart(p.ratings)}</div>
      <div class="panel"><h3 class="serif">Ketma-ket g'alaba</h3><div class="streak"><div><b>${cur}</b><small>Hozirgi</small></div><div><b>${best}</b><small>Eng yaxshi</small></div></div>
        <h3 class="serif" style="margin-top:16px">Masalalar</h3>${puzzleRows}</div>
      <div class="panel"><h3 class="serif">Daraja bo'yicha natija</h3>${levelRows}<small class="muted">G'alaba / Durang / Mag'lubiyat</small></div>
      <div class="panel pf-wide"><h3 class="serif">Yutuqlar</h3><div class="badges">${badges.map(b => `<div class="badge${b[3] ? " on" : ""}" title="${b[2]}"><span>${b[0]}</span><b>${b[1]}</b><small>${b[2]}</small></div>`).join("")}</div></div>
      <div class="panel pf-wide"><h3 class="serif">So'nggi o'yinlar</h3>${rows}</div>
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
  openModal(`<h3 class="serif">O'yinlar tarixi</h3><p class="muted">Ko'rish uchun o'yinni bosing</p><div class="history">${rows}</div><button class="btn ghost" id="h-close">Yopish</button>`);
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
  klassik:  { n: "Klassik",  l: "#f0dfb8", d: "#a07850" },
  yashil:   { n: "Yashil",   l: "#eeeed2", d: "#769656" },
  okean:    { n: "Okean",    l: "#dee3e6", d: "#7f9cb0" },
  binafsha: { n: "Binafsha", l: "#ece4f3", d: "#8e75b2" },
  grafit:   { n: "Grafit",   l: "#dcdcdc", d: "#666b73" },
  yoqut:    { n: "Yoqut",    l: "#f4ddd0", d: "#b4574b" },
};
const PIECE_SETS = {
  klassik: { n: "Klassik", wf: "#fdfaf2", ws: "#16130d", wd: "#16130d", bf: "#1b1916", bs: "#000000", bd: "#f0e8d4" },
  oltin:   { n: "Oltin",   wf: "#f7e4a0", ws: "#4d3a07", wd: "#4d3a07", bf: "#2b2112", bs: "#120c02", bd: "#e5bf4a" },
  muz:     { n: "Muz",     wf: "#eaf5ff", ws: "#0b2a4a", wd: "#0b2a4a", bf: "#16314f", bs: "#04101e", bd: "#a9d6ff" },
  qizil:   { n: "Yoqut",   wf: "#fff1ee", ws: "#5a1410", wd: "#5a1410", bf: "#5a1a16", bs: "#240705", bd: "#ffb9ad" },
};
const SET_KEY = "shaxmat.settings";
const defSettings = () => ({ board: "klassik", pieces: "klassik", coords: true, anim: true, hints: true });
function getSettings() {
  try { return { ...defSettings(), ...(JSON.parse(localStorage.getItem(SET_KEY)) || {}) }; } catch { return defSettings(); }
}
function setThemeVars(el, b, ps) {
  el.style.setProperty("--light", b.l); el.style.setProperty("--dark", b.d);
  for (const k of ["wf", "ws", "wd", "bf", "bs", "bd"]) el.style.setProperty("--" + k, ps[k]);
}
function applySettings() {
  const s = getSettings();
  setThemeVars(document.documentElement, BOARDS[s.board] || BOARDS.klassik, PIECE_SETS[s.pieces] || PIECE_SETS.klassik);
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
    <header class="pz-head"><div><span class="eyebrow">SOZLAMALAR</span><h1 class="serif">Ko'rinish va o'yin</h1><p class="muted">Taxta va donalar dizaynini o'zingizga moslang. O'zgarishlar darhol saqlanadi.</p></div></header>
    <div class="st-layout">
      <div class="st-options">
        <div class="panel"><h3 class="serif">Taxta dizayni</h3>
          <div class="opt-grid" id="opt-board">${Object.entries(BOARDS).map(([k, b]) => `<button class="opt${k === s.board ? " on" : ""}" data-k="${k}">${swatch(b)}<b>${b.n}</b><span class="tick">✓</span></button>`).join("")}</div></div>
        <div class="panel"><h3 class="serif">Donalar rangi</h3>
          <div class="opt-grid four" id="opt-pieces">${Object.entries(PIECE_SETS).map(([k, p]) => `<button class="opt${k === s.pieces ? " on" : ""}" data-k="${k}"><div class="pset" style="--wf:${p.wf};--ws:${p.ws};--wd:${p.wd};--bf:${p.bf};--bs:${p.bs};--bd:${p.bd};background:${BOARDS[s.board].d}"><span class="pc w">${pieceSVG("wN")}</span><span class="pc b">${pieceSVG("bQ")}</span></div><b>${p.n}</b><span class="tick">✓</span></button>`).join("")}</div></div>
        <div class="panel"><h3 class="serif">Qo'shimcha</h3>
          ${[["coords", "Koordinatalarni ko'rsatish", "Taxta chetida harf va raqamlar"], ["hints", "Yurish ko'rsatkichlari", "Tanlangan donaning mumkin bo'lgan yurishlari"], ["anim", "Animatsiyalar", "Dona sirpanishi va sahifa effektlari"]].map(([k, t, d]) =>
            `<label class="switch-row"><div><b>${t}</b><small>${d}</small></div><span class="switch"><input type="checkbox" data-sw="${k}" ${s[k] ? "checked" : ""}><i></i></span></label>`).join("")}
        </div>
        <button class="btn ghost" id="st-reset">Standart holatga qaytarish</button>
      </div>
      <div class="st-preview panel"><h3 class="serif">Ko'rinish</h3><div class="board" id="st-board"></div><small class="muted">Namuna: ot yurishlari ko'rsatilgan</small></div>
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
$("#btn-theme").onclick = () => { document.body.classList.toggle("light-ui"); };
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

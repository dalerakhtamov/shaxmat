// Shaxmat dvigateli: qoidalar, legal yurishlar, SAN, oddiy AI
const FILES = "abcdefgh";
const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const sqName = s => FILES[s & 7] + (8 - (s >> 3));
const sqIdx = n => (8 - +n[1]) * 8 + FILES.indexOf(n[0]);

function parseFEN(f) {
  const [p, t, c, e] = f.split(" ");
  const b = Array(64).fill(null);
  let i = 0;
  for (const ch of p) {
    if (ch === "/") continue;
    if (/\d/.test(ch)) { i += +ch; continue; }
    b[i++] = (ch === ch.toUpperCase() ? "w" : "b") + ch.toUpperCase();
  }
  return { b, turn: t, c: { K: c.includes("K"), Q: c.includes("Q"), k: c.includes("k"), q: c.includes("q") }, ep: e && e !== "-" ? sqIdx(e) : -1 };
}

const KN = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const KG = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const BD = [[-1,-1],[-1,1],[1,-1],[1,1]];
const RD = [[-1,0],[1,0],[0,-1],[0,1]];
const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

function attacked(b, s, by) {
  const r = s >> 3, c = s & 7;
  const pr = by === "w" ? r + 1 : r - 1;
  for (const dc of [-1, 1]) if (inb(pr, c + dc) && b[pr * 8 + c + dc] === by + "P") return true;
  for (const [dr, dc] of KN) if (inb(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === by + "N") return true;
  for (const [dr, dc] of KG) if (inb(r + dr, c + dc) && b[(r + dr) * 8 + c + dc] === by + "K") return true;
  for (const [dirs, t] of [[BD, "B"], [RD, "R"]]) {
    for (const [dr, dc] of dirs) {
      let rr = r + dr, cc = c + dc;
      while (inb(rr, cc)) {
        const p = b[rr * 8 + cc];
        if (p) { if (p[0] === by && (p[1] === t || p[1] === "Q")) return true; break; }
        rr += dr; cc += dc;
      }
    }
  }
  return false;
}

const kingSq = (b, color) => b.indexOf(color + "K");
const inCheck = (st, color = st.turn) => attacked(st.b, kingSq(st.b, color), color === "w" ? "b" : "w");

function pseudo(st) {
  const { b, turn: me, c, ep } = st, opp = me === "w" ? "b" : "w", out = [];
  const add = (from, to, extra) => out.push(Object.assign({ from, to }, extra));
  for (let s = 0; s < 64; s++) {
    const p = b[s];
    if (!p || p[0] !== me) continue;
    const t = p[1], r = s >> 3, f = s & 7;
    if (t === "P") {
      const d = me === "w" ? -1 : 1, start = me === "w" ? 6 : 1, last = me === "w" ? 0 : 7, r1 = r + d;
      const push = (to, extra) => {
        if ((to >> 3) === last) for (const pr of ["Q", "R", "B", "N"]) add(s, to, Object.assign({ promo: pr }, extra));
        else add(s, to, extra);
      };
      if (!b[r1 * 8 + f]) {
        push(r1 * 8 + f);
        if (r === start && !b[(r + 2 * d) * 8 + f]) add(s, (r + 2 * d) * 8 + f, { dbl: true });
      }
      for (const dc of [-1, 1]) {
        if (!inb(r1, f + dc)) continue;
        const to = r1 * 8 + f + dc;
        if (b[to] && b[to][0] === opp) push(to);
        else if (to === ep) add(s, to, { ep: true });
      }
    } else if (t === "N" || t === "K") {
      for (const [dr, dc] of t === "N" ? KN : KG) {
        if (!inb(r + dr, f + dc)) continue;
        const to = (r + dr) * 8 + f + dc;
        if (!b[to] || b[to][0] === opp) add(s, to);
      }
      if (t === "K") {
        const row = me === "w" ? 7 : 0, home = row * 8 + 4;
        if (s === home && !attacked(b, home, opp)) {
          const ks = me === "w" ? c.K : c.k, qs = me === "w" ? c.Q : c.q;
          if (ks && !b[home + 1] && !b[home + 2] && b[home + 3] === me + "R" && !attacked(b, home + 1, opp) && !attacked(b, home + 2, opp)) add(s, home + 2, { castle: "K" });
          if (qs && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] === me + "R" && !attacked(b, home - 1, opp) && !attacked(b, home - 2, opp)) add(s, home - 2, { castle: "Q" });
        }
      }
    } else {
      const dirs = t === "B" ? BD : t === "R" ? RD : BD.concat(RD);
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = f + dc;
        while (inb(rr, cc)) {
          const to = rr * 8 + cc;
          if (b[to]) { if (b[to][0] === opp) add(s, to); break; }
          add(s, to);
          rr += dr; cc += dc;
        }
      }
    }
  }
  return out;
}

function apply(st, m) {
  const b = st.b.slice(), p = b[m.from], me = st.turn, c = Object.assign({}, st.c);
  const captured = b[m.to] || (m.ep ? b[m.to + (me === "w" ? 8 : -8)] : null);
  b[m.to] = m.promo ? me + m.promo : p;
  b[m.from] = null;
  if (m.ep) b[m.to + (me === "w" ? 8 : -8)] = null;
  if (m.castle) {
    const row = me === "w" ? 56 : 0;
    if (m.castle === "K") { b[row + 5] = b[row + 7]; b[row + 7] = null; }
    else { b[row + 3] = b[row]; b[row] = null; }
  }
  for (const s of [m.from, m.to]) {
    if (s === 60) { c.K = c.Q = false; }
    if (s === 63) c.K = false;
    if (s === 56) c.Q = false;
    if (s === 4) { c.k = c.q = false; }
    if (s === 7) c.k = false;
    if (s === 0) c.q = false;
  }
  return { b, turn: me === "w" ? "b" : "w", c, ep: m.dbl ? (m.from + m.to) / 2 : -1, captured };
}

function legal(st) {
  return pseudo(st).filter(m => !inCheck(apply(st, m), st.turn));
}

function status(st) {
  const chk = inCheck(st), n = legal(st).length;
  if (n === 0) return chk ? "mate" : "stalemate";
  if (insufficient(st.b)) return "insufficient";
  return chk ? "check" : "ok";
}

function insufficient(b) {
  const ps = b.filter(Boolean).filter(p => p[1] !== "K");
  if (ps.length === 0) return true;
  if (ps.length === 1 && (ps[0][1] === "B" || ps[0][1] === "N")) return true;
  return false;
}

function san(st, m) {
  const p = st.b[m.from];
  let s;
  if (m.castle) s = m.castle === "K" ? "O-O" : "O-O-O";
  else {
    const cap = st.b[m.to] || m.ep;
    if (p[1] === "P") s = (cap ? FILES[m.from & 7] + "x" : "") + sqName(m.to) + (m.promo ? "=" + m.promo : "");
    else {
      let dis = "";
      const others = legal(st).filter(o => o.from !== m.from && st.b[o.from] === p && o.to === m.to);
      if (others.length) {
        if (others.every(o => (o.from & 7) !== (m.from & 7))) dis = FILES[m.from & 7];
        else if (others.every(o => (o.from >> 3) !== (m.from >> 3))) dis = 8 - (m.from >> 3);
        else dis = sqName(m.from);
      }
      s = p[1] + dis + (cap ? "x" : "") + sqName(m.to);
    }
  }
  const stt = status(apply(st, m));
  return s + (stt === "mate" ? "#" : stt === "check" ? "+" : "");
}

function toFEN(st) {
  let s = "";
  for (let r = 0; r < 8; r++) {
    let e = 0;
    for (let f = 0; f < 8; f++) {
      const p = st.b[r * 8 + f];
      if (!p) { e++; continue; }
      if (e) { s += e; e = 0; }
      s += p[0] === "w" ? p[1] : p[1].toLowerCase();
    }
    if (e) s += e;
    if (r < 7) s += "/";
  }
  const c = (st.c.K ? "K" : "") + (st.c.Q ? "Q" : "") + (st.c.k ? "k" : "") + (st.c.q ? "q" : "");
  return `${s} ${st.turn} ${c || "-"} ${st.ep >= 0 ? sqName(st.ep) : "-"} 0 1`;
}

// ---------- mat izlash (n = hujumchining yurishlari soni) ----------
function attackerMates(st, n) {
  if (n < 1) return false;
  const opp = st.turn === "w" ? "b" : "w";
  const ms = legal(st);
  if (n === 1) {
    for (const m of ms) {
      const a = apply(st, m);
      if (attacked(a.b, kingSq(a.b, opp), st.turn) && legal(a).length === 0) return true;
    }
    return false;
  }
  for (const m of ms) if (defLoses(apply(st, m), n)) return true;
  return false;
}
function defLoses(st, n) {
  const ms = legal(st);
  if (!ms.length) return inCheck(st);
  if (n <= 1) return false;
  for (const m of ms) if (!attackerMates(apply(st, m), n - 1)) return false;
  return true;
}
// n yurishda mat qiladigan birinchi yurishlar
function mateMoves(st, n) { return legal(st).filter(m => defLoses(apply(st, m), n)); }

// ---------- baholash va AI ----------
const VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
function evaluate(st) { // oq nuqtai nazaridan
  let v = 0;
  for (let s = 0; s < 64; s++) {
    const p = st.b[s];
    if (!p) continue;
    const r = s >> 3, f = s & 7;
    const center = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(f - 3.5)) / 1; // 0..3
    let x = VAL[p[1]];
    if (p[1] === "N" || p[1] === "B") x += center * 6;
    if (p[1] === "P") x += (p[0] === "w" ? 6 - r : r - 1) * 5 + center * 2;
    v += p[0] === "w" ? x : -x;
  }
  return v;
}

function search(st, depth, alpha, beta) {
  const ms = legal(st);
  if (!ms.length) return inCheck(st) ? -99999 - depth : 0;
  if (depth === 0) return st.turn === "w" ? evaluate(st) : -evaluate(st);
  ms.sort((a, b) => (st.b[b.to] ? 1 : 0) - (st.b[a.to] ? 1 : 0));
  let best = -Infinity;
  for (const m of ms) {
    const v = -search(apply(st, m), depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function bestMove(st, depth = 2, noise = 0) {
  const ms = legal(st);
  let best = null, bv = -Infinity;
  for (const m of ms) {
    const v = -search(apply(st, m), depth - 1, -Infinity, Infinity) + Math.random() * noise;
    if (v > bv) { bv = v; best = m; }
  }
  return { move: best, score: bv };
}

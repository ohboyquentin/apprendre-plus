/*
 * Jeu de Go : règles (libertés, captures, suicide, ko), comptage par zone,
 * solveur de problèmes (capture, vie et mort), plateau SVG, problèmes et parties.
 * Coordonnées : colonnes A B C D E F G H J K… (sans I), lignes 1 (bas) à N (haut). Ex. "C3".
 */
(function () {
  const LETTERS = 'ABCDEFGHJKLMNOPQRST';
  const EMPTY = 0, BLACK = 1, WHITE = 2;
  const other = c => 3 - c;

  // ======================= RÈGLES =======================
  const NB = {};
  function neighbors(n) {
    if (NB[n]) return NB[n];
    const a = [];
    for (let i = 0; i < n * n; i++) {
      const x = i % n, y = Math.floor(i / n), l = [];
      if (x > 0) l.push(i - 1); if (x < n - 1) l.push(i + 1);
      if (y > 0) l.push(i - n); if (y < n - 1) l.push(i + n);
      a.push(l);
    }
    return (NB[n] = a);
  }
  function coord(s, n) {
    const x = LETTERS.indexOf(s[0].toUpperCase()), y = Number(s.slice(1)) - 1;
    if (x < 0 || x >= n || !(y >= 0 && y < n)) throw new Error('Coordonnée invalide : ' + s);
    return y * n + x;
  }
  const coordName = (i, n) => LETTERS[i % n] + (Math.floor(i / n) + 1);
  const list = (s, n) => (s ? (Array.isArray(s) ? s : s.split(/[\s,]+/).filter(Boolean)) : []).map(c => coord(c, n));

  class Board {
    constructor(n) { this.n = n; this.g = new Uint8Array(n * n); this.ko = -1; this.caps = [0, 0, 0]; this.nb = neighbors(n); }
    static from(n, black, white) {
      const b = new Board(n);
      list(black, n).forEach(i => { b.g[i] = BLACK; });
      list(white, n).forEach(i => { b.g[i] = WHITE; });
      return b;
    }
    clone() { const b = new Board(this.n); b.g.set(this.g); b.ko = this.ko; b.caps = this.caps.slice(); return b; }
    key() { return this.g.join('') + '|' + this.ko; }
    group(i) {
      const c = this.g[i], stones = [i], libs = new Set(), seen = new Set([i]);
      for (let k = 0; k < stones.length; k++) for (const j of this.nb[stones[k]]) {
        if (this.g[j] === EMPTY) libs.add(j);
        else if (this.g[j] === c && !seen.has(j)) { seen.add(j); stones.push(j); }
      }
      return { color: c, stones, libs };
    }
    // Joue un coup ; renvoie null si illégal, sinon la liste des pierres capturées
    play(i, color) {
      if (i < 0) { this.ko = -1; return []; } // passe
      if (this.g[i] !== EMPTY || i === this.ko) return null;
      this.g[i] = color;
      const captured = [];
      for (const j of this.nb[i]) if (this.g[j] === other(color)) {
        const gr = this.group(j);
        if (gr.libs.size === 0) gr.stones.forEach(s => { this.g[s] = EMPTY; captured.push(s); });
      }
      const me = this.group(i);
      if (me.libs.size === 0) { this.g[i] = EMPTY; return null; } // suicide interdit
      this.ko = (captured.length === 1 && me.stones.length === 1 && me.libs.size === 1) ? captured[0] : -1;
      this.caps[color] += captured.length;
      return captured;
    }
    legal(i, color) { return this.clone().play(i, color) !== null; }
  }

  // Comptage par zone (pierres vivantes + intersections vides entourées), pierres mortes retirées
  function score(board, dead, komi) {
    const b = board.clone(), n = b.n;
    const deadCount = [0, 0, 0];
    (dead || new Set()).forEach(i => { if (b.g[i]) { deadCount[b.g[i]]++; b.g[i] = EMPTY; } });
    const owner = new Int8Array(n * n).fill(-1), seen = new Uint8Array(n * n);
    const area = [0, 0, 0], terr = [0, 0, 0];
    for (let i = 0; i < n * n; i++) {
      if (b.g[i]) { area[b.g[i]]++; owner[i] = b.g[i]; continue; }
      if (seen[i]) continue;
      const region = [i], borders = new Set(); seen[i] = 1;
      for (let k = 0; k < region.length; k++) for (const j of b.nb[region[k]]) {
        if (b.g[j]) borders.add(b.g[j]);
        else if (!seen[j]) { seen[j] = 1; region.push(j); }
      }
      const own = borders.size === 1 ? [...borders][0] : 0;
      region.forEach(r => { owner[r] = own; });
      if (own) { area[own] += region.length; terr[own] += region.length; }
    }
    komi = komi === undefined ? 7.5 : komi;
    return { black: area[1], white: area[2] + komi, komi, territory: terr, owner, deadCount, stones: [0, area[1] - terr[1], area[2] - terr[2]] };
  }

  // ======================= SOLVEUR =======================
  // Le joueur `attacker` peut-il capturer la pierre `target` en `depth` coups maximum (coups des deux camps) ?
  // region : ensemble d'intersections autorisées (problèmes fermés) ; sinon coups proches de la cible.
  function candidates(b, color, attacker, target, region) {
    if (Array.isArray(region)) return region.filter(i => b.g[i] === EMPTY);
    const tg = b.group(target);
    const set = new Set();
    if (color === attacker && region === 'libs') return [...tg.libs]; // échelles : l'attaquant ne joue que sur les libertés
    if (color === attacker) {
      // libertés de la cible, et points à distance 2 (filet)
      tg.stones.forEach(s => b.nb[s].forEach(j => { if (b.g[j] === EMPTY) { set.add(j); b.nb[j].forEach(k => { if (b.g[k] === EMPTY) set.add(k); }); } }));
      const n = b.n;
      tg.stones.forEach(s => { const x = s % n, y = Math.floor(s / n); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && b.g[Y * n + X] === EMPTY) set.add(Y * n + X); }); });
      // capturer des pierres du défenseur qui menacent les pierres d'attaque en atari
    } else {
      tg.libs.forEach(j => set.add(j));
      // contre-attaque : capturer ou mettre en atari les pierres d'attaque voisines
      const seen = new Set();
      tg.stones.forEach(s => b.nb[s].forEach(j => {
        if (b.g[j] === attacker && !seen.has(j)) {
          const g = b.group(j); g.stones.forEach(x => seen.add(x));
          if (g.libs.size <= 2) g.libs.forEach(l => set.add(l));
        }
      }));
    }
    return [...set];
  }
  function canCapture(board, toMove, attacker, target, depth, region, memo) {
    memo = memo || new Map();
    const rec = (b, mv, d) => {
      if (b.g[target] !== other(attacker)) return true;
      if (d === 0) return false;
      const k = b.key() + mv + d;
      if (memo.has(k)) return memo.get(k);
      let res;
      if (mv === attacker) {
        res = false;
        for (const m of candidates(b, mv, attacker, target, region)) {
          const nb = b.clone(); if (nb.play(m, mv) === null) continue;
          if (rec(nb, other(mv), d - 1)) { res = true; break; }
        }
      } else {
        res = true;
        let any = false;
        for (const m of candidates(b, mv, attacker, target, region)) {
          const nb = b.clone(); if (nb.play(m, mv) === null) continue;
          any = true;
          if (!rec(nb, other(mv), d - 1)) { res = false; break; }
        }
        if (!any || res) { // le défenseur peut aussi passer
          const nb = b.clone(); nb.play(-1, mv);
          if (!rec(nb, other(mv), d - 1)) res = false;
        }
      }
      memo.set(k, res);
      return res;
    };
    return rec(board, toMove, depth);
  }
  const regionOf = (p, n) => (p.region === 'libs' ? 'libs' : p.region ? list(p.region, n) : null);
  // Coups gagnants pour le joueur au trait, selon l'objectif du problème
  function winningMoves(board, p) {
    const n = board.n, toMove = p.toPlay, memo = new Map();
    const region = regionOf(p, n);
    const attacker = p.goal === 'live' ? other(toMove) : toMove;
    const target = coord(p.target, n);
    const cands = candidates(board, toMove, attacker, target, region);
    const out = [];
    for (const m of cands) {
      const nb = board.clone(); if (nb.play(m, toMove) === null) continue;
      const cap = canCapture(nb, other(toMove), attacker, target, p.depth - 1, region, memo);
      if (p.goal === 'live' ? !cap : cap) out.push(m);
    }
    return out;
  }
  // Réponse de l'ordinateur : la défense (ou l'attaque) la plus résistante
  function bestReply(board, p) {
    const n = board.n, mv = p.toPlay === BLACK ? WHITE : BLACK; // l'ordinateur joue l'autre couleur
    const region = regionOf(p, n);
    const attacker = p.goal === 'live' ? mv : p.toPlay;
    const target = coord(p.target, n);
    const memo = new Map();
    const cands = candidates(board, mv, attacker, target, region).filter(m => board.legal(m, mv));
    if (!cands.length) return -1;
    if (p.goal === 'live') {
      // l'ordinateur attaque : choisit le coup qui laisse le moins de réponses correctes
      let best = cands[0], bestN = 1e9;
      for (const m of cands) {
        const nb = board.clone(); nb.play(m, mv);
        if (nb.g[target] !== other(attacker)) return m;
        const replies = winningMoves(nb, Object.assign({}, p, { depth: p.depth - 1 }));
        const k = replies.length || 1e8;
        if (k < bestN) { bestN = k; best = m; }
      }
      return best;
    }
    // l'ordinateur défend : le coup qui résiste le plus longtemps
    let best = cands[0], bestD = -1;
    for (const m of cands) {
      const nb = board.clone(); nb.play(m, mv);
      let d = 1;
      while (d <= p.depth && !canCapture(nb, attacker, attacker, target, d, region, memo)) d++;
      if (d > bestD) { bestD = d; best = m; }
    }
    return best;
  }

  // ======================= IA (partie de capture) =======================
  function aiMove(b, color) {
    const opp = other(color), n = b.n, moves = [];
    for (let i = 0; i < n * n; i++) {
      if (b.g[i] !== EMPTY) continue;
      const nb = b.clone(); const cap = nb.play(i, color);
      if (cap === null) continue;
      let s = Math.random() * 3;
      if (cap.length) s += 1000 + cap.length * 50;
      const me = nb.group(i);
      if (me.libs.size === 1) s -= 800; else if (me.libs.size === 2) s -= 40; else s += me.libs.size * 4;
      // sauver ses pierres en atari
      b.nb[i].forEach(j => { if (b.g[j] === color && b.group(j).libs.size === 1 && me.libs.size > 1) s += 600; });
      // menacer l'adversaire
      const seen = new Set();
      nb.nb[i].forEach(j => {
        if (nb.g[j] === opp && !seen.has(j)) {
          const g = nb.group(j); g.stones.forEach(x => seen.add(x));
          if (g.libs.size === 1) {
            // atari : utile seulement si l'adversaire ne peut pas s'échapper
            const esc = [...g.libs][0], t = nb.clone(); t.play(esc, opp);
            const after = t.g[esc] === opp ? t.group(esc).libs.size : 0;
            s += after <= 1 ? 400 : 60;
          } else if (g.libs.size === 2) s += 25;
        }
      });
      const x = i % n, y = Math.floor(i / n);
      if (x === 0 || y === 0 || x === n - 1 || y === n - 1) s -= 8;
      moves.push([s, i]);
    }
    if (!moves.length) return -1;
    moves.sort((a, c) => c[0] - a[0]);
    return moves[0][1];
  }

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const HOSHI = { 9: ['C3', 'G3', 'E5', 'C7', 'G7'], 13: ['D4', 'K4', 'G7', 'D10', 'K10'], 19: ['D4', 'K4', 'Q4', 'D10', 'K10', 'Q10', 'D16', 'K16', 'Q16'] };
  let uid = 0;
  // o : {board, marks: Map(i → {t, label}), last, ghost: couleur au survol, owner (territoires), dead:Set}
  function svgBoard(o) {
    const b = o.board, n = b.n, C = 30, M = 26, W = M * 2 + C * (n - 1);
    const X = i => M + (i % n) * C, Y = i => M + (n - 1 - Math.floor(i / n)) * C;
    const id = 'g' + (++uid);
    let s = `<svg class="go-svg" viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="${id}b" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#666"/><stop offset="1" stop-color="#0a0a0a"/></radialGradient>
      <radialGradient id="${id}w" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9c9c9"/></radialGradient></defs>
      <rect x="0" y="0" width="${W}" height="${W}" rx="8" fill="#dcb46a"/>`;
    for (let k = 0; k < n; k++) {
      s += `<line x1="${M}" y1="${M + k * C}" x2="${M + (n - 1) * C}" y2="${M + k * C}" stroke="#4a3416" stroke-width="${k === 0 || k === n - 1 ? 1.6 : 0.9}"/>`;
      s += `<line x1="${M + k * C}" y1="${M}" x2="${M + k * C}" y2="${M + (n - 1) * C}" stroke="#4a3416" stroke-width="${k === 0 || k === n - 1 ? 1.6 : 0.9}"/>`;
      s += `<text x="${M + k * C}" y="${M - 14}" class="go-coord">${LETTERS[k]}</text><text x="${M + k * C}" y="${W - 6}" class="go-coord">${LETTERS[k]}</text>`;
      s += `<text x="9" y="${M + (n - 1 - k) * C + 4}" class="go-coord">${k + 1}</text><text x="${W - 9}" y="${M + (n - 1 - k) * C + 4}" class="go-coord">${k + 1}</text>`;
    }
    (HOSHI[n] || []).forEach(p => { const i = coord(p, n); s += `<circle cx="${X(i)}" cy="${Y(i)}" r="3.2" fill="#4a3416"/>`; });
    for (let i = 0; i < n * n; i++) {
      const c = b.g[i];
      const dead = o.dead && o.dead.has(i);
      if (c) s += `<circle cx="${X(i) + 1}" cy="${Y(i) + 1.5}" r="${C / 2 - 1}" fill="rgba(0,0,0,.3)"/><circle cx="${X(i)}" cy="${Y(i)}" r="${C / 2 - 1}" fill="url(#${id}${c === BLACK ? 'b' : 'w'})" ${c === WHITE ? 'stroke="#999" stroke-width=".6"' : ''} opacity="${dead ? 0.45 : 1}"/>`;
      if (o.owner && o.owner[i] > 0 && (!c || dead)) s += `<rect x="${X(i) - 5}" y="${Y(i) - 5}" width="10" height="10" fill="${o.owner[i] === BLACK ? '#111' : '#fff'}" stroke="${o.owner[i] === BLACK ? '#fff' : '#111'}" stroke-width=".6"/>`;
    }
    if (o.last >= 0 && b.g[o.last] && !(o.marks && o.marks.has(o.last))) s += `<circle cx="${X(o.last)}" cy="${Y(o.last)}" r="5" fill="none" stroke="${b.g[o.last] === BLACK ? '#fff' : '#000'}" stroke-width="2"/>`;
    if (o.marks) o.marks.forEach((m, i) => {
      const c = b.g[i], col = c === BLACK ? '#fff' : c === WHITE ? '#000' : (m.color || '#b91c1c');
      const x = X(i), y = Y(i);
      if (!c && m.label) s += `<circle cx="${x}" cy="${y}" r="9" fill="#dcb46a"/>`;
      if (m.t === 'tri') s += `<polygon points="${x},${y - 8} ${x - 7},${y + 5} ${x + 7},${y + 5}" fill="none" stroke="${col}" stroke-width="2"/>`;
      else if (m.t === 'circle') s += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${col}" stroke-width="2"/>`;
      else if (m.t === 'square') s += `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="none" stroke="${col}" stroke-width="2"/>`;
      else if (m.t === 'x') s += `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" stroke="${col}" stroke-width="2.4"/>`;
      else if (m.t === 'dot') s += `<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`;
      if (m.label) s += `<text x="${x}" y="${y + 5}" class="go-label" fill="${col}">${m.label}</text>`;
    });
    if (o.clickable) for (let i = 0; i < n * n; i++) s += `<rect class="go-hit" data-i="${i}" x="${X(i) - C / 2}" y="${Y(i) - C / 2}" width="${C}" height="${C}" fill="transparent"/>`;
    if (o.ghost) s += `<circle class="go-ghost" r="${C / 2 - 1}" cx="-50" cy="-50" fill="${o.ghost === BLACK ? '#000' : '#fff'}" opacity=".45"/>`;
    return s + '</svg>';
  }
  // Plateau interactif réutilisable
  function boardView(onClick) {
    const el = h('<div class="go-board"></div>');
    let state = null;
    const api = {
      el,
      draw(o) {
        state = o;
        el.innerHTML = svgBoard(Object.assign({ clickable: !!onClick }, o));
        const ghost = el.querySelector('.go-ghost');
        if (onClick) el.querySelectorAll('.go-hit').forEach(r => {
          r.addEventListener('click', () => onClick(Number(r.dataset.i)));
          if (ghost) r.addEventListener('mouseenter', () => {
            const i = Number(r.dataset.i);
            if (state.board.g[i]) { ghost.setAttribute('cx', -50); return; }
            ghost.setAttribute('cx', Number(r.getAttribute('x')) + 15); ghost.setAttribute('cy', Number(r.getAttribute('y')) + 15);
          });
        });
        if (ghost) el.querySelector('svg').addEventListener('mouseleave', () => ghost.setAttribute('cx', -50));
      }
    };
    return api;
  }
  function marksFrom(spec, n) {
    const m = new Map();
    (spec || []).forEach(x => {
      const i = coord(x.at, n);
      m.set(i, { t: x.t, label: x.label, color: x.color });
    });
    return m;
  }

  // ---------- Bloc : position statique ----------
  function createBoard(b) {
    const n = b.size || 9;
    const board = Board.from(n, b.black, b.white);
    const wrap = h(`<div class="go-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="go-holder"></div>${b.caption ? `<p class="go-caption">${b.caption}</p>` : ''}</div>`);
    const v = boardView(null);
    wrap.querySelector('.go-holder').appendChild(v.el);
    let owner = null;
    if (b.showScore) {
      const sc = score(board, new Set(list(b.dead, n)), b.komi);
      owner = sc.owner;
      wrap.querySelector('.go-holder').insertAdjacentHTML('beforeend', scoreTable(sc));
    }
    v.draw({ board, marks: marksFrom(b.marks, n), last: -1, owner, dead: new Set(list(b.dead, n)) });
    return wrap;
  }
  function scoreTable(sc) {
    const fmt = x => String(x).replace('.', ',');
    const win = sc.black > sc.white ? 'Noir' : 'Blanc';
    return `<div class="go-score"><table>
      <tr><th></th><th>⚫ Noir</th><th>⚪ Blanc</th></tr>
      <tr><td>Pierres vivantes</td><td>${sc.stones[1]}</td><td>${sc.stones[2]}</td></tr>
      <tr><td>Territoire</td><td>${sc.territory[1]}</td><td>${sc.territory[2]}</td></tr>
      <tr><td>Komi</td><td>–</td><td>${fmt(sc.komi)}</td></tr>
      <tr class="tot"><td>Total</td><td>${fmt(sc.black)}</td><td>${fmt(sc.white)}</td></tr></table>
      <p><strong>${win} gagne de ${fmt(Math.abs(sc.black - sc.white))} point${Math.abs(sc.black - sc.white) >= 2 ? 's' : ''}.</strong></p></div>`;
  }

  // ---------- Bloc : séquence commentée ----------
  function parseMoves(s, n, first) {
    let col = first === 'W' ? WHITE : BLACK;
    return s.split(/[\s,]+/).filter(Boolean).map(t => {
      let c = col, p = t;
      if (/^[BW]:/.test(t)) { c = t[0] === 'B' ? BLACK : WHITE; p = t.slice(2); }
      col = other(c);
      return { c, i: p.toLowerCase() === 'passe' ? -1 : coord(p, n) };
    });
  }
  function createSequence(b) {
    const n = b.size || 9;
    const moves = parseMoves(b.moves, n, b.first);
    const wrap = h(`<div class="go-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="go-holder"></div>
      <div class="go-note"></div>
      <div class="go-controls"><button class="btn small" data-a="first">⏮</button><button class="btn small" data-a="prev">◀</button>
      <span class="go-count"></span><button class="btn small primary" data-a="next">▶</button><button class="btn small" data-a="last">⏭</button></div>
      ${b.caption ? `<p class="go-caption">${b.caption}</p>` : ''}</div>`);
    const v = boardView(null);
    wrap.querySelector('.go-holder').appendChild(v.el);
    let k = b.startAt || 0;
    function show() {
      const board = Board.from(n, b.black, b.white), labels = new Map();
      for (let j = 0; j < k; j++) {
        const m = moves[j];
        const cap = board.play(m.i, m.c);
        if (cap === null) throw new Error('Coup illégal dans la séquence : ' + j);
        cap.forEach(x => labels.delete(x));
        if (m.i >= 0 && b.numbers !== false) labels.set(m.i, { label: String(j + 1) });
      }
      const marks = k === moves.length ? new Map([...labels, ...marksFrom(b.marks, n)]) : labels;
      v.draw({ board, marks, last: k ? moves[k - 1].i : -1 });
      wrap.querySelector('.go-count').textContent = `${k} / ${moves.length}`;
      const note = b.notes && b.notes[k];
      wrap.querySelector('.go-note').innerHTML = note || (k ? `${moves[k - 1].c === BLACK ? '⚫ Noir' : '⚪ Blanc'} ${moves[k - 1].i < 0 ? 'passe' : 'joue en ' + coordName(moves[k - 1].i, n)}.` : 'Position de départ.');
      if (k && board.caps) { /* rien */ }
    }
    wrap.querySelectorAll('[data-a]').forEach(btn => {
      btn.onclick = () => {
        const a = btn.dataset.a;
        k = a === 'first' ? 0 : a === 'last' ? moves.length : a === 'prev' ? Math.max(0, k - 1) : Math.min(moves.length, k + 1);
        show();
      };
    });
    show();
    return wrap;
  }

  // ---------- Bloc : problème ----------
  // { size, black, white, toPlay:'B'|'W', goal:'capture'|'kill'|'live', target, depth, region?, moves? (coups à trouver pour kill/live), prompt, hint, success }
  function createProblem(b, onDone) {
    const n = b.size || 9;
    const p = { toPlay: b.toPlay === 'W' ? WHITE : BLACK, goal: b.goal || 'capture', target: b.target, depth: b.depth || 7, region: b.region };
    const need = b.moves || 1;
    const me = p.toPlay, opp = other(me);
    const wrap = h(`<div class="go-block go-problem">
      <div class="go-prob-head"><span class="go-turn">${me === BLACK ? '⚫ Noir' : '⚪ Blanc'} joue</span>${b.title ? `<strong>${b.title}</strong>` : ''}</div>
      ${b.prompt ? `<p class="go-prompt">${b.prompt}</p>` : ''}
      <div class="go-holder"></div>
      <div class="board-status info go-status">À toi de jouer : clique sur une intersection.</div>
      <div class="go-controls"><button class="btn small" data-a="hint">💡 Indice</button><button class="btn small" data-a="sol">👁 Solution</button><button class="btn small" data-a="reset">↺ Recommencer</button></div></div>`);
    const status = wrap.querySelector('.go-status');
    const setStatus = (t, c) => { status.innerHTML = t; status.className = 'board-status go-status ' + (c || 'info'); };
    let board, last, found, done, busy, marks, left;
    const wins = d => winningMoves(board, Object.assign({}, p, { depth: d }));
    // coups gagnants les plus rapides (pour la solution)
    const fastest = () => { for (let d = 1; d <= left; d++) { const w = wins(d); if (w.length) return w; } return []; };
    const v = boardView(click);
    wrap.querySelector('.go-holder').appendChild(v.el);
    const draw = () => v.draw({ board, last, marks, ghost: done ? 0 : me });
    function reset() {
      board = Board.from(n, b.black, b.white); last = -1; found = 0; done = false; busy = false; marks = new Map(); left = p.depth;
      if (b.showTarget !== false && b.target) marks.set(coord(b.target, n), { t: 'tri' });
      draw(); setStatus('À toi de jouer : clique sur une intersection.');
    }
    function win() {
      done = true; draw();
      setStatus('✅ ' + (b.success || 'Bravo, problème résolu !'), 'ok');
      if (onDone) onDone();
    }
    function targetGone() { return board.g[coord(p.target, n)] !== (p.goal === 'live' ? me : opp); }
    function click(i) {
      if (done || busy) return;
      const test = board.clone();
      if (test.play(i, me) === null) { setStatus('Coup interdit ici (intersection occupée, suicide ou ko).', 'ko'); return; }
      const good = wins(left).includes(i);
      if (!good) {
        busy = true;
        const keep = board; board = test; last = i; draw();
        setStatus('❌ ' + (b.wrongText || 'Ce coup ne fonctionne pas : l\'adversaire peut s\'en sortir. Réessaie !'), 'ko');
        setTimeout(() => { board = keep; last = -1; busy = false; draw(); }, 1300);
        return;
      }
      board = test; last = i; marks = new Map();
      if (p.goal === 'capture' && targetGone()) return win();
      found++;
      if (p.goal !== 'capture' && found >= need) return win();
      busy = true; draw();
      setStatus('👍 Bon coup ! L\'adversaire répond…', 'ok');
      setTimeout(() => {
        const r = bestReply(board, Object.assign({}, p, { depth: left - 1 }));
        board.play(r, opp); last = r; busy = false; left = Math.max(1, left - 2);
        if (p.goal === 'live' && targetGone()) { setStatus('Ton groupe a été capturé.', 'ko'); done = true; draw(); return; }
        draw(); setStatus('Continue : à toi de jouer.');
      }, 550);
    }
    wrap.querySelector('[data-a="reset"]').onclick = reset;
    wrap.querySelector('[data-a="hint"]').onclick = () => { if (!done) setStatus('💡 ' + (b.hint || 'Compte les libertés des pierres marquées.')); };
    wrap.querySelector('[data-a="sol"]').onclick = () => {
      if (done || busy) return;
      const w = p.goal === 'live' ? wins(left) : fastest();
      marks = new Map(w.map(i => [i, { t: 'circle', color: '#16a34a' }]));
      draw();
      setStatus(w.length ? `Le${w.length > 1 ? 's' : ''} bon${w.length > 1 ? 's' : ''} coup${w.length > 1 ? 's' : ''} : <strong>${w.map(i => coordName(i, n)).join(', ')}</strong> (entouré${w.length > 1 ? 's' : ''} en vert).` : 'Aucun coup gagnant depuis cette position : recommence.', 'info');
    };
    reset();
    return wrap;
  }

  // ---------- Bloc : partie ----------
  // mode 'atari' : premier à capturer gagne, contre l'ordinateur ; mode 'libre' : deux joueurs + comptage
  function createGame(b) {
    const mode = b.mode || 'atari';
    let n = b.size || (mode === 'atari' ? 7 : 9);
    const wrap = h(`<div class="go-block go-game">
      <div class="go-prob-head"><strong>${mode === 'atari' ? '🎯 Partie de capture contre l\'ordinateur' : '⚔️ Partie libre à deux joueurs'}</strong></div>
      <p class="go-prompt">${mode === 'atari' ? 'Le premier qui capture au moins une pierre gagne. Tu joues Noir et commences.' : 'Jouez chacun votre tour sur le même écran. Quand les deux joueurs passent, cliquez sur les groupes morts puis comptez.'}</p>
      <div class="go-game-opts">${mode === 'atari' ? '<label>Taille <select data-f="size"><option value="7">7×7</option><option value="9">9×9</option></select></label><label><input type="checkbox" data-f="cross" checked> Départ en croix</label>' : '<label>Taille <select data-f="size"><option value="9">9×9</option><option value="13">13×13</option><option value="19">19×19</option></select></label>'}</div>
      <div class="go-holder"></div>
      <div class="board-status info go-status"></div>
      <div class="go-controls">${mode === 'libre' ? '<button class="btn small" data-a="pass">Passer</button><button class="btn small" data-a="count">Compter les points</button>' : ''}<button class="btn small" data-a="undo">↶ Annuler</button><button class="btn small primary" data-a="new">Nouvelle partie</button></div>
      <div class="go-score-holder"></div></div>`);
    const status = wrap.querySelector('.go-status');
    const setStatus = (t, c) => { status.innerHTML = t; status.className = 'board-status go-status ' + (c || 'info'); };
    let board, turn, hist, last, over, passes, marking, dead;
    const v = boardView(click);
    wrap.querySelector('.go-holder').appendChild(v.el);
    const draw = (owner) => v.draw({ board, last, ghost: over || marking ? 0 : turn, dead, owner });
    const capsTxt = () => `Captures : ⚫ ${board.caps[BLACK]} · ⚪ ${board.caps[WHITE]}`;
    function start() {
      const sel = wrap.querySelector('[data-f="size"]'); n = Number(sel.value);
      board = new Board(n); turn = BLACK; hist = []; last = -1; over = false; passes = 0; marking = false; dead = new Set();
      wrap.querySelector('.go-score-holder').innerHTML = '';
      if (mode === 'atari' && wrap.querySelector('[data-f="cross"]').checked) {
        const c = Math.floor(n / 2); const at = (x, y) => y * n + x;
        board.g[at(c, c)] = WHITE; board.g[at(c + 1, c + 1)] = WHITE; board.g[at(c + 1, c)] = BLACK; board.g[at(c, c + 1)] = BLACK;
      }
      draw(); setStatus(mode === 'atari' ? 'À toi (Noir) de jouer.' : `Au tour de ⚫ Noir. ${capsTxt()}`);
    }
    function after(cap, who) {
      if (mode === 'atari' && cap.length) {
        over = true; draw();
        setStatus(who === BLACK ? '🎉 Tu as capturé ! Tu gagnes la partie.' : '😮 L\'ordinateur a capturé : il gagne. Retente ta chance !', who === BLACK ? 'ok' : 'ko');
        return true;
      }
      return false;
    }
    function click(i) {
      if (over) return;
      if (marking) {
        if (!board.g[i]) return;
        board.group(i).stones.forEach(s => (dead.has(s) ? dead.delete(s) : dead.add(s)));
        draw(); return;
      }
      if (mode === 'atari' && turn !== BLACK) return;
      const snap = board.clone();
      const cap = board.play(i, turn);
      if (cap === null) { setStatus('Coup interdit (intersection occupée, suicide ou ko).', 'ko'); return; }
      hist.push(snap); last = i; passes = 0;
      if (after(cap, turn)) return;
      turn = other(turn); draw();
      if (mode === 'atari') {
        setStatus('L\'ordinateur réfléchit…');
        setTimeout(() => {
          const m = aiMove(board, WHITE);
          if (m < 0) { over = true; setStatus('L\'ordinateur ne peut plus jouer : égalité.', 'info'); return; }
          const c2 = board.play(m, WHITE); last = m;
          if (after(c2, WHITE)) return;
          turn = BLACK; draw(); setStatus('À toi (Noir) de jouer.');
        }, 350);
      } else setStatus(`Au tour de ${turn === BLACK ? '⚫ Noir' : '⚪ Blanc'}. ${capsTxt()}`);
    }
    wrap.querySelector('[data-a="new"]').onclick = start;
    wrap.querySelector('[data-f="size"]').onchange = start;
    const cross = wrap.querySelector('[data-f="cross"]'); if (cross) cross.onchange = start;
    wrap.querySelector('[data-a="undo"]').onclick = () => {
      if (marking || !hist.length) return;
      board = hist.pop();
      if (mode === 'atari' && hist.length && !over) board = hist.pop();
      if (mode === 'atari' && over && turn === WHITE) { /* rien */ }
      over = false; last = -1; turn = mode === 'atari' ? BLACK : other(turn);
      if (mode === 'atari') turn = BLACK;
      draw(); setStatus(mode === 'atari' ? 'À toi (Noir) de jouer.' : `Au tour de ${turn === BLACK ? '⚫ Noir' : '⚪ Blanc'}.`);
    };
    const pass = wrap.querySelector('[data-a="pass"]');
    if (pass) pass.onclick = () => {
      if (over || marking) return;
      hist.push(board.clone()); board.play(-1, turn); passes++; last = -1;
      turn = other(turn);
      if (passes >= 2) { marking = true; draw(); setStatus('Les deux joueurs ont passé. Clique sur les groupes <strong>morts</strong> (ils deviennent transparents), puis sur « Compter les points ».'); }
      else { draw(); setStatus(`${turn === BLACK ? '⚪ Blanc' : '⚫ Noir'} a passé. Au tour de ${turn === BLACK ? '⚫ Noir' : '⚪ Blanc'}.`); }
    };
    const count = wrap.querySelector('[data-a="count"]');
    if (count) count.onclick = () => {
      const sc = score(board, dead, 7.5);
      marking = true; draw(sc.owner);
      wrap.querySelector('.go-score-holder').innerHTML = scoreTable(sc) + '<p class="go-caption">Comptage par zone (règles chinoises) : pierres vivantes + territoire, komi de 7,5 pour Blanc. Clique encore sur des groupes pour corriger, puis recompte.</p>';
      setStatus('Score calculé ci-dessous. Les petits carrés montrent à qui appartient chaque intersection.', 'ok');
    };
    start();
    return wrap;
  }

  window.Go = {
    Board, BLACK, WHITE, coord, coordName, list, score, canCapture, winningMoves, bestReply, aiMove, parseMoves,
    createBoard, createSequence, createProblem, createGame
  };
})();

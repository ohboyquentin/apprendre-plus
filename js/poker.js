/*
 * Poker (Texas Hold'em) : cartes, évaluation des mains (7 cartes), équité,
 * grilles de mains de départ et exercices.
 * Notation des cartes : rang (2-9, T=10, J, Q, K, A) + couleur (s=♠ pique, h=♥ cœur, d=♦ carreau, c=♣ trèfle).
 * Exemple : "As Kd" = As de pique, Roi de carreau.
 */
(function () {
  const RANKS = '23456789TJQKA';
  const SUITS = 'shdc';
  const SUIT_SYM = { s: '♠', h: '♥', d: '♦', c: '♣' };
  const RANK_SHOW = r => (r === 'T' ? '10' : r);
  const RANK_FR = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Valet', 'Dame', 'Roi', 'As'];
  const RANK_FR_PL = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Valets', 'Dames', 'Rois', 'As'];
  const de = r => (r === 12 ? "d'As" : 'de ' + RANK_FR_PL[r]);
  const aux = r => 'aux ' + RANK_FR_PL[r];
  const par = r => 'par les ' + RANK_FR_PL[r];
  const CAT = ['Carte haute', 'Paire', 'Double paire', 'Brelan', 'Quinte', 'Couleur', 'Full', 'Carré', 'Quinte flush'];

  // ---------- Cartes ----------
  const card = s => RANKS.indexOf(s[0].toUpperCase()) * 4 + SUITS.indexOf(s[1].toLowerCase());
  function parseCards(str) {
    if (Array.isArray(str)) return str.slice();
    const t = String(str || '').replace(/10/g, 'T').replace(/[\s,]+/g, '');
    if (t.length % 2) throw new Error('Cartes invalides : ' + str);
    const out = [];
    for (let i = 0; i < t.length; i += 2) {
      const c = card(t.slice(i, i + 2));
      if (c < 0 || isNaN(c) || RANKS.indexOf(t[i].toUpperCase()) < 0 || SUITS.indexOf(t[i + 1].toLowerCase()) < 0) throw new Error('Carte invalide : ' + t.slice(i, i + 2));
      out.push(c);
    }
    if (new Set(out).size !== out.length) throw new Error('Carte en double');
    return out;
  }
  const rankOf = c => c >> 2, suitOf = c => c & 3;
  const cardStr = c => RANKS[rankOf(c)] + SUITS[suitOf(c)];

  // ---------- Évaluation (5 à 7 cartes) ----------
  function straightTop(m) {
    for (let t = 12; t >= 4; t--) if (((m >> (t - 4)) & 31) === 31) return t;
    if ((m & 15) === 15 && (m >> 12) & 1) return 3; // A-2-3-4-5 (la « roue »)
    return -1;
  }
  const topBits = (m, n, excl) => { const r = []; for (let i = 12; i >= 0 && r.length < n; i--) if ((m >> i) & 1 && !(excl || []).includes(i)) r.push(i); return r; };
  function score(cat, arr) { let v = cat; for (let i = 0; i < 5; i++) v = v * 16 + (arr[i] !== undefined ? arr[i] + 1 : 0); return v; }
  function evaluate(cs) {
    const cnt = new Array(13).fill(0), sm = [0, 0, 0, 0];
    let mask = 0, flushMask = 0;
    for (const c of cs) { const r = c >> 2; cnt[r]++; sm[c & 3] |= 1 << r; mask |= 1 << r; }
    for (let s = 0; s < 4; s++) {
      let m = sm[s], n = 0; while (m) { n += m & 1; m >>= 1; }
      if (n >= 5) { const sf = straightTop(sm[s]); if (sf >= 0) return score(8, [sf]); flushMask = sm[s]; }
    }
    const trips = [], pairs = [];
    for (let r = 12; r >= 0; r--) {
      if (cnt[r] === 4) return score(7, [r, topBits(mask, 1, [r])[0]]);
      if (cnt[r] === 3) trips.push(r); else if (cnt[r] === 2) pairs.push(r);
    }
    if (trips.length && (trips.length > 1 || pairs.length)) {
      const p = Math.max(trips.length > 1 ? trips[1] : -1, pairs.length ? pairs[0] : -1);
      return score(6, [trips[0], p]);
    }
    if (flushMask) return score(5, topBits(flushMask, 5));
    const st = straightTop(mask);
    if (st >= 0) return score(4, [st]);
    if (trips.length) return score(3, [trips[0]].concat(topBits(mask, 2, [trips[0]])));
    if (pairs.length >= 2) return score(2, [pairs[0], pairs[1]].concat(topBits(mask, 1, [pairs[0], pairs[1]])));
    if (pairs.length) return score(1, [pairs[0]].concat(topBits(mask, 3, [pairs[0]])));
    return score(0, topBits(mask, 5));
  }
  const category = sc => Math.floor(sc / 1048576);
  const digits = sc => { const d = []; let v = sc; for (let i = 0; i < 5; i++) { d.unshift((v % 16) - 1); v = Math.floor(v / 16); } return d; };
  function describe(sc) {
    const cat = category(sc), d = digits(sc);
    switch (cat) {
      case 8: return d[0] === 12 ? 'Quinte flush royale' : 'Quinte flush ' + (d[0] === 3 ? 'au 5' : 'au ' + RANK_FR[d[0]]);
      case 7: return 'Carré ' + de(d[0]);
      case 6: return 'Full ' + aux(d[0]) + ' ' + par(d[1]);
      case 5: return 'Couleur ' + (d[0] === 12 ? "à l'As" : 'au ' + RANK_FR[d[0]]);
      case 4: return 'Quinte ' + (d[0] === 3 ? 'au 5 (la « roue »)' : (d[0] === 12 ? "à l'As" : 'au ' + RANK_FR[d[0]]));
      case 3: return 'Brelan ' + de(d[0]);
      case 2: return 'Double paire ' + RANK_FR_PL[d[0]] + ' et ' + RANK_FR_PL[d[1]];
      case 1: return 'Paire ' + de(d[0]);
      default: return 'Carte haute ' + (d[0] === 12 ? 'As' : RANK_FR[d[0]]);
    }
  }
  function bestFive(cs) {
    const target = evaluate(cs);
    if (cs.length <= 5) return cs.slice();
    const n = cs.length;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) for (let e = d + 1; e < n; e++) {
      const f = [cs[a], cs[b], cs[c], cs[d], cs[e]];
      if (evaluate(f) === target) return f;
    }
    return cs.slice(0, 5);
  }

  // ---------- Équité ----------
  function equity(hero, villain, board, iters) {
    // villain = null → main aléatoire
    const used = new Set(hero.concat(villain || [], board));
    const deck = []; for (let c = 0; c < 52; c++) if (!used.has(c)) deck.push(c);
    let win = 0, tie = 0, total = 0;
    const need = 5 - board.length;
    const run = (extra, vill) => {
      const b = board.concat(extra);
      const h = evaluate(hero.concat(b)), v = evaluate(vill.concat(b));
      if (h > v) win++; else if (h === v) tie++;
      total++;
    };
    if (villain && need <= 2) { // énumération exacte
      if (need === 0) run([], villain);
      else if (need === 1) deck.forEach(c => run([c], villain));
      else for (let i = 0; i < deck.length; i++) for (let j = i + 1; j < deck.length; j++) run([deck[i], deck[j]], villain);
      return { win: win / total, tie: tie / total, lose: 1 - (win + tie) / total, exact: true, total };
    }
    iters = iters || 30000;
    const d = deck.slice(), take = need + (villain ? 0 : 2);
    for (let it = 0; it < iters; it++) {
      for (let k = 0; k < take; k++) { const j = k + Math.floor(Math.random() * (d.length - k)); const t = d[k]; d[k] = d[j]; d[j] = t; }
      const vill = villain || [d[need], d[need + 1]];
      run(d.slice(0, need), vill);
    }
    return { win: win / total, tie: tie / total, lose: 1 - (win + tie) / total, exact: false, total };
  }

  // ---------- Mains de départ et ranges ----------
  const GRID = 'AKQJT98765432';
  const handCode = (c1, c2) => {
    let r1 = rankOf(c1), r2 = rankOf(c2);
    if (r1 < r2) [r1, r2] = [r2, r1];
    if (r1 === r2) return RANKS[r1] + RANKS[r2];
    return RANKS[r1] + RANKS[r2] + (suitOf(c1) === suitOf(c2) ? 's' : 'o');
  };
  const combos = code => (code.length === 2 ? 6 : code[2] === 's' ? 4 : 12);
  function parseRange(str) {
    const set = new Set();
    const R = ch => RANKS.indexOf(ch);
    str.split(',').map(t => t.trim()).filter(Boolean).forEach(t => {
      let m;
      if ((m = t.match(/^([2-9TJQKA])\1(\+)?$/))) {
        for (let r = R(m[1]); r <= (m[2] ? 12 : R(m[1])); r++) set.add(RANKS[r] + RANKS[r]);
      } else if ((m = t.match(/^([2-9TJQKA])([2-9TJQKA])([so])?-\1([2-9TJQKA])\3?$/))) {
        const hi = R(m[1]), a = R(m[2]), b = R(m[4]);
        for (let r = Math.min(a, b); r <= Math.max(a, b); r++) (m[3] ? [m[3]] : ['s', 'o']).forEach(x => set.add(RANKS[hi] + RANKS[r] + x));
      } else if ((m = t.match(/^([2-9TJQKA])([2-9TJQKA])([so])?(\+)?$/))) {
        const hi = R(m[1]), lo = R(m[2]);
        for (let r = lo; r <= (m[4] ? hi - 1 : lo); r++) (m[3] ? [m[3]] : ['s', 'o']).forEach(x => set.add(RANKS[hi] + RANKS[r] + x));
      } else throw new Error('Range invalide : ' + t);
    });
    return set;
  }
  const rangePct = set => [...set].reduce((a, c) => a + combos(c), 0) / 1326 * 100;

  // Ranges d'ouverture simplifiées (table à 6 joueurs, tout le monde s'est couché avant toi)
  const POSITIONS = [
    { id: 'UTG', name: 'UTG (premier de parole)', range: '55+, A2s+, K9s+, Q9s+, J9s+, T9s, 98s, 87s, 76s, ATo+, KJo+, QJo' },
    { id: 'HJ', name: 'HJ (hijack)', range: '33+, A2s+, K8s+, Q9s+, J9s+, T8s+, 97s+, 86s+, 76s, 65s, A9o+, KTo+, QTo+, JTo' },
    { id: 'CO', name: 'CO (cutoff)', range: '22+, A2s+, K5s+, Q8s+, J8s+, T8s+, 97s+, 86s+, 75s+, 65s, 54s, A7o+, A5o, K9o+, Q9o+, J9o+, T9o' },
    { id: 'BTN', name: 'BTN (bouton)', range: '22+, A2s+, K2s+, Q4s+, J6s+, T6s+, 96s+, 85s+, 74s+, 64s+, 53s+, 43s, A2o+, K8o+, Q9o+, J8o+, T8o+, 98o, 87o' },
    { id: 'SB', name: 'SB (petite blinde)', range: '22+, A2s+, K4s+, Q6s+, J7s+, T7s+, 97s+, 86s+, 75s+, 65s, 54s, A4o+, K9o+, Q9o+, J9o+, T9o' }
  ];
  POSITIONS.forEach(p => { p.set = parseRange(p.range); p.pct = rangePct(p.set); });

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const pct = x => (x * 100).toFixed(1).replace('.', ',') + ' %';

  function cardHTML(c, opts) {
    opts = opts || {};
    if (c === null || c === undefined) return '<span class="pk-card back"></span>';
    const s = SUITS[suitOf(c)], r = RANKS[rankOf(c)];
    return `<span class="pk-card s-${s}${opts.dim ? ' dim' : ''}${opts.hl ? ' hl' : ''}"><span class="r">${RANK_SHOW(r)}</span><span class="su">${SUIT_SYM[s]}</span></span>`;
  }
  const cardsHTML = (cs, best) => cs.map(c => cardHTML(c, best ? { dim: !best.includes(c), hl: best.includes(c) } : null)).join('');

  // Bloc statique : une ou plusieurs rangées de cartes, avec la combinaison obtenue
  function createCards(b) {
    const rows = (b.rows || [{ cards: b.cards }]).map(r => ({ label: r.label, cards: parseCards(r.cards), board: !!r.board }));
    const wrap = h(`<div class="pk-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="pk-rows"></div>${b.caption ? `<p class="pk-caption">${b.caption}</p>` : ''}</div>`);
    const box = wrap.querySelector('.pk-rows');
    const board = rows.filter(r => r.board).flatMap(r => r.cards);
    rows.forEach(r => {
      let label = '';
      if (b.evaluate && !r.board && r.cards.length + board.length >= 5) {
        const all = r.cards.concat(board);
        label = describe(evaluate(all));
      } else if (b.evaluate && rows.length === 1 && r.cards.length >= 5) {
        label = describe(evaluate(r.cards));
      }
      box.appendChild(h(`<div class="pk-row${r.board ? ' pk-board' : ''}">${r.label ? `<span class="pk-lbl">${r.label}</span>` : ''}<span class="pk-hand">${cardsHTML(r.cards)}</span>${label ? `<span class="pk-res">${label}</span>` : ''}</div>`));
    });
    return wrap;
  }

  // Le classement des combinaisons
  const RANKING = [
    ['Quinte flush royale', 'As Ks Qs Js Ts', 'As, Roi, Dame, Valet, 10 de la même couleur.', '0,003 %'],
    ['Quinte flush', '9h 8h 7h 6h 5h', 'Cinq cartes qui se suivent, de la même couleur.', '0,03 %'],
    ['Carré', 'Qc Qd Qh Qs 7d', 'Quatre cartes de même valeur.', '0,17 %'],
    ['Full', 'Kh Kc Kd 4s 4h', 'Un brelan et une paire.', '2,6 %'],
    ['Couleur', 'Ad Jd 8d 5d 2d', 'Cinq cartes de la même couleur (♠, ♥, ♦ ou ♣).', '3,0 %'],
    ['Quinte (suite)', 'Ts 9d 8c 7h 6s', 'Cinq cartes qui se suivent, de couleurs différentes.', '4,6 %'],
    ['Brelan', '7s 7h 7d Kc 2h', 'Trois cartes de même valeur.', '4,8 %'],
    ['Double paire', 'Jh Jc 5s 5d Ac', 'Deux paires différentes.', '23,5 %'],
    ['Paire', 'Ah Ad 9c 6s 3h', 'Deux cartes de même valeur.', '43,8 %'],
    ['Carte haute', 'Kd Js 8h 4c 2s', 'Rien de tout ça : la plus haute carte compte.', '17,4 %']
  ];
  function createRanking() {
    const wrap = h(`<div class="pk-block"><h4>Le classement des combinaisons (de la plus forte à la plus faible)</h4><div class="pk-ranking"></div>
      <p class="pk-caption">La dernière colonne donne la probabilité d'obtenir chaque combinaison avec 7 cartes (tes 2 cartes + les 5 du tableau).</p></div>`);
    const box = wrap.querySelector('.pk-ranking');
    RANKING.forEach((r, i) => box.appendChild(h(`<div class="pk-rank-row"><span class="pk-rank-n">${i + 1}</span><span class="pk-rank-name"><strong>${r[0]}</strong><span>${r[2]}</span></span><span class="pk-hand small">${cardsHTML(parseCards(r[1]))}</span><span class="pk-rank-p">${r[3]}</span></div>`)));
    return wrap;
  }

  // Grille 13×13 des mains de départ
  function gridHTML(set, opts) {
    opts = opts || {};
    let s = '<div class="pk-grid">';
    for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
      const a = GRID[i], b = GRID[j];
      const code = i === j ? a + b : i < j ? a + b + 's' : b + a + 'o';
      const kind = i === j ? 'pair' : i < j ? 'suited' : 'off';
      s += `<span class="pk-cell ${kind}${set && set.has(code) ? ' in' : ''}${opts.mark === code ? ' mark' : ''}" data-code="${code}">${code}</span>`;
    }
    return s + '</div>';
  }
  function createRangeChart(b) {
    const positions = b.positions ? POSITIONS.filter(p => b.positions.includes(p.id)) : POSITIONS;
    const wrap = h(`<div class="pk-block"><h4>${b.title || 'Les mains à jouer selon la position'}</h4>
      ${b.custom ? '' : `<div class="pk-tabs">${positions.map((p, i) => `<button class="pk-tab${i === positions.length - 1 && !b.start ? ' active' : ''}${b.start === p.id ? ' active' : ''}" data-id="${p.id}">${p.id}</button>`).join('')}</div>`}
      <div class="pk-range-info"></div><div class="pk-grid-holder"></div>
      <div class="pk-legend"><span><i class="in"></i> Relancer</span><span><i></i> Se coucher</span><span class="muted">Diagonale : paires · au-dessus : assorties (s) · en dessous : dépareillées (o)</span></div>
      ${b.caption ? `<p class="pk-caption">${b.caption}</p>` : ''}</div>`);
    const info = wrap.querySelector('.pk-range-info'), holder = wrap.querySelector('.pk-grid-holder');
    function show(p) {
      const set = p ? p.set : parseRange(b.custom);
      holder.innerHTML = gridHTML(set);
      info.innerHTML = p ? `<strong>${p.name}</strong> : ${pct(p.pct / 100)} des mains · <code>${p.range}</code>` : `<strong>${pct(rangePct(set) / 100)}</strong> des mains · <code>${b.custom}</code>`;
      wrap.querySelectorAll('.pk-tab').forEach(t => t.classList.toggle('active', p && t.dataset.id === p.id));
    }
    wrap.querySelectorAll('.pk-tab').forEach(t => { t.onclick = () => show(POSITIONS.find(p => p.id === t.dataset.id)); });
    show(b.custom ? null : POSITIONS.find(p => p.id === (b.start || positions[positions.length - 1].id)));
    return wrap;
  }

  // Calculateur d'équité
  function createEquity(b) {
    const presets = b.presets || [['As Ad', 'Ks Kd', ''], ['As Kh', 'Qc Qd', ''], ['Jh Th', 'Ac Kd', ''], ['As Ks', 'Qd Qc', '2s 7s Jd'], ['Ah 5h', 'Kc Kd', 'Qh 8h 3c Td']];
    const wrap = h(`<div class="pk-block"><h4>🧮 Calculateur d'équité</h4>
      <div class="pk-eq-form">
        <label>Ta main <input data-f="hero" value="${presets[0][0]}" placeholder="ex. As Kd"></label>
        <label>Adversaire <input data-f="vill" value="${presets[0][1]}" placeholder="vide = main au hasard"></label>
        <label>Tableau <input data-f="board" value="${presets[0][2]}" placeholder="0, 3, 4 ou 5 cartes"></label>
        <button class="btn primary" data-a="go">Calculer</button>
      </div>
      <div class="pk-presets">${presets.map((p, i) => `<button class="btn small" data-p="${i}">${p[0]} vs ${p[1] || '?'}${p[2] ? ' | ' + p[2] : ''}</button>`).join('')}</div>
      <div class="pk-eq-cards"></div>
      <div class="pk-eq-result"></div>
      <p class="pk-caption">Écris les cartes ainsi : rang (2-9, T ou 10, J, Q, K, A) + couleur (s = ♠, h = ♥, d = ♦, c = ♣). Laisse « Adversaire » vide pour l'opposer à une main au hasard.</p></div>`);
    const f = k => wrap.querySelector(`[data-f="${k}"]`);
    const res = wrap.querySelector('.pk-eq-result'), cardsBox = wrap.querySelector('.pk-eq-cards');
    function go() {
      try {
        const hero = parseCards(f('hero').value), vill = f('vill').value.trim() ? parseCards(f('vill').value) : null, board = parseCards(f('board').value);
        if (hero.length !== 2) throw new Error('Ta main doit contenir 2 cartes.');
        if (vill && vill.length !== 2) throw new Error("La main de l'adversaire doit contenir 2 cartes.");
        if (![0, 3, 4, 5].includes(board.length)) throw new Error('Le tableau doit contenir 0, 3, 4 ou 5 cartes.');
        const all = hero.concat(vill || [], board);
        if (new Set(all).size !== all.length) throw new Error('Une même carte apparaît deux fois.');
        cardsBox.innerHTML = `<div class="pk-row"><span class="pk-lbl">Toi</span><span class="pk-hand">${cardsHTML(hero)}</span></div>
          <div class="pk-row"><span class="pk-lbl">Adversaire</span><span class="pk-hand">${vill ? cardsHTML(vill) : cardHTML(null) + cardHTML(null)}</span></div>
          ${board.length ? `<div class="pk-row pk-board"><span class="pk-lbl">Tableau</span><span class="pk-hand">${cardsHTML(board)}</span></div>` : ''}`;
        res.innerHTML = '<p class="pk-caption">Calcul en cours…</p>';
        setTimeout(() => {
          const r = equity(hero, vill, board, 40000);
          const eq = r.win + r.tie / 2;
          res.innerHTML = `<div class="pk-eq-bar"><span style="width:${eq * 100}%"></span></div>
            <div class="pk-eq-nums"><span><strong>Toi : ${pct(eq)}</strong></span><span>Adversaire : ${pct(1 - eq)}</span></div>
            <p class="pk-caption">Victoire ${pct(r.win)} · égalité ${pct(r.tie)} · défaite ${pct(r.lose)} — ${r.exact ? `calcul exact sur ${r.total} tableaux possibles` : `simulation de ${r.total.toLocaleString('fr-FR')} tableaux au hasard (±0,5 %)`}.</p>`;
        }, 30);
      } catch (e) { res.innerHTML = `<div class="board-status ko">${e.message}</div>`; }
    }
    wrap.querySelector('[data-a="go"]').onclick = go;
    wrap.querySelectorAll('[data-p]').forEach(btn => { btn.onclick = () => { const p = presets[Number(btn.dataset.p)]; f('hero').value = p[0]; f('vill').value = p[1]; f('board').value = p[2]; go(); }; });
    wrap.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }));
    setTimeout(go, 50);
    return wrap;
  }

  // ======================= EXERCICES =======================
  function drillShell(b, title, onDone) {
    const total = b.count || 10;
    const wrap = h(`<div class="pk-block drill">
      <div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="pk-caption">${b.prompt}</p>` : ''}
      <div class="drill-stage"></div><div class="drill-answers"></div>
      <div class="board-status info drill-status"></div></div>`);
    const st = { n: 0, ok: 0, answered: false };
    const score = wrap.querySelector('.drill-score'), status = wrap.querySelector('.drill-status');
    const upd = () => { score.textContent = `Question ${Math.min(st.n + 1, total)}/${total} · ✅ ${st.ok}`; };
    const api = {
      wrap, st,
      stage: wrap.querySelector('.drill-stage'), answers: wrap.querySelector('.drill-answers'),
      setStatus(t, c) { status.innerHTML = t; status.className = 'board-status drill-status ' + (c || 'info'); },
      // options : [{label, good}] ; explain : texte affiché après la réponse
      options(opts, explain) {
        opts.forEach(o => {
          const btn = h(`<button class="btn opt-btn">${o.label}</button>`);
          btn.onclick = () => {
            if (st.answered) return;
            st.answered = true;
            if (o.good) st.ok++;
            btn.classList.add(o.good ? 'good' : 'bad');
            if (!o.good) [...api.answers.querySelectorAll('.opt-btn')][opts.findIndex(x => x.good)].classList.add('good');
            api.setStatus((o.good ? '✅ ' : '❌ ') + (typeof explain === 'function' ? explain() : explain), o.good ? 'ok' : 'ko');
            if (api.onAnswer) api.onAnswer();
            const next = h(`<button class="btn small primary next-btn">${st.n + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}</button>`);
            next.onclick = () => { st.n++; api.next(); };
            api.answers.appendChild(next);
            upd();
          };
          api.answers.appendChild(btn);
        });
      },
      next() {
        api.onAnswer = null;
        if (st.n >= total) {
          const p = Math.round(st.ok / total * 100);
          api.stage.innerHTML = ''; api.answers.innerHTML = ''; score.textContent = '';
          api.setStatus(`${p >= 80 ? '🎉' : '💪'} Score : ${st.ok}/${total} (${p} %)${p >= 80 ? ' — exercice réussi !' : ' — vise 80 % pour valider.'}`, p >= 80 ? 'ok' : 'ko');
          if (p >= 80 && onDone) onDone();
          const again = h('<button class="btn small primary">↺ Nouvelle série</button>');
          again.onclick = () => { st.n = 0; st.ok = 0; api.next(); };
          api.answers.appendChild(again);
          return;
        }
        st.answered = false; api.answers.innerHTML = '';
        api.setStatus(b.waitText || 'Choisis ta réponse.');
        upd(); api.ask();
      }
    };
    return api;
  }
  const newDeck = () => shuffle(Array.from({ length: 52 }, (_, i) => i));

  // Quelle est la combinaison ? (2 cartes + tableau de 5)
  function createHandNameDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Quelle est ta meilleure combinaison ?', onDone);
    d.ask = () => {
      const want = Math.floor(Math.random() * 9);
      let deck, hole, board, sc;
      for (let t = 0; t < 20000; t++) {
        deck = newDeck(); hole = deck.slice(0, 2); board = deck.slice(2, 7);
        sc = evaluate(hole.concat(board));
        if (category(sc) === want) break;
      }
      d.stage.innerHTML = `<div class="pk-rows"><div class="pk-row"><span class="pk-lbl">Ta main</span><span class="pk-hand">${cardsHTML(hole)}</span></div>
        <div class="pk-row pk-board"><span class="pk-lbl">Tableau</span><span class="pk-hand">${cardsHTML(board)}</span></div></div>`;
      const cat = category(sc);
      d.options(CAT.map((name, i) => ({ label: name, good: i === cat })), () => {
        const best = bestFive(hole.concat(board));
        d.stage.querySelectorAll('.pk-hand').forEach((el, k) => { el.innerHTML = cardsHTML(k === 0 ? hole : board, best); });
        return `${describe(sc)}. Les 5 cartes utilisées sont mises en avant.`;
      });
    };
    d.next();
    return d.wrap;
  }

  // Qui gagne ?
  function createShowdownDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Qui remporte le pot ?', onDone);
    d.ask = () => {
      let deck, p1, p2, board, s1, s2;
      const close = Math.random() < 0.6;
      for (let t = 0; t < 5000; t++) {
        deck = newDeck(); p1 = deck.slice(0, 2); p2 = deck.slice(2, 4); board = deck.slice(4, 9);
        s1 = evaluate(p1.concat(board)); s2 = evaluate(p2.concat(board));
        if (!close || category(s1) === category(s2)) break;
      }
      d.stage.innerHTML = `<div class="pk-rows">
        <div class="pk-row"><span class="pk-lbl">Joueur 1</span><span class="pk-hand" data-k="1">${cardsHTML(p1)}</span></div>
        <div class="pk-row"><span class="pk-lbl">Joueur 2</span><span class="pk-hand" data-k="2">${cardsHTML(p2)}</span></div>
        <div class="pk-row pk-board"><span class="pk-lbl">Tableau</span><span class="pk-hand">${cardsHTML(board)}</span></div></div>`;
      const win = s1 > s2 ? 0 : s2 > s1 ? 1 : 2;
      const five = pl => '<strong>' + bestFive(pl.concat(board)).map(c => RANK_SHOW(RANKS[rankOf(c)])).sort((x, y) => RANKS.indexOf(y.replace('10', 'T')) - RANKS.indexOf(x.replace('10', 'T'))).join('-') + '</strong>';
      d.options([{ label: 'Joueur 1', good: win === 0 }, { label: 'Joueur 2', good: win === 1 }, { label: 'Égalité (partage)', good: win === 2 }], () => {
        const rows = d.stage.querySelectorAll('.pk-row');
        rows[0].insertAdjacentHTML('beforeend', `<span class="pk-res${win === 0 ? ' win' : ''}">${describe(s1)}</span>`);
        rows[1].insertAdjacentHTML('beforeend', `<span class="pk-res${win === 1 ? ' win' : ''}">${describe(s2)}</span>`);
        const why = win === 2 ? 'Les deux joueurs ont exactement la même combinaison de 5 cartes : le pot est partagé.'
          : category(s1) !== category(s2) ? `${describe(win === 0 ? s1 : s2)} bat ${describe(win === 0 ? s2 : s1).toLowerCase()}.`
          : `Même type de combinaison : on compare les 5 cartes utilisées une par une. Joueur 1 : ${five(p1)} · Joueur 2 : ${five(p2)}.${describe(s1) === describe(s2) ? ' Le kicker fait la différence.' : ''}`;
        return `${win === 2 ? 'Égalité' : 'Joueur ' + (win + 1) + ' gagne'}. ${why}`;
      });
    };
    d.next();
    return d.wrap;
  }

  // Compter les outs (au turn, main adverse connue)
  function createOutsDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Combien as-tu d\'outs ?', onDone);
    d.ask = () => {
      let deck, hero, vill, board, outs = [];
      for (let t = 0; t < 20000; t++) {
        deck = newDeck(); hero = deck.slice(0, 2); vill = deck.slice(2, 4); board = deck.slice(4, 8);
        if (evaluate(hero.concat(board)) >= evaluate(vill.concat(board))) continue;
        outs = deck.slice(8).filter(c => evaluate(hero.concat(board, [c])) > evaluate(vill.concat(board, [c])));
        if (outs.length >= 2 && outs.length <= 15) break;
      }
      d.stage.innerHTML = `<div class="pk-rows">
        <div class="pk-row"><span class="pk-lbl">Toi</span><span class="pk-hand">${cardsHTML(hero)}</span><span class="pk-res">${describe(evaluate(hero.concat(board)))}</span></div>
        <div class="pk-row"><span class="pk-lbl">Adversaire</span><span class="pk-hand">${cardsHTML(vill)}</span><span class="pk-res">${describe(evaluate(vill.concat(board)))}</span></div>
        <div class="pk-row pk-board"><span class="pk-lbl">Tableau (turn)</span><span class="pk-hand">${cardsHTML(board)}</span></div></div>`;
      const n = outs.length;
      const set = new Set([n]);
      shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).forEach(o => { if (set.size < 4 && n + o >= 0) set.add(n + o); });
      const opts = [...set].sort((a, b) => a - b).map(v => ({ label: String(v), good: v === n }));
      d.options(opts, () => `${n} outs : ${outs.sort((a, b) => b - a).map(c => cardHTML(c)).join('')}
        <br>Il reste 44 cartes inconnues : tu gagnes donc à la river ${n}/44 = <strong>${pct(n / 44)}</strong> du temps (règle du 2 : ${n} × 2 ≈ ${n * 2} %). Les égalités ne sont pas comptées.`);
    };
    d.next();
    return d.wrap;
  }

  // Cotes du pot
  function createPotOddsDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Suivre ou se coucher ?', onDone);
    const DRAWS = [[4, 'un tirage quinte par le ventre (4 outs)'], [8, 'un tirage quinte par les deux bouts (8 outs)'], [9, 'un tirage couleur (9 outs)'], [12, 'un tirage couleur + quinte par le ventre (12 outs)'], [15, 'un tirage couleur + quinte par les deux bouts (15 outs)']];
    const FR_FRAC = [[0.25, 'un quart du pot'], [1 / 3, 'un tiers du pot'], [0.5, 'la moitié du pot'], [2 / 3, 'deux tiers du pot'], [0.75, 'trois quarts du pot'], [1, 'la taille du pot'], [1.5, '1,5 fois le pot'], [2, '2 fois le pot']];
    let k = 0;
    d.ask = () => {
      const mode = b.mode || (k++ % 2 ? 'decision' : 'required');
      const P = pick([40, 60, 80, 100, 120, 150, 200, 300]);
      if (mode === 'required') {
        const fr = pick(FR_FRAC), B = Math.round(P * fr[0]);
        const req = B / (P + 2 * B);
        d.stage.innerHTML = `<div class="pk-question">Le pot contient <strong>${P}</strong> jetons. Ton adversaire mise <strong>${B}</strong> (${fr[1]}).<br>Quelle équité minimale te faut-il pour suivre de façon rentable ?</div>`;
        const good = Math.round(req * 100);
        const cands = [good, Math.round(B / (P + B) * 100), Math.round(B / P * 100), good + 7, good - 6, good + 12].filter(v => v > 0 && v < 100);
        const uniq = [...new Set(cands)].slice(0, 4);
        d.options(shuffle(uniq).map(v => ({ label: v + ' %', good: v === good })),
          `Tu dois payer ${B} pour un pot final de ${P} + ${B} + ${B} = ${P + 2 * B}. Équité nécessaire = ${B} / ${P + 2 * B} = <strong>${pct(req)}</strong>.`);
      } else {
        let draw, fr, B, req, eq;
        for (let t = 0; t < 200; t++) {
          draw = pick(DRAWS); fr = pick(FR_FRAC); B = Math.round(P * fr[0]);
          req = B / (P + 2 * B); eq = draw[0] / 46;
          if (Math.abs(eq - req) >= 0.04) break;
        }
        const call = eq > req;
        d.stage.innerHTML = `<div class="pk-question">Nous sommes au <strong>turn</strong> (une carte à venir). Tu as ${draw[1]}, et tu ne gagnes que si tu touches.<br>Le pot contient <strong>${P}</strong>, ton adversaire fait tapis pour <strong>${B}</strong> (${fr[1]}).</div>`;
        d.options([{ label: 'Suivre', good: call }, { label: 'Se coucher', good: !call }],
          `Ton équité : ${draw[0]} outs / 46 cartes inconnues = <strong>${pct(eq)}</strong>. Il te faut ${B} / ${P + 2 * B} = <strong>${pct(req)}</strong>. ${call ? 'Ton équité est supérieure : suivre est rentable à long terme.' : 'Ton équité est insuffisante : se coucher.'}`);
      }
    };
    d.next();
    return d.wrap;
  }

  // Ouvrir ou se coucher avant le flop
  function createPreflopDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Relancer ou se coucher ?', onDone);
    const all = [];
    for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const a = GRID[i], c = GRID[j]; all.push(i === j ? a + c : i < j ? a + c + 's' : c + a + 'o'); }
    const dealCode = code => {
      const r1 = RANKS.indexOf(code[0]), r2 = RANKS.indexOf(code[1]);
      const s1 = Math.floor(Math.random() * 4);
      let s2 = code[2] === 's' ? s1 : (s1 + 1 + Math.floor(Math.random() * 3)) % 4;
      return [r1 * 4 + s1, r2 * 4 + s2];
    };
    d.ask = () => {
      const pos = pick(b.positions ? POSITIONS.filter(p => b.positions.includes(p.id)) : POSITIONS);
      const inR = Math.random() < 0.5;
      // mains proches de la limite plus souvent (les plus instructives)
      const pool = all.filter(c => pos.set.has(c) === inR);
      const code = pick(pool);
      const cs = dealCode(code);
      d.stage.innerHTML = `<div class="pk-question">Table à 6 joueurs. Tu es <strong>${pos.name}</strong> et tous les joueurs avant toi se sont couchés.</div>
        <div class="pk-rows"><div class="pk-row"><span class="pk-lbl">Ta main</span><span class="pk-hand">${cardsHTML(cs)}</span><span class="pk-res">${code}</span></div></div>
        <div class="pk-grid-holder small"></div>`;
      d.onAnswer = () => { d.stage.querySelector('.pk-grid-holder').innerHTML = gridHTML(pos.set, { mark: code }); };
      d.options([{ label: 'Relancer', good: inR }, { label: 'Se coucher', good: !inR }],
        `${code} ${inR ? 'fait partie' : 'ne fait pas partie'} de la range d'ouverture ${pos.id} (${pct(pos.pct / 100)} des mains). La main est entourée dans la grille.`);
    };
    d.next();
    return d.wrap;
  }

  window.Poker = {
    parseCards, cardStr, evaluate, describe, category, bestFive, equity, parseRange, rangePct, handCode, POSITIONS, CAT,
    createCards, createRanking, createRangeChart, createEquity,
    createHandNameDrill, createShowdownDrill, createOutsDrill, createPotOddsDrill, createPreflopDrill
  };
})();

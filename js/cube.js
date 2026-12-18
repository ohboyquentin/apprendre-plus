/*
 * Rubik's Cube : modèle 3x3, vues (3D, dessus, patron), lecteur d'algorithmes,
 * exercices, simulateur libre et chronomètre.
 *
 * Orientation par défaut (méthode CFOP) : jaune en haut (U), blanc en bas (D),
 * vert devant (F), orange à droite (R), rouge à gauche (L), bleu derrière (B).
 * Chaque autocollant a une position (x, y, z ∈ {-1, 0, 1}) et une normale :
 * un mouvement fait tourner les autocollants de la tranche concernée.
 */
(function () {
  const COLORS = { U: '#ffd500', D: '#ffffff', F: '#00a651', B: '#0051ba', R: '#ff6a00', L: '#c8102e' };
  const GRAY = '#4a5163';
  const NORMALS = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };
  const FACES = ['U', 'L', 'F', 'R', 'B', 'D'];
  // Position de l'autocollant (ligne r, colonne c) de chaque face vue de face
  const GRID = {
    U: (r, c) => [c - 1, 1, r - 1],
    D: (r, c) => [c - 1, -1, 1 - r],
    F: (r, c) => [c - 1, 1 - r, 1],
    B: (r, c) => [1 - c, 1 - r, -1],
    R: (r, c) => [1, 1 - r, 1 - c],
    L: (r, c) => [-1, 1 - r, c - 1]
  };
  // [axe, tranches, sens d'un quart de tour]
  const DEF = {
    R: [0, [1], -1], L: [0, [-1], 1], U: [1, [1], -1], D: [1, [-1], 1], F: [2, [1], -1], B: [2, [-1], 1],
    M: [0, [0], 1], E: [1, [0], 1], S: [2, [0], -1],
    r: [0, [0, 1], -1], l: [0, [-1, 0], 1], u: [1, [0, 1], -1], d: [1, [-1, 0], 1], f: [2, [0, 1], -1], b: [2, [-1, 0], 1],
    x: [0, [-1, 0, 1], -1], y: [1, [-1, 0, 1], -1], z: [2, [-1, 0, 1], -1]
  };

  function solvedStickers() {
    const st = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      const p = [x, y, z];
      for (const f of FACES) {
        const n = NORMALS[f];
        const axis = n.findIndex(v => v !== 0);
        if (p[axis] === n[axis]) st.push({ p: p.slice(), n: n.slice(), c: f });
      }
    }
    return st;
  }

  function parseAlg(str) {
    if (!str) return [];
    return String(str).replace(/[()[\]]/g, ' ').replace(/[’‘`´]/g, "'").trim().split(/\s+/).filter(Boolean).map(tok => {
      const m = tok.match(/^([RLUDFBMESxyzrludfb])(w?)(2?)('?)(2?)$/);
      if (!m) throw new Error('Mouvement inconnu : « ' + tok + ' »');
      const base = m[2] ? m[1].toLowerCase() : m[1];
      const two = m[3] || m[5];
      return { base, turns: two ? 2 : (m[4] ? -1 : 1) };
    });
  }
  const tokText = t => t.base + (t.turns === 2 ? '2' : t.turns === -1 ? "'" : '');
  const algText = toks => toks.map(tokText).join(' ');
  function invertAlg(str) {
    return algText(parseAlg(str).reverse().map(t => ({ base: t.base, turns: t.turns === 2 ? 2 : -t.turns })));
  }

  function rot(v, axis, s) {
    const [x, y, z] = v;
    if (axis === 0) return [x, -s * z, s * y];
    if (axis === 1) return [s * z, y, -s * x];
    return [-s * y, s * x, z];
  }
  const nz = s => s.p.filter(v => v !== 0).length;

  class Cube {
    constructor(st) { this.st = st || solvedStickers(); }
    clone() { return new Cube(this.st.map(s => ({ p: s.p.slice(), n: s.n.slice(), c: s.c }))); }
    turn(t) {
      const [axis, layers, dir] = DEF[t.base];
      const s = t.turns === -1 ? -dir : dir;
      const q = t.turns === 2 ? 2 : 1;
      for (let k = 0; k < q; k++) {
        for (const st of this.st) {
          if (layers.includes(st.p[axis])) { st.p = rot(st.p, axis, s); st.n = rot(st.n, axis, s); }
        }
      }
      return this;
    }
    alg(str) { parseAlg(str).forEach(t => this.turn(t)); return this; }
    map() {
      const m = new Map();
      for (const s of this.st) m.set(s.p.join() + '|' + s.n.join(), s.c);
      return m;
    }
    // Objectifs : la position est-elle résolue jusqu'à une certaine étape ?
    isGoal(goal) {
      const center = {};
      for (const s of this.st) if (nz(s) === 1) center[s.n.join()] = s.c;
      const ok = s => s.c === center[s.n.join()];
      const all = f => this.st.filter(f).every(ok);
      const f2l = () => all(s => s.p[1] <= 0);
      switch (goal) {
        case 'cross': return all(s => s.p[1] === -1 && nz(s) <= 2);
        case 'layer1': return all(s => s.p[1] === -1);
        case 'f2l': return f2l();
        case 'ycross': return f2l() && all(s => s.n[1] === 1 && nz(s) <= 2);
        case 'lledges': return f2l() && all(s => s.p[1] === 1 && nz(s) <= 2);
        case 'oll': return f2l() && all(s => s.n[1] === 1);
        default: return all(() => true);
      }
    }
  }

  // ---------- Couleur d'un autocollant selon le masque ----------
  function stickerColor(map, p, n, mask) {
    const c = map.get(p.join() + '|' + n.join());
    if (!mask) return COLORS[c];
    const corner = p.filter(v => v !== 0).length === 3;
    if (mask === 'oll') return c === 'U' ? COLORS.U : GRAY;
    if (mask === 'eo') return (c === 'U' && !corner) ? COLORS.U : GRAY;
    return COLORS[c];
  }

  // ---------- Vues ----------
  function createView(mode, opts) {
    opts = opts || {};
    const el = document.createElement('div');
    el.className = 'cube-view cube-' + mode + (opts.small ? ' small' : '');
    let cells = []; // {el, p, n}

    if (mode === '3d') {
      el.innerHTML = '<div class="cube3d"></div>';
      const cubeEl = el.firstChild;
      FACES.forEach(f => {
        const fe = document.createElement('div');
        fe.className = 'c-face c-face-' + f;
        for (let i = 0; i < 9; i++) {
          const s = document.createElement('div');
          s.className = 'st';
          fe.appendChild(s);
          cells.push({ el: s, p: GRID[f](Math.floor(i / 3), i % 3), n: NORMALS[f] });
        }
        cubeEl.appendChild(fe);
      });
      let ax = -28, ay = -38, drag = null;
      const apply = () => { cubeEl.style.transform = `rotateX(${ax}deg) rotateY(${ay}deg)`; };
      apply();
      el.title = 'Fais glisser pour tourner la vue (double-clic : vue par défaut)';
      el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ax, ay }; el.setPointerCapture(e.pointerId); el.classList.add('dragging'); });
      el.addEventListener('pointermove', e => {
        if (!drag) return;
        ay = drag.ay + (e.clientX - drag.x) * 0.6;
        ax = Math.max(-89, Math.min(89, drag.ax - (e.clientY - drag.y) * 0.6));
        apply();
      });
      const end = () => { drag = null; el.classList.remove('dragging'); };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      el.addEventListener('dblclick', () => { ax = -28; ay = -38; apply(); });
    } else if (mode === 'top') {
      // Grille 5x5 : face U au centre, bandes des faces latérales autour
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const s = document.createElement('div');
        let p = null, n = null;
        if (r === 0 && c > 0 && c < 4) { p = [c - 2, 1, -1]; n = NORMALS.B; s.className = 'st side-h'; }
        else if (r === 4 && c > 0 && c < 4) { p = [c - 2, 1, 1]; n = NORMALS.F; s.className = 'st side-h'; }
        else if (c === 0 && r > 0 && r < 4) { p = [-1, 1, r - 2]; n = NORMALS.L; s.className = 'st side-v'; }
        else if (c === 4 && r > 0 && r < 4) { p = [1, 1, r - 2]; n = NORMALS.R; s.className = 'st side-v'; }
        else if (r > 0 && r < 4 && c > 0 && c < 4) { p = [c - 2, 1, r - 2]; n = NORMALS.U; s.className = 'st'; }
        else s.className = 'gap';
        el.appendChild(s);
        if (p) cells.push({ el: s, p, n });
      }
    } else { // patron (net)
      const layout = [[null, 'U', null, null], ['L', 'F', 'R', 'B'], [null, 'D', null, null]];
      layout.forEach(row => row.forEach(f => {
        const fe = document.createElement('div');
        fe.className = f ? 'net-face' : 'net-gap';
        if (f) for (let i = 0; i < 9; i++) {
          const s = document.createElement('div');
          s.className = 'st';
          fe.appendChild(s);
          cells.push({ el: s, p: GRID[f](Math.floor(i / 3), i % 3), n: NORMALS[f] });
        }
        el.appendChild(fe);
      }));
    }

    function update(cube, mask) {
      const map = cube.map();
      const m = mask !== undefined ? mask : opts.mask;
      cells.forEach(c => { c.el.style.background = stickerColor(map, c.p, c.n, m); });
    }
    return { el, update };
  }

  // ---------- Cube statique ----------
  function createStatic(block) {
    const wrap = document.createElement('div');
    wrap.className = 'board-block cube-block';
    const cube = new Cube().alg(block.setup || '');
    const view = createView(block.view || '3d', { mask: block.mask });
    view.update(cube);
    const left = document.createElement('div');
    left.className = 'cube-left';
    left.appendChild(view.el);
    if (block.net) { const net = createView('net', { small: true }); net.update(cube); left.appendChild(net.el); }
    wrap.appendChild(left);
    if (block.title || block.caption) {
      wrap.insertAdjacentHTML('beforeend', `<div class="board-side">${block.title ? `<h4>${block.title}</h4>` : ''}${block.caption ? `<p>${block.caption}</p>` : ''}</div>`);
    }
    return wrap;
  }

  // ---------- Lecteur d'algorithme ----------
  function createAlgViewer(block) {
    const wrap = document.createElement('div');
    wrap.className = 'board-block cube-block';
    let mode = block.view || '3d';
    wrap.innerHTML = `
      <div class="cube-left"><div class="cube-holder"></div>
        <div class="viewer-controls">
          <button class="btn small" data-a="first" title="Début">⏮</button>
          <button class="btn small" data-a="prev" title="Mouvement précédent">◀</button>
          <button class="btn small" data-a="play" title="Lecture">▶ Lecture</button>
          <button class="btn small" data-a="next" title="Mouvement suivant">▶</button>
          <button class="btn small" data-a="last" title="Fin">⏭</button>
          <button class="btn small" data-a="mode" title="Changer de vue">🔄</button>
        </div>
      </div>
      <div class="board-side">
        <h4 class="cv-title"></h4>
        <div class="alg-line"></div>
        <p class="cv-caption"></p>
      </div>`;
    const holder = wrap.querySelector('.cube-holder');
    const line = wrap.querySelector('.alg-line');
    const playBtn = wrap.querySelector('[data-a="play"]');
    let view, toks = [], base, idx = 0, timer = null, cur = {};

    function buildView() {
      holder.innerHTML = '';
      view = createView(mode, { mask: cur.mask });
      holder.appendChild(view.el);
    }
    function state() { const c = base.clone(); toks.slice(0, idx).forEach(t => c.turn(t)); return c; }
    function draw() {
      view.update(state(), cur.mask);
      line.querySelectorAll('.mvt').forEach((m, i) => {
        m.classList.toggle('done', i < idx);
        m.classList.toggle('cur', i === idx - 1);
      });
    }
    function stop() { clearInterval(timer); timer = null; playBtn.textContent = '▶ Lecture'; }
    function load(b) {
      stop();
      cur = b;
      toks = parseAlg(b.alg);
      base = new Cube().alg(b.setup != null ? b.setup : invertAlg(b.alg));
      idx = b.startAtEnd ? toks.length : 0;
      wrap.querySelector('.cv-title').textContent = b.title || 'Algorithme';
      wrap.querySelector('.cv-caption').innerHTML = b.caption || '';
      line.innerHTML = toks.map((t, i) => `<span class="mvt" data-i="${i + 1}">${tokText(t)}</span>`).join(' ');
      buildView();
      draw();
    }
    const go = i => { idx = Math.max(0, Math.min(toks.length, i)); draw(); };
    wrap.querySelector('[data-a="first"]').onclick = () => { stop(); go(0); };
    wrap.querySelector('[data-a="prev"]').onclick = () => { stop(); go(idx - 1); };
    wrap.querySelector('[data-a="next"]').onclick = () => { stop(); go(idx + 1); };
    wrap.querySelector('[data-a="last"]').onclick = () => { stop(); go(toks.length); };
    wrap.querySelector('[data-a="mode"]').onclick = () => { mode = mode === '3d' ? 'top' : '3d'; buildView(); draw(); };
    line.addEventListener('click', e => { const m = e.target.closest('.mvt'); if (m) { stop(); go(Number(m.dataset.i)); } });
    playBtn.onclick = () => {
      if (timer) return stop();
      if (idx >= toks.length) go(0);
      playBtn.textContent = '⏸ Pause';
      timer = setInterval(() => {
        if (!document.body.contains(wrap) || idx >= toks.length) return stop();
        go(idx + 1);
      }, 600);
    };
    load(block);
    return { el: wrap, load };
  }

  // ---------- Tableau d'algorithmes ----------
  function createAlgTable(block) {
    const wrap = document.createElement('div');
    wrap.className = 'alg-table';
    const first = block.algs[0];
    const viewer = createAlgViewer(Object.assign({ view: block.view || 'top', mask: block.mask }, first, { title: first.name, caption: first.note }));
    wrap.appendChild(viewer.el);
    const grid = document.createElement('div');
    grid.className = 'alg-grid';
    block.algs.forEach((a, i) => {
      const card = document.createElement('button');
      card.className = 'alg-card' + (i === 0 ? ' on' : '');
      const v = createView('top', { small: true, mask: a.mask !== undefined ? a.mask : block.mask });
      v.update(new Cube().alg(a.setup != null ? a.setup : invertAlg(a.alg)));
      card.appendChild(v.el);
      card.insertAdjacentHTML('beforeend', `<div class="alg-name">${a.name}</div><div class="alg-moves">${a.alg}</div>`);
      card.onclick = () => {
        grid.querySelectorAll('.alg-card').forEach(c => c.classList.remove('on'));
        card.classList.add('on');
        viewer.load(Object.assign({ view: block.view || 'top', mask: block.mask }, a, { title: a.name, caption: a.note }));
        viewer.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  // ---------- Boutons de mouvements ----------
  const DEFAULT_MOVES = ['U', "U'", 'D', "D'", 'R', "R'", 'L', "L'", 'F', "F'", 'B', "B'"];
  function moveButtons(list, onMove) {
    const box = document.createElement('div');
    box.className = 'move-pad';
    list.forEach(m => {
      const b = document.createElement('button');
      b.className = 'btn small mvbtn';
      b.textContent = m;
      b.onclick = () => onMove(m);
      box.appendChild(b);
    });
    return box;
  }

  // ---------- Exercice : atteindre un objectif ----------
  const GOAL_TEXT = {
    cross: 'la croix blanche', layer1: 'la première couronne', f2l: 'les deux premières couronnes',
    ycross: 'la croix jaune', lledges: 'les arêtes jaunes', oll: 'la face jaune', solved: 'le cube'
  };
  function createPlay(block) {
    const wrap = document.createElement('div');
    wrap.className = 'board-block cube-block';
    const setup = block.setup != null ? block.setup : invertAlg(block.solution);
    const goal = block.goal || 'solved';
    wrap.innerHTML = `
      <div class="cube-left"><div class="cube-holder"></div></div>
      <div class="board-side">
        <h4>🧩 ${block.title || 'Exercice'}</h4>
        <p>${block.prompt}</p>
        <div class="pad-holder"></div>
        <div class="history"></div>
        <div class="board-status info"></div>
        <div class="board-actions">
          <button class="btn small" data-a="undo">↶ Annuler</button>
          <button class="btn small" data-a="hint">💡 Indice</button>
          <button class="btn small" data-a="solution">👁 Solution</button>
          <button class="btn small" data-a="reset">↺ Recommencer</button>
        </div>
      </div>`;
    const view = createView('3d', { mask: block.mask });
    wrap.querySelector('.cube-holder').appendChild(view.el);
    const status = wrap.querySelector('.board-status');
    const hist = wrap.querySelector('.history');
    let cube, history, done, gen = 0;
    const setStatus = (t, c) => { status.textContent = t; status.className = 'board-status ' + (c || 'info'); };
    function draw() { view.update(cube); hist.textContent = history.length ? 'Tes mouvements : ' + history.join(' ') : ''; }
    function reset() {
      gen++;
      cube = new Cube().alg(setup); history = []; done = false;
      setStatus(`Objectif : résoudre ${GOAL_TEXT[goal]}. Utilise les boutons ci-dessus.`);
      draw();
    }
    function check() {
      if (cube.isGoal(goal)) {
        done = true;
        setStatus('✅ ' + (block.success || `Bravo, ${GOAL_TEXT[goal]} est résolu${goal === 'cross' || goal === 'ycross' || goal === 'layer1' || goal === 'oll' ? 'e' : ''} !`), 'ok');
      }
    }
    function doMove(m) {
      if (done) return;
      cube.alg(m); history.push(m); draw(); check();
    }
    wrap.querySelector('.pad-holder').appendChild(moveButtons(block.moves || DEFAULT_MOVES, doMove));
    wrap.querySelector('[data-a="undo"]').onclick = () => {
      if (!history.length || done) return;
      cube.alg(invertAlg(history.pop())); draw();
    };
    wrap.querySelector('[data-a="hint"]').onclick = () => setStatus('💡 ' + (block.hint || 'Algorithme : ' + block.solution), 'info');
    wrap.querySelector('[data-a="solution"]').onclick = () => {
      reset(); done = true;
      const g = gen, toks = parseAlg(block.solution);
      setStatus('Solution : ' + block.solution, 'info');
      let i = 0;
      const next = () => {
        if (g !== gen || i >= toks.length) return;
        const t = tokText(toks[i++]);
        cube.alg(t); history.push(t); draw();
        setTimeout(next, 550);
      };
      setTimeout(next, 400);
    };
    wrap.querySelector('[data-a="reset"]').onclick = reset;
    reset();
    return wrap;
  }

  // ---------- Mélange aléatoire (style WCA) ----------
  function scramble(n) {
    n = n || 20;
    const faces = 'URFDLB', axis = { U: 1, D: 1, R: 0, L: 0, F: 2, B: 2 };
    const out = [];
    let prev = null, prev2 = null;
    while (out.length < n) {
      const f = faces[Math.floor(Math.random() * 6)];
      if (f === prev) continue;
      if (prev && prev2 && axis[f] === axis[prev] && axis[f] === axis[prev2]) continue;
      out.push(f + ['', "'", '2'][Math.floor(Math.random() * 3)]);
      prev2 = prev; prev = f;
    }
    return out.join(' ');
  }

  // ---------- Simulateur libre ----------
  const KEYMAP = { u: 'U', d: 'D', r: 'R', l: 'L', f: 'F', b: 'B', m: 'M', e: 'E', s: 'S', x: 'x', y: 'y', z: 'z' };
  function createSim() {
    const wrap = document.createElement('div');
    wrap.className = 'board-block cube-block sim';
    wrap.tabIndex = 0;
    wrap.innerHTML = `
      <div class="cube-left"><div class="cube-holder"></div><div class="net-holder"></div></div>
      <div class="board-side">
        <h4>🕹️ Simulateur</h4>
        <p>Clique sur les boutons ou utilise le clavier (après avoir cliqué sur le simulateur) : <code>r</code> = R, <code>Maj + r</code> = R', idem pour U, D, L, F, B, M, E, S, x, y, z. Fais glisser le cube pour le voir sous un autre angle.</p>
        <div class="pad-holder"></div>
        <div class="alg-input"><input type="text" placeholder="Tape un algorithme, ex. R U R' U'"><button class="btn small" data-a="apply">Appliquer</button></div>
        <div class="history"></div>
        <div class="board-status info">Cube résolu.</div>
        <div class="board-actions">
          <button class="btn small" data-a="scramble">🔀 Mélanger</button>
          <button class="btn small" data-a="undo">↶ Annuler</button>
          <button class="btn small" data-a="reset">↺ Résoudre</button>
        </div>
      </div>`;
    const view = createView('3d'), net = createView('net', { small: true });
    wrap.querySelector('.cube-holder').appendChild(view.el);
    wrap.querySelector('.net-holder').appendChild(net.el);
    const status = wrap.querySelector('.board-status'), hist = wrap.querySelector('.history');
    let cube = new Cube(), history = [];
    function draw() {
      view.update(cube); net.update(cube);
      hist.textContent = history.length ? 'Mouvements : ' + history.slice(-40).join(' ') : '';
      const solved = cube.isGoal('solved');
      status.textContent = solved ? (history.length ? '🎉 Cube résolu !' : 'Cube résolu.') : `${history.length} mouvement(s) depuis le début.`;
      status.className = 'board-status ' + (solved && history.length ? 'ok' : 'info');
    }
    function doMove(m) { cube.alg(m); history.push(...parseAlg(m).map(tokText)); draw(); }
    const pads = wrap.querySelector('.pad-holder');
    pads.appendChild(moveButtons(DEFAULT_MOVES, doMove));
    pads.appendChild(moveButtons(['M', "M'", 'E', "E'", 'S', "S'", 'r', "r'", 'u', "u'", 'f', "f'"], doMove));
    pads.appendChild(moveButtons(['x', "x'", 'y', "y'", 'z', "z'"], doMove));
    const input = wrap.querySelector('input');
    const apply = () => {
      try { if (input.value.trim()) { doMove(input.value); input.value = ''; } }
      catch (e) { status.textContent = '⚠️ ' + e.message; status.className = 'board-status ko'; }
    };
    wrap.querySelector('[data-a="apply"]').onclick = apply;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') apply(); e.stopPropagation(); });
    wrap.querySelector('[data-a="scramble"]').onclick = () => {
      const s = scramble(); cube = new Cube().alg(s); history = [];
      draw(); status.textContent = 'Mélange : ' + s;
    };
    wrap.querySelector('[data-a="undo"]').onclick = () => { if (history.length) { cube.alg(invertAlg(history.pop())); draw(); } };
    wrap.querySelector('[data-a="reset"]').onclick = () => { cube = new Cube(); history = []; draw(); };
    wrap.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
      const base = KEYMAP[e.key.toLowerCase()];
      if (!base) return;
      e.preventDefault();
      doMove(base + (e.shiftKey ? "'" : ''));
    });
    draw();
    return wrap;
  }

  // ---------- Chronomètre ----------
  const TIMES_KEY = 'apprendre-plus-cube-times';
  const fmt = ms => {
    if (ms == null) return '–';
    const s = ms / 1000;
    if (s < 60) return s.toFixed(2);
    const m = Math.floor(s / 60);
    return m + ':' + (s - m * 60).toFixed(2).padStart(5, '0');
  };
  function average(list, n) {
    if (list.length < n) return null;
    const last = list.slice(-n).map(t => t.t).sort((a, b) => a - b).slice(1, -1);
    return last.reduce((a, b) => a + b, 0) / last.length;
  }
  function createTimer() {
    const wrap = document.createElement('div');
    wrap.className = 'cube-timer';
    wrap.innerHTML = `
      <div class="timer-top">
        <div><div class="timer-label">Mélange</div><div class="timer-scramble"></div></div>
        <button class="btn small" data-a="new">🔀 Nouveau mélange</button>
      </div>
      <div class="timer-main">
        <div class="timer-display" tabindex="0">0.00</div>
        <div class="timer-help">Maintiens <kbd>Espace</kbd> (ou appuie longuement sur le chrono) jusqu'à ce qu'il devienne vert, relâche pour démarrer, appuie pour arrêter.</div>
      </div>
      <div class="timer-bottom">
        <div class="timer-preview"></div>
        <div class="timer-stats"></div>
        <div class="timer-list"></div>
      </div>`;
    const display = wrap.querySelector('.timer-display');
    const scrEl = wrap.querySelector('.timer-scramble');
    const preview = createView('net', { small: true });
    wrap.querySelector('.timer-preview').appendChild(preview.el);
    let times = [];
    try { times = JSON.parse(localStorage.getItem(TIMES_KEY)) || []; } catch (e) { times = []; }
    let scr, state = 'idle', holdStart = 0, start = 0, raf = null, readyTimer = null;

    const save = () => { try { localStorage.setItem(TIMES_KEY, JSON.stringify(times)); } catch (e) { /* ignore */ } };
    function newScramble() { scr = scramble(); scrEl.textContent = scr; preview.update(new Cube().alg(scr)); }
    function drawStats() {
      const best = times.length ? Math.min(...times.map(t => t.t)) : null;
      const mean = times.length ? times.reduce((a, t) => a + t.t, 0) / times.length : null;
      wrap.querySelector('.timer-stats').innerHTML = `
        <div class="stat"><span>Résolutions</span><strong>${times.length}</strong></div>
        <div class="stat"><span>Meilleur</span><strong>${fmt(best)}</strong></div>
        <div class="stat"><span>Moyenne de 5</span><strong>${fmt(average(times, 5))}</strong></div>
        <div class="stat"><span>Moyenne de 12</span><strong>${fmt(average(times, 12))}</strong></div>
        <div class="stat"><span>Moyenne générale</span><strong>${fmt(mean)}</strong></div>`;
      wrap.querySelector('.timer-list').innerHTML = times.length ? `
        <div class="timer-list-head"><span>Derniers temps</span><button class="link-btn" data-a="clear">Tout effacer</button></div>
        <ol reversed>${times.slice().reverse().slice(0, 50).map((t, i) => `<li title="${t.s}">${fmt(t.t)} <button class="link-btn" data-del="${times.length - 1 - i}">✕</button></li>`).join('')}</ol>`
        : '<p class="timer-empty">Aucun temps enregistré pour l\'instant.</p>';
    }
    wrap.querySelector('.timer-list').addEventListener('click', e => {
      if (e.target.dataset.del != null) { times.splice(Number(e.target.dataset.del), 1); save(); drawStats(); }
      if (e.target.dataset.a === 'clear' && confirm('Effacer tous tes temps ?')) { times = []; save(); drawStats(); }
    });
    wrap.querySelector('[data-a="new"]').onclick = newScramble;

    function tick() { display.textContent = fmt(performance.now() - start); raf = requestAnimationFrame(tick); }
    function press() {
      if (state === 'running') {
        cancelAnimationFrame(raf);
        const t = Math.round(performance.now() - start);
        display.textContent = fmt(t);
        times.push({ t, s: scr, d: Date.now() }); save(); drawStats(); newScramble();
        state = 'stopped'; display.className = 'timer-display';
        return;
      }
      if (state === 'idle' || state === 'stopped') {
        state = 'holding'; holdStart = performance.now();
        display.className = 'timer-display holding';
        readyTimer = setTimeout(() => { if (state === 'holding') display.className = 'timer-display ready'; }, 350);
      }
    }
    function release() {
      if (state === 'stopped') { state = 'idle'; return; }
      if (state !== 'holding') return;
      clearTimeout(readyTimer);
      if (performance.now() - holdStart >= 350) {
        state = 'running'; start = performance.now(); display.className = 'timer-display running';
        tick();
      } else { state = 'idle'; display.className = 'timer-display'; }
    }
    function alive() {
      if (document.body.contains(wrap)) return true;
      document.removeEventListener('keydown', onDown); document.removeEventListener('keyup', onUp);
      cancelAnimationFrame(raf);
      return false;
    }
    function onDown(e) {
      if (!alive() || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space' || state === 'running') {
        e.preventDefault();
        if (!e.repeat) press();
      }
    }
    function onUp(e) {
      if (!alive()) return;
      if (e.code === 'Space') { e.preventDefault(); release(); }
      else if (state === 'stopped') state = 'idle';
    }
    document.addEventListener('keydown', onDown);
    document.addEventListener('keyup', onUp);
    display.addEventListener('pointerdown', e => { e.preventDefault(); press(); });
    display.addEventListener('pointerup', release);
    newScramble(); drawStats();
    return wrap;
  }

  window.Cube = {
    Cube, parseAlg, invertAlg, scramble, createView,
    createStatic, createAlgViewer, createAlgTable, createPlay, createSim, createTimer
  };
})();

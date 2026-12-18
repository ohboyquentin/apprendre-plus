/*
 * Mini-échiquier : affichage d'une position (FEN), lecteur de lignes de coups,
 * puzzles et entraînement interactifs.
 * Les coups sont écrits en notation « coordonnées » : e2e4, e1g1 (roque), a7a8q (promotion).
 * Un petit générateur de coups pseudo-légaux sert à vérifier les lignes et à produire
 * la notation algébrique française (R, D, T, F, C).
 */
(function () {
  const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  const FR = { k: 'R', q: 'D', r: 'T', b: 'F', n: 'C', p: '' };
  const FILES = 'abcdefgh';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const color = p => (p ? (p === p.toUpperCase() ? 'w' : 'b') : null);
  const other = c => (c === 'w' ? 'b' : 'w');
  const fx = sq => FILES.indexOf(sq[0]);
  const ry = sq => Number(sq[1]);
  const sqName = (f, r) => FILES[f] + r;
  const ALL_SQUARES = [];
  for (let r = 1; r <= 8; r++) for (let f = 0; f < 8; f++) ALL_SQUARES.push(sqName(f, r));

  function parseFen(fen) {
    const board = {};
    const rows = fen.split(' ')[0].split('/');
    rows.forEach((row, ri) => {
      let f = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) f += Number(ch);
        else { board[FILES[f] + (8 - ri)] = ch; f++; }
      }
    });
    return board;
  }

  function pathClear(board, from, to) {
    const df = Math.sign(fx(to) - fx(from)), dr = Math.sign(ry(to) - ry(from));
    let f = fx(from) + df, r = ry(from) + dr;
    while (f !== fx(to) || r !== ry(to)) {
      if (board[sqName(f, r)]) return false;
      f += df; r += dr;
    }
    return true;
  }

  // Coup pseudo-légal (sans vérifier si son propre roi reste en échec).
  // attackOnly : on teste seulement si la pièce attaque la case.
  function canReach(board, from, to, ep, attackOnly) {
    const p = board[from];
    if (!p || from === to) return false;
    const c = color(p), t = p.toLowerCase(), target = board[to];
    if (target && color(target) === c) return false;
    const dx = fx(to) - fx(from), dy = ry(to) - ry(from), ax = Math.abs(dx), ay = Math.abs(dy);
    switch (t) {
      case 'n': return (ax === 1 && ay === 2) || (ax === 2 && ay === 1);
      case 'k':
        if (Math.max(ax, ay) === 1) return true;
        if (!attackOnly && ay === 0 && ax === 2 && from === (c === 'w' ? 'e1' : 'e8') && !target) {
          const rook = (dx > 0 ? 'h' : 'a') + from[1];
          if (board[rook] !== (c === 'w' ? 'R' : 'r') || !pathClear(board, from, rook)) return false;
          // Le roi ne doit pas être en échec ni traverser une case attaquée
          const pass = sqName(fx(from) + Math.sign(dx), ry(from));
          return !isAttacked(board, from, other(c)) && !isAttacked(board, pass, other(c));
        }
        return false;
      case 'r': return (dx === 0 || dy === 0) && pathClear(board, from, to);
      case 'b': return ax === ay && pathClear(board, from, to);
      case 'q': return (dx === 0 || dy === 0 || ax === ay) && pathClear(board, from, to);
      case 'p': {
        const dir = c === 'w' ? 1 : -1;
        if (ax === 1 && dy === dir) return attackOnly || !!target || to === ep;
        if (attackOnly) return false;
        if (dx === 0 && dy === dir) return !target;
        if (dx === 0 && dy === 2 * dir && ry(from) === (c === 'w' ? 2 : 7)) return !target && !board[sqName(fx(from), ry(from) + dir)];
        return false;
      }
    }
    return false;
  }

  function isAttacked(board, sq, byColor) {
    return Object.keys(board).some(s => color(board[s]) === byColor && canReach(board, s, sq, null, true));
  }
  function inCheck(board, c) {
    const k = Object.keys(board).find(s => board[s] === (c === 'w' ? 'K' : 'k'));
    return !!k && isAttacked(board, k, other(c));
  }

  // Applique un coup en gérant roque, prise en passant et promotion.
  function applyMove(board, mv) {
    const from = mv.slice(0, 2), to = mv.slice(2, 4), promo = mv[4];
    const piece = board[from];
    if (!piece) return;
    const type = piece.toLowerCase();
    if (type === 'k' && Math.abs(fx(from) - fx(to)) === 2) {
      const rank = from[1];
      if (to[0] === 'g') { board['f' + rank] = board['h' + rank]; delete board['h' + rank]; }
      if (to[0] === 'c') { board['d' + rank] = board['a' + rank]; delete board['a' + rank]; }
    }
    if (type === 'p' && from[0] !== to[0] && !board[to]) delete board[to[0] + from[1]];
    delete board[from];
    let placed = piece;
    if (type === 'p' && (to[1] === '8' || to[1] === '1')) {
      const p = promo || 'q';
      placed = color(piece) === 'w' ? p.toUpperCase() : p.toLowerCase();
    }
    board[to] = placed;
  }

  function isLegal(board, mv, ep) {
    const from = mv.slice(0, 2);
    const c = color(board[from]);
    if (!c || !canReach(board, from, mv.slice(2, 4), ep)) return false;
    const nb = Object.assign({}, board);
    applyMove(nb, mv);
    return !inCheck(nb, c);
  }
  function hasLegalMove(board, c, ep) {
    return Object.keys(board).some(from => color(board[from]) === c &&
      ALL_SQUARES.some(to => isLegal(board, from + to, ep)));
  }

  function toSan(board, mv, ep) {
    const from = mv.slice(0, 2), to = mv.slice(2, 4), p = board[from], t = p.toLowerCase();
    if (t === 'k' && Math.abs(fx(to) - fx(from)) === 2) return to[0] === 'g' ? 'O-O' : 'O-O-O';
    const capture = !!board[to] || (t === 'p' && from[0] !== to[0]);
    if (t === 'p') {
      let s = capture ? from[0] + 'x' + to : to;
      if (to[1] === '8' || to[1] === '1') s += '=' + FR[(mv[4] || 'q').toLowerCase()];
      return s;
    }
    let dis = '';
    const others = Object.keys(board).filter(s => s !== from && board[s] === p && isLegal(board, s + to, ep));
    if (others.length) {
      if (others.every(s => s[0] !== from[0])) dis = from[0];
      else if (others.every(s => s[1] !== from[1])) dis = from[1];
      else dis = from;
    }
    return FR[t] + dis + (capture ? 'x' : '') + to;
  }

  // Rejoue une ligne et renvoie chaque étape (position, notation). Lève une erreur si un coup est illégal.
  function replay(moves, fen) {
    if (typeof moves === 'string') moves = moves.trim().split(/\s+/).filter(Boolean);
    const startFen = fen || START;
    let board = parseFen(startFen);
    let turn = startFen.split(' ')[1] || 'w';
    let ep = (startFen.split(' ')[3] || '-');
    ep = ep === '-' ? null : ep;
    const steps = [];
    moves.forEach((mv, i) => {
      const from = mv.slice(0, 2), to = mv.slice(2, 4), p = board[from];
      if (!p) throw new Error(`coup ${i + 1} (${mv}) : aucune pièce en ${from}`);
      if (color(p) !== turn) throw new Error(`coup ${i + 1} (${mv}) : ce n'est pas le tour de cette couleur`);
      if (!isLegal(board, mv, ep)) throw new Error(`coup ${i + 1} (${mv}) : coup illégal`);
      let san = toSan(board, mv, ep);
      const nb = Object.assign({}, board);
      applyMove(nb, mv);
      const opp = other(turn);
      const nextEp = (p.toLowerCase() === 'p' && Math.abs(ry(to) - ry(from)) === 2) ? from[0] + ((ry(from) + ry(to)) / 2) : null;
      if (inCheck(nb, opp)) san += hasLegalMove(nb, opp, nextEp) ? '+' : '#';
      board = nb; ep = nextEp;
      steps.push({ mv, san, color: turn, board: Object.assign({}, nb), ply: i + 1 });
      turn = opp;
    });
    return steps;
  }

  // Texte « 1.e4 e5 2.Cf3 Cc6 »
  function formatLine(steps, max) {
    const list = max ? steps.slice(0, max) : steps;
    let out = '';
    list.forEach((s, i) => {
      const n = Math.floor(i / 2) + 1;
      if (s.color === 'w') out += (out ? ' ' : '') + n + '.' + s.san;
      else out += (i === 0 ? n + '...' : ' ') + s.san;
    });
    return out + (max && steps.length > max ? ' …' : '');
  }

  function render(el, board, opts) {
    el.innerHTML = '';
    const hl = new Set(opts.highlight || []);
    const dots = new Set(opts.dots || []);
    const last = new Set(opts.last || []);
    const flip = !!opts.flip;
    for (let i = 0; i < 8; i++) {
      const r = flip ? i + 1 : 8 - i;
      for (let j = 0; j < 8; j++) {
        const f = flip ? 7 - j : j;
        const sq = FILES[f] + r;
        const d = document.createElement('div');
        d.className = 'sq ' + ((f + r) % 2 === 0 ? 'dark' : 'light');
        if (hl.has(sq)) d.classList.add('hl');
        if (last.has(sq)) d.classList.add('last');
        if (dots.has(sq)) d.classList.add('dot');
        if (opts.selected === sq) d.classList.add('sel');
        d.dataset.sq = sq;
        const p = board[sq];
        if (p) {
          const s = document.createElement('span');
          s.className = 'piece ' + color(p);
          s.textContent = GLYPH[p.toLowerCase()] + '︎';
          d.appendChild(s);
        }
        if (j === 0) d.insertAdjacentHTML('beforeend', `<span class="coord rank">${r}</span>`);
        if (i === 7) d.insertAdjacentHTML('beforeend', `<span class="coord file">${FILES[f]}</span>`);
        el.appendChild(d);
      }
    }
  }

  function boardEl(interactive) {
    const bw = document.createElement('div');
    bw.className = 'board-wrap';
    bw.innerHTML = `<div class="board${interactive ? ' interactive' : ''}"></div>`;
    return bw;
  }

  // ---------- Bloc statique : position + légende ----------
  function createStatic(block) {
    const wrap = document.createElement('div');
    wrap.className = 'board-block';
    const bw = boardEl(false);
    render(bw.firstChild, parseFen(block.fen), { highlight: block.highlight, dots: block.dots, flip: block.orientation === 'b' });
    wrap.appendChild(bw);
    if (block.title || block.caption) {
      const side = document.createElement('div');
      side.className = 'board-side';
      side.innerHTML = (block.title ? `<h4>${block.title}</h4>` : '') + (block.caption ? `<p>${block.caption}</p>` : '');
      wrap.appendChild(side);
    }
    return wrap;
  }

  // ---------- Lecteur de ligne : navigation coup par coup ----------
  function createViewer(opts) {
    const wrap = document.createElement('div');
    wrap.className = 'viewer';
    wrap.tabIndex = 0;
    const bw = boardEl(false);
    wrap.appendChild(bw);
    wrap.insertAdjacentHTML('beforeend', `
      <div class="viewer-controls">
        <button class="btn small" data-a="first" title="Début">⏮</button>
        <button class="btn small" data-a="prev" title="Coup précédent (←)">◀</button>
        <button class="btn small" data-a="next" title="Coup suivant (→)">▶</button>
        <button class="btn small" data-a="last" title="Fin">⏭</button>
        <button class="btn small" data-a="flip" title="Retourner l'échiquier">⇅</button>
      </div>
      <div class="move-list"></div>`);
    const el = bw.firstChild, list = wrap.querySelector('.move-list');
    let steps = [], idx = 0, flip = opts.orientation === 'b', startBoard = parseFen(opts.fen || START);

    function draw() {
      const board = idx === 0 ? startBoard : steps[idx - 1].board;
      const last = idx === 0 ? [] : [steps[idx - 1].mv.slice(0, 2), steps[idx - 1].mv.slice(2, 4)];
      render(el, board, { last, flip });
      list.querySelectorAll('.mv').forEach(m => m.classList.toggle('cur', Number(m.dataset.i) === idx));
    }
    function setLine(moves, startAtEnd) {
      steps = replay(moves, opts.fen);
      list.innerHTML = steps.map((s, i) => {
        const num = s.color === 'w' ? `<span class="mvn">${Math.floor(i / 2) + 1}.</span>` : (i === 0 ? `<span class="mvn">${Math.floor(i / 2) + 1}…</span>` : '');
        return `${num}<span class="mv" data-i="${i + 1}">${s.san}</span>`;
      }).join(' ');
      idx = startAtEnd === false ? 0 : steps.length;
      draw();
    }
    const go = i => { idx = Math.max(0, Math.min(steps.length, i)); draw(); };
    wrap.querySelector('[data-a="first"]').onclick = () => go(0);
    wrap.querySelector('[data-a="prev"]').onclick = () => go(idx - 1);
    wrap.querySelector('[data-a="next"]').onclick = () => go(idx + 1);
    wrap.querySelector('[data-a="last"]').onclick = () => go(steps.length);
    wrap.querySelector('[data-a="flip"]').onclick = () => { flip = !flip; draw(); };
    list.addEventListener('click', e => { const m = e.target.closest('.mv'); if (m) go(Number(m.dataset.i)); });
    wrap.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
    });
    setLine(opts.moves, opts.startAtEnd);
    return { el: wrap, setLine };
  }

  // ---------- Puzzle / entraînement ----------
  // block.solution : liste de coups. L'utilisateur joue la couleur block.side
  // (par défaut, la couleur du premier coup) ; les coups adverses sont joués automatiquement.
  function createPuzzle(block, onSolved) {
    const startFen = block.fen || START;
    const sol = typeof block.solution === 'string' ? block.solution.trim().split(/\s+/) : block.solution;
    const me = block.side || color(parseFen(startFen)[sol[0].slice(0, 2)]);
    const flip = me === 'b';
    const sideName = me === 'w' ? 'Blancs' : 'Noirs';
    const wrap = document.createElement('div');
    wrap.className = 'board-block';
    wrap.appendChild(boardEl(true));
    wrap.insertAdjacentHTML('beforeend', `
      <div class="board-side">
        <h4>${block.icon || '🧩'} ${block.title || 'Exercice'}</h4>
        <p>${block.prompt}</p>
        <div class="board-status info"></div>
        <div class="board-actions">
          <button class="btn small" data-a="hint">💡 Indice</button>
          <button class="btn small" data-a="solution">👁 Solution</button>
          <button class="btn small" data-a="reset">↺ Recommencer</button>
        </div>
      </div>`);
    const el = wrap.querySelector('.board');
    const status = wrap.querySelector('.board-status');
    const waitText = `Tu joues les ${sideName}. Clique sur une pièce puis sur sa case d'arrivée.`;
    let board, step, selected, last, done, gen = 0;

    function setStatus(text, cls) { status.textContent = text; status.className = 'board-status ' + (cls || 'info'); }
    function draw(extra) { render(el, board, Object.assign({ selected, last, flip }, extra || {})); }
    function play(mv) { applyMove(board, mv); last = [mv.slice(0, 2), mv.slice(2, 4)]; }
    function success() {
      done = true;
      setStatus('✅ ' + (block.success || 'Bravo, c\'est la bonne solution !'), 'ok');
      if (onSolved) onSolved();
    }
    // Joue automatiquement les coups adverses jusqu'au prochain coup de l'utilisateur
    function autoPlay(first) {
      if (step >= sol.length) return success();
      if (color(board[sol[step].slice(0, 2)]) === me) {
        if (!first) setStatus(block.continueText || 'À toi de jouer : trouve la suite !', 'info');
        return;
      }
      const g = gen;
      setTimeout(() => {
        if (g !== gen) return;
        play(sol[step]); step++; draw(); autoPlay();
      }, first ? 400 : 600);
    }
    function reset() {
      gen++;
      board = parseFen(startFen); step = 0; selected = null; last = []; done = false;
      setStatus(waitText);
      draw();
      autoPlay(true);
    }
    function tryMove(mv) {
      const expected = sol[step];
      const alts = step === 0 ? (block.alternatives || []) : [];
      const same = (a, b) => a.slice(0, 4) === b.slice(0, 4);
      if (same(mv, expected) || alts.some(a => same(mv, a))) {
        const usedAlt = !same(mv, expected);
        play(usedAlt ? mv : expected);
        step++; selected = null; draw();
        if (usedAlt || step >= sol.length) return success();
        setStatus('👍 Bon coup !', 'ok');
        autoPlay();
      } else {
        selected = null; draw();
        el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        setStatus(block.wrongText || '❌ Ce n\'est pas le coup attendu. Réessaie !', 'ko');
      }
    }

    el.addEventListener('click', e => {
      if (done || step >= sol.length || color(board[sol[step].slice(0, 2)]) !== me) return;
      const sqEl = e.target.closest('.sq');
      if (!sqEl) return;
      const sq = sqEl.dataset.sq;
      if (selected && sq !== selected) {
        if (color(board[sq]) === me) { selected = sq; draw(); return; }
        return tryMove(selected + sq);
      }
      if (color(board[sq]) === me) { selected = selected === sq ? null : sq; draw(); }
    });
    wrap.querySelector('[data-a="hint"]').onclick = () => {
      if (done || step >= sol.length) return;
      setStatus('💡 ' + (block.hint || 'La pièce à jouer est surlignée.'), 'info');
      draw({ highlight: [sol[step].slice(0, 2)] });
    };
    wrap.querySelector('[data-a="solution"]').onclick = () => {
      reset(); done = true; gen++;
      const g = gen;
      let text = block.solutionText;
      if (!text) { try { text = formatLine(replay(sol, startFen)); } catch (e) { text = sol.join(' '); } }
      setStatus('Solution : ' + text, 'info');
      let i = 0;
      const next = () => {
        if (g !== gen || i >= sol.length) return;
        play(sol[i++]); draw();
        setTimeout(next, 700);
      };
      setTimeout(next, 300);
    };
    wrap.querySelector('[data-a="reset"]').onclick = reset;

    reset();
    return wrap;
  }

  window.ChessBoard = { createStatic, createPuzzle, createViewer, parseFen, replay, formatLine, START };
})();

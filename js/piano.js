/*
 * Piano : son de piano (synthèse additive), clavier jouable (souris, tactile, clavier d'ordinateur, MIDI),
 * morceaux guidés avec notes qui descendent et mode « le clavier t'attend », accords et exercices.
 *
 * Écriture d'un morceau, une chaîne par main : « E4/3*2 » = note E4, doigt 3, 2 temps (1 temps par défaut) ;
 * « C3+E3+G3/531*4 » = accord (un doigt par note) ; « -*2 » = silence ; « | » = barre de mesure.
 * S'appuie sur js/music.js pour les noms de notes, les accords et la portée.
 */
(function () {
  const M = window.Music;
  const mid = s => M.midi(M.parse(s));
  const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  const FR = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ======================= LECTURE DES MORCEAUX =======================
  function parseHand(str, hand) {
    const notes = [], bars = [];
    let t = 0;
    (str || '').trim().split(/\s+/).filter(Boolean).forEach(tok => {
      if (tok === '|') { bars.push(t); return; }
      const m = tok.match(/^([^/*]+)(?:\/(\d+))?(?:\*([\d.]+))?$/);
      if (!m) throw new Error('Note illisible : ' + tok);
      const dur = m[3] ? Number(m[3]) : 1;
      if (m[1] !== '-') {
        m[1].split('+').forEach((n, i) => notes.push({ t, dur, midi: mid(n), name: M.nameFr(M.parse(n)), finger: m[2] ? m[2][i] : '', hand }));
      }
      t += dur;
    });
    return { notes, bars, length: t };
  }

  // Accord : { root:'C4', q:'maj', inv:0, hand:'R'|'L' } → notes et doigtés usuels
  function chordInfo(c) {
    let notes = M.chordNotes(c.root, c.q || 'maj');
    const inv = c.inv || 0;
    for (let i = 0; i < inv; i++) { const n = notes[0]; notes = notes.slice(1).concat({ letter: n.letter, acc: n.acc, oct: n.oct + 1 }); }
    const left = c.hand === 'L';
    let f;
    if (notes.length === 3) f = left ? ['531', '531', '521'][inv] : ['135', '125', '135'][inv];
    else f = left ? '5321' : (inv ? '1234' : '1235');
    const root = M.parse(c.root);
    const en = M.nameEn(root).replace('#', '♯').replace(/b$/, '♭') + M.CHORDS[c.q || 'maj'].en;
    const fr = M.nameFr(root) + ' ' + M.CHORDS[c.q || 'maj'].name;
    return { notes, midis: notes.map(M.midi), fingers: f, en, fr };
  }

  // ======================= SON =======================
  let ctx = null, bus = null;
  function audio() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); newBus(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function newBus() {
    bus = ctx.createDynamicsCompressor();
    bus.connect(ctx.destination);
  }
  const cache = {};
  function sample(m) {
    if (cache[m]) return cache[m];
    const sr = 22050, len = Math.floor(sr * 3), buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const f0 = 440 * Math.pow(2, (m - 69) / 12), tau0 = Math.min(2.2, 1.1 * Math.pow(2, (60 - m) / 24));
    for (let n = 1; n <= 9; n++) {
      const f = n * f0 * Math.sqrt(1 + 0.0004 * n * n); // légère inharmonicité, comme une vraie corde
      if (f > 9500) break;
      const w = 2 * Math.PI * f / sr, k = 2 * Math.cos(w), dec = Math.exp(-1 / (sr * tau0 / (1 + 0.45 * (n - 1))));
      let y1 = Math.sin(-w), y2 = Math.sin(-2 * w), env = Math.pow(n, -1.35);
      for (let i = 0; i < len; i++) { const y = k * y1 - y2; y2 = y1; y1 = y; d[i] += y * env; env *= dec; }
    }
    let max = 0;
    for (let i = 0; i < len; i++) max = Math.max(max, Math.abs(d[i]));
    for (let i = 0; i < len; i++) d[i] *= Math.min(1, i / 60) * Math.min(1, (len - i) / 2000) / max;
    return (cache[m] = buf);
  }
  // Joue une note ; dur en secondes (sans dur : la note résonne). Renvoie une fonction pour l'étouffer.
  function play(m, when, dur, vol) {
    const c = audio(), t = when || c.currentTime;
    const src = c.createBufferSource(), g = c.createGain();
    src.buffer = sample(m);
    g.gain.setValueAtTime(vol || 0.5, t);
    if (dur) g.gain.setTargetAtTime(0, t + dur, 0.07);
    src.connect(g); g.connect(bus); src.start(t);
    return () => { g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, 0.08); };
  }
  function click(when, accent) {
    const c = audio(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = accent ? 1600 : 1100;
    g.gain.setValueAtTime(accent ? 0.22 : 0.12, when); g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
    o.connect(g); g.connect(bus); o.start(when); o.stop(when + 0.06);
  }
  let current = null; // lecture en cours (une seule à la fois)
  function stopAll() {
    if (current) { const p = current; current = null; clearInterval(p.timer); if (p.onStop) p.onStop(); }
    if (ctx) { bus.disconnect(); newBus(); }
  }

  // ======================= CLAVIER =======================
  let active = null; // clavier qui reçoit les touches de l'ordinateur et du piano MIDI
  // Clavier du do inférieur à lo au si supérieur à hi
  const rangeOf = ms => [Math.floor(Math.min(...ms) / 12) * 12, Math.floor(Math.max(...ms) / 12) * 12 + 11];
  // Pour un morceau : clavier limité aux touches utiles, pour tenir sur un téléphone
  function songRange(ms) {
    let lo = Math.min(...ms), hi = Math.max(...ms);
    if (hi - lo < 12) return rangeOf(ms);
    if (isBlack(lo)) lo--;
    if (isBlack(hi)) hi++;
    return [lo, hi];
  }
  function whiteLayout(from, to) {
    const pos = {}; let w = 0;
    for (let m = from; m <= to; m++) if (!isBlack(m)) w++;
    let i = 0;
    for (let m = from; m <= to; m++) {
      if (isBlack(m)) pos[m] = { x: (i - 0.3) / w * 100, w: 0.6 / w * 100 };
      else { pos[m] = { x: i / w * 100, w: 100 / w }; i++; }
    }
    return { pos, whites: w };
  }
  function keyboard(o) {
    const { pos, whites } = whiteLayout(o.from, o.to);
    let html = '';
    for (const black of [false, true]) for (let m = o.from; m <= o.to; m++) if (isBlack(m) === black) {
      html += `<div class="pk ${black ? 'b' : 'w'}" data-m="${m}" style="left:${pos[m].x}%;width:${pos[m].w}%"><i></i><span></span></div>`;
    }
    const el = h(`<div class="pk-board ${o.mini ? 'mini' : ''}">${html}</div>`);
    const key = m => el.querySelector(`.pk[data-m="${m}"]`);
    const api = {
      el, pos, whites, key, from: o.from, to: o.to,
      down(m) { const k = key(m); if (k) k.classList.add('down'); if (o.onDown) o.onDown(m); },
      up(m) { const k = key(m); if (k) k.classList.remove('down'); if (o.onUp) o.onUp(m); },
      activate() { active = api; },
      // marks : [{midi, cls, finger, name}]
      mark(marks) {
        el.querySelectorAll('.pk').forEach(k => { k.classList.remove('R', 'L', 'ok', 'ko', 'sel'); k.children[0].textContent = ''; k.children[1].textContent = ''; });
        marks.forEach(x => { const k = key(x.midi); if (!k) return; if (x.cls) k.classList.add(x.cls); k.children[0].textContent = x.finger || ''; k.children[1].textContent = x.name || ''; });
      },
      names(on) { el.querySelectorAll('.pk.w').forEach(k => { k.children[1].textContent = on ? FR[k.dataset.m % 12] : (k.dataset.m === '60' ? '●' : ''); }); }
    };
    const held = {};
    el.addEventListener('pointerdown', e => {
      const k = e.target.closest('.pk'); if (!k) return;
      active = api; held[e.pointerId] = +k.dataset.m; api.down(+k.dataset.m);
    });
    const release = e => { if (e.pointerId in held) { const m = held[e.pointerId]; delete held[e.pointerId]; api.up(m); } };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, release));
    return api;
  }

  // Clavier d'ordinateur : positions physiques, donc identique en AZERTY et en QWERTY
  const CODES = { KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11, KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16 };
  const codeDown = {};
  const alive = () => active && document.body.contains(active.el);
  window.addEventListener('keydown', e => {
    if (!(e.code in CODES) || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !alive()) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
    const base = active.from <= 60 && active.to >= 60 ? 60 : Math.floor(active.from / 12) * 12, m = base + CODES[e.code];
    if (m < active.from || m > active.to) return;
    codeDown[e.code] = { api: active, m }; active.down(m);
  });
  window.addEventListener('keyup', e => { const x = codeDown[e.code]; if (x) { delete codeDown[e.code]; x.api.up(x.m); } });

  // Piano numérique branché en USB (Web MIDI)
  let midiAccess = null;
  function onMidi(e) {
    const [st, m, v] = e.data, cmd = st & 0xf0;
    if (!alive()) return;
    if (cmd === 0x90 && v > 0) active.down(m); else if (cmd === 0x80 || cmd === 0x90) active.up(m);
  }
  function midiButton() {
    const el = h('<span class="pn-midi"><button class="btn small">🔌 Brancher mon piano (MIDI)</button><small></small></span>');
    const info = el.querySelector('small');
    const list = () => {
      const names = [];
      midiAccess.inputs.forEach(i => { i.onmidimessage = onMidi; if (i.state !== 'disconnected') names.push(i.name); });
      info.textContent = names.length ? '✅ ' + names.join(', ') : 'Aucun piano détecté : branche-le en USB et allume-le.';
    };
    el.querySelector('button').onclick = async () => {
      if (!navigator.requestMIDIAccess) { info.textContent = 'Ce navigateur ne gère pas le MIDI (essaie Chrome ou Edge ; impossible sur iPhone).'; return; }
      try { midiAccess = midiAccess || await navigator.requestMIDIAccess(); midiAccess.onstatechange = list; list(); }
      catch (e) { info.textContent = 'Accès MIDI refusé par le navigateur.'; }
    };
    return el;
  }

  // ======================= BLOCS =======================
  // ---------- Clavier libre ----------
  function createFree(b) {
    const wrap = h(`<div class="music-block pn"><h4>${b.title || '🎹 Clavier libre'}</h4><div class="pn-scroll"></div>
      <div class="music-actions"><label class="gt-opt"><input type="checkbox" data-a="names" checked> Nom des notes</label>
      <label class="gt-opt"><input type="checkbox" data-a="pedal"> Pédale (les notes résonnent)</label></div>
      <p class="music-caption">${b.caption || 'Au doigt, à la souris, ou avec le clavier de l\'ordinateur : la rangée Q S D F G H J K L M joue les touches blanches à partir du do central, la rangée au-dessus les noires.'}</p></div>`);
    const pedal = wrap.querySelector('[data-a="pedal"]'), names = wrap.querySelector('[data-a="names"]');
    const ringing = {};
    const kb = keyboard({
      from: mid(b.from || 'C3'), to: mid(b.to || 'B5'),
      onDown(m) { if (ringing[m]) ringing[m](); ringing[m] = play(m); },
      onUp(m) { if (!pedal.checked && ringing[m]) { ringing[m](); delete ringing[m]; } }
    });
    pedal.onchange = () => { if (!pedal.checked) Object.keys(ringing).forEach(m => { ringing[m](); delete ringing[m]; }); };
    names.onchange = () => kb.names(names.checked);
    kb.names(true);
    fit(kb); wrap.querySelector('.pn-scroll').appendChild(kb.el);
    wrap.querySelector('.music-actions').appendChild(midiButton());
    kb.activate();
    return wrap;
  }
  const fit = (kb, min) => { kb.el.style.minWidth = kb.whites * (min || 24) + 'px'; kb.el.style.maxWidth = kb.whites * 46 + 'px'; };

  // ---------- Position de main : touches et doigts ----------
  function createKeys(b) {
    const notes = parseHand(b.right, 'R').notes.concat(parseHand(b.left, 'L').notes);
    const [from, to] = rangeOf(notes.map(n => n.midi));
    const wrap = h(`<div class="music-block pn">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="pn-scroll"></div>
      ${legend(b.right, b.left)}${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    const kb = keyboard({ from, to, onDown: m => play(m, 0, 0.8) });
    kb.mark(notes.map(n => ({ midi: n.midi, cls: n.hand, finger: n.finger, name: n.name })));
    fit(kb); wrap.querySelector('.pn-scroll').appendChild(kb.el);
    return wrap;
  }
  const legend = (r, l) => `<div class="pn-legend">${r ? '<span class="R">Main droite</span>' : ''}${l ? '<span class="L">Main gauche</span>' : ''}<small>1 = pouce … 5 = petit doigt</small></div>`;

  // ---------- Accords ----------
  function createChords(b) {
    const wrap = h(`<div class="music-block pn">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="pn-chords"></div>
      <p class="music-caption">${b.caption || 'Clique sur un accord pour l\'entendre. Les chiffres sont les doigts.'}</p></div>`);
    b.chords.forEach(c => {
      const i = chordInfo(c), left = c.hand === 'L';
      const [from] = rangeOf(i.midis);
      const cell = h(`<button class="pn-chord"><strong>${i.en}</strong><small>${i.fr}${c.inv ? ` · ${c.inv === 1 ? '1er' : c.inv + 'e'} renv.` : ''}</small></button>`);
      const kb = keyboard({ from, to: Math.max(from + 16, Math.max(...i.midis) + (isBlack(Math.max(...i.midis)) ? 1 : 0)), mini: true });
      kb.mark(i.midis.map((m, j) => ({ midi: m, cls: left ? 'L' : 'R', finger: i.fingers[j] })));
      kb.el.style.pointerEvents = 'none';
      cell.appendChild(kb.el);
      cell.appendChild(h(`<small>${i.notes.map(M.nameFr).join(' – ')}</small>`));
      cell.onclick = () => { stopAll(); audio(); const t = ctx.currentTime + 0.05; i.midis.forEach((m, j) => play(m, t + j * 0.18, 0.5, 0.35)); i.midis.forEach(m => play(m, t + i.midis.length * 0.18 + 0.15, 1.4, 0.35)); };
      wrap.querySelector('.pn-chords').appendChild(cell);
    });
    return wrap;
  }

  // ---------- Morceau guidé ----------
  const PPB = 44; // hauteur d'un temps dans la vue des notes qui descendent
  function createSong(b, onDone) {
    const R = parseHand(b.right, 'R'), L = parseHand(b.left, 'L');
    const all = R.notes.concat(L.notes).sort((x, y) => x.t - y.t || x.midi - y.midi);
    const length = Math.max(R.length, L.length), two = !!(R.notes.length && L.notes.length);
    const [from, to] = songRange(all.map(n => n.midi));
    const beats = b.beats || 4;
    const wrap = h(`<div class="music-block pn pn-song"><h4>${b.title}</h4>
      <div class="pn-scroll"><div class="pn-stage"><div class="pn-fall"><div class="pn-layer" style="height:${length * PPB}px"></div></div></div></div>
      ${legend(b.right, b.left)}
      <div class="board-status info pn-status">▶ Écoute d'abord, puis essaie : le clavier attend que tu joues la bonne touche.</div>
      <div class="music-actions"><button class="btn small" data-a="listen">▶ Écouter</button><button class="btn small primary" data-a="try">🎹 À toi de jouer</button><button class="btn small" data-a="stop">■ Stop</button>
        ${two ? '<label class="gt-opt">Mains <select data-a="hand"><option value="RL">les deux</option><option value="R">droite</option><option value="L">gauche</option></select></label>' : ''}
        <label class="gt-opt">Vitesse <select data-a="speed"><option value="0.5">50 %</option><option value="0.75">75 %</option><option value="1" selected>100 %</option></select></label>
        <label class="gt-opt"><input type="checkbox" data-a="click"> Métronome</label>
        <label class="gt-opt"><input type="checkbox" data-a="loop"> En boucle</label></div>
      ${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    const q = s => wrap.querySelector(`[data-a="${s}"]`);
    const layer = wrap.querySelector('.pn-layer'), status = wrap.querySelector('.pn-status'), stage = wrap.querySelector('.pn-stage');
    const say = (t, c) => { status.innerHTML = t; status.className = 'board-status pn-status ' + (c || 'info'); };
    const hands = () => (two ? q('hand').value : R.notes.length ? 'R' : 'L');

    let game = null; // { steps, i, got:Set, errors }
    const kb = keyboard({ from, to, onDown(m) { play(m, 0, 0.7); if (game) press(m); } });
    fit(kb, 21); stage.style.minWidth = kb.el.style.minWidth; stage.style.maxWidth = kb.el.style.maxWidth;
    kb.el.style.maxWidth = 'none'; stage.appendChild(kb.el);

    for (let t = 0; t < length; t += beats) layer.appendChild(h(`<div class="pn-bar" style="bottom:${(t + (b.pickup || 0)) * PPB}px"></div>`));
    all.forEach(n => {
      const p = kb.pos[n.midi];
      n.el = h(`<div class="pn-note ${n.hand} ${isBlack(n.midi) ? 'blk' : ''}" style="left:${p.x}%;width:${p.w}%;bottom:${n.t * PPB}px;height:${n.dur * PPB - 3}px"><span>${n.name}</span></div>`);
      layer.appendChild(n.el);
    });
    const moveTo = (t, smooth) => { layer.style.transition = smooth ? 'transform .18s ease-out' : 'none'; layer.style.transform = `translateY(${t * PPB}px)`; };
    const dim = () => { const hs = hands(); all.forEach(n => n.el.classList.toggle('dim', !hs.includes(n.hand))); };
    if (two) q('hand').onchange = () => { reset(); dim(); };
    const mk = n => ({ midi: n.midi, cls: n.hand, finger: n.finger, name: n.name });
    // Garde les touches à jouer à l'écran : toutes si possible, sinon la première
    const scroller = wrap.querySelector('.pn-scroll');
    function follow(notes) {
      if (!notes.length || scroller.scrollWidth <= scroller.clientWidth) return;
      const ks = notes.map(n => kb.key(n.midi)), off = kb.el.offsetLeft, W = scroller.clientWidth;
      let l = Math.min(...ks.map(k => k.offsetLeft)), rr = Math.max(...ks.map(k => k.offsetLeft + k.offsetWidth));
      if (rr - l > W) { l = ks[0].offsetLeft; rr = l + ks[0].offsetWidth; }
      l += off; rr += off;
      if (l < scroller.scrollLeft || rr > scroller.scrollLeft + W) scroller.scrollLeft = (l + rr - W) / 2;
    }
    const turn = () => (scroller.scrollWidth > scroller.clientWidth + 2 ? '<br><small>📱 Tourne ton téléphone à l\'horizontale pour voir tout le clavier.</small>' : '');
    // État de repos : on montre les premières touches
    function rest() {
      const hs = hands(), first = [];
      hs.split('').forEach(x => { const n = all.find(y => y.hand === x); if (n) first.push(...all.filter(y => y.hand === x && y.t === n.t)); });
      kb.mark(first.map(mk)); moveTo(0, false);
    }
    function reset() { game = null; stopAll(); rest(); }

    function listen() {
      game = null; stopAll(); audio(); kb.activate();
      const hs = hands(), notes = all.filter(n => hs.includes(n.hand));
      notes.forEach(n => sample(n.midi)); // préparé avant le départ, pour rester en rythme
      const spb = 60 / (b.bpm || 90) / Number(q('speed').value), t0 = ctx.currentTime + 0.25;
      notes.forEach(n => play(n.midi, t0 + n.t * spb, n.dur * spb * 0.95, n.hand === 'L' ? 0.3 : 0.5));
      if (q('click').checked) for (let i = 0; i < length; i++) click(t0 + i * spb, (i - (b.pickup || 0)) % beats === 0);
      say('🎧 Regarde les touches qui s\'allument.' + turn());
      let shown = '';
      const me = { onStop: () => { rest(); } };
      current = me;
      me.timer = setInterval(() => {
        if (!document.body.contains(wrap)) return stopAll();
        const t = (ctx.currentTime - t0) / spb;
        if (t >= length + 0.3) { stopAll(); if (q('loop').checked) listen(); else say('À toi ! Clique sur « 🎹 À toi de jouer ».'); return; }
        moveTo(Math.max(0, t), false);
        const on = notes.filter(n => n.t <= t && t < n.t + n.dur - 0.08), k = on.map(n => n.midi + ':' + n.t).join();
        if (k !== shown) { shown = k; kb.mark(on.map(mk)); const main = on.filter(n => n.hand === 'R'); follow(main.length ? main : on); }
      }, 16);
    }

    function begin() {
      stopAll(); audio(); kb.activate();
      const hs = hands(), map = {};
      all.filter(n => hs.includes(n.hand)).forEach(n => (map[n.t] = map[n.t] || []).push(n));
      game = { steps: Object.keys(map).map(Number).sort((x, y) => x - y).map(t => map[t]), i: 0, got: new Set(), errors: 0 };
      showStep();
    }
    function showStep() {
      const s = game.steps[game.i];
      kb.mark(s.map(n => (game.got.has(n.midi) ? { ...mk(n), cls: 'ok' } : mk(n))));
      moveTo(s[0].t, true);
      follow(s.filter(n => !game.got.has(n.midi)));
      say(`Étape ${game.i + 1}/${game.steps.length} : joue <strong>${s.map(n => n.name + (n.finger ? ` (doigt ${n.finger})` : '')).join(' + ')}</strong>${turn()}`);
    }
    function press(m) {
      const s = game.steps[game.i];
      if (!s.some(n => n.midi === m)) {
        game.errors++;
        const k = kb.key(m); if (k) { k.classList.add('ko'); setTimeout(() => k.classList.remove('ko'), 250); }
        return;
      }
      game.got.add(m);
      if (s.some(n => !game.got.has(n.midi))) return showStep();
      game.got = new Set(); game.i++;
      if (game.i < game.steps.length) return showStep();
      const total = game.steps.length, err = game.errors, good = err <= total * 0.2;
      game = null; rest();
      say(`${good ? '🎉 Bravo, morceau terminé' : '💪 Morceau terminé'} avec ${err} fausse${err > 1 ? 's' : ''} note${err > 1 ? 's' : ''}${good ? ' !' : ' : recommence en visant moins de ' + (Math.floor(total * 0.2) + 1) + '.'}`, good ? 'ok' : 'ko');
      if (good && onDone) onDone();
    }
    q('listen').onclick = listen;
    q('try').onclick = begin;
    q('stop').onclick = () => { reset(); say('Arrêté.'); };
    rest();
    return wrap;
  }

  // ======================= EXERCICES =======================
  function shell(b, title, onDone) {
    const total = b.count || 10;
    const wrap = h(`<div class="music-block pn"><div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="music-caption">${b.prompt}</p>` : ''}<div class="pn-ask"></div><div class="pn-scroll"></div><div class="board-status info pn-status"></div><div class="music-actions"></div></div>`);
    const status = wrap.querySelector('.pn-status'), score = wrap.querySelector('.drill-score'), actions = wrap.querySelector('.music-actions');
    const st = { n: 0, ok: 0, answered: false };
    const upd = () => { score.textContent = `Question ${Math.min(st.n + 1, total)}/${total} · ✅ ${st.ok}`; };
    const api = {
      wrap, st, askEl: wrap.querySelector('.pn-ask'), scroll: wrap.querySelector('.pn-scroll'), actions,
      say(t, c) { status.innerHTML = t; status.className = 'board-status pn-status ' + (c || 'info'); },
      result(good, text) {
        st.answered = true; if (good) st.ok++;
        api.say((good ? '✅ ' : '❌ ') + text, good ? 'ok' : 'ko'); upd();
        const nx = h(`<button class="btn small primary next-btn">${st.n + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}</button>`);
        nx.onclick = () => { st.n++; api.next(); };
        actions.innerHTML = ''; actions.appendChild(nx); nx.focus({ preventScroll: true });
      },
      next() {
        actions.innerHTML = '';
        if (st.n >= total) {
          const p = Math.round(st.ok / total * 100);
          api.askEl.innerHTML = ''; api.kb.mark([]); score.textContent = ''; st.answered = true;
          api.say(`${p >= 80 ? '🎉' : '💪'} Score : ${st.ok}/${total} (${p} %)${p >= 80 ? ' — exercice réussi !' : ' — vise 80 % pour valider.'}`, p >= 80 ? 'ok' : 'ko');
          if (p >= 80 && onDone) onDone();
          const again = h('<button class="btn small primary">↺ Nouvelle série</button>');
          again.onclick = () => { st.n = 0; st.ok = 0; api.next(); };
          actions.appendChild(again); return;
        }
        st.answered = false; upd(); api.ask();
      }
    };
    return api;
  }
  // Tire au sort sans répéter deux fois de suite la même question
  function deck(list) { let d = [], last = null; return () => { if (!d.length) { d = shuffle(list.slice()); if (d[0] === last && d.length > 1) d.push(d.shift()); } return (last = d.shift()); }; }

  // Lire une note sur la portée et la jouer. b.items : [{clef:'treble', notes:'C4 D4 …'}, …]
  function createReadDrill(b, onDone) {
    const d = shell(b, b.title || 'Lis la note et joue-la', onDone);
    const qs = b.items.flatMap(i => i.notes.split(' ').map(n => ({ clef: i.clef, n, midi: mid(n) })));
    const [from, to] = rangeOf(qs.map(x => x.midi)), draw = deck(qs);
    let cur = null;
    d.kb = keyboard({ from, to, onDown(m) {
      play(m, 0, 0.8);
      if (d.st.answered || !cur) return;
      const good = m === cur.midi, name = M.nameFr(M.parse(cur.n));
      const oct = !good && m % 12 === cur.midi % 12;
      d.kb.mark([{ midi: cur.midi, cls: 'ok', name }].concat(good ? [] : [{ midi: m, cls: 'ko', name: FR[m % 12] }]));
      d.result(good, good ? `C'est bien un <strong>${name}</strong>.` : oct ? `Bonne note, mais pas à la bonne hauteur : la touche exacte est en vert.` : `C'était un <strong>${name}</strong>, tu as joué ${FR[m % 12]}.`);
    } });
    fit(d.kb); d.scroll.appendChild(d.kb.el);
    d.ask = () => {
      cur = draw(); d.kb.mark([]); d.kb.names(false);
      d.askEl.innerHTML = `<div class="paper">${M.staffSVG({ clef: cur.clef, items: [{ notes: [M.parse(cur.n)], filled: true }], minWidth: 170 })}</div>`;
      d.say('Joue cette note sur le clavier (● = do central).');
    };
    d.next();
    return d.wrap;
  }

  // Trouver toutes les notes d'un accord. b.chords : [{root, q, inv}]
  function createChordDrill(b, onDone) {
    const d = shell(b, b.title || 'Joue l\'accord', onDone), draw = deck(b.chords);
    let cur = null, sel = new Set();
    d.kb = keyboard({ from: 60, to: 83, onDown(m) {
      play(m, 0, 0.9);
      if (d.st.answered || !cur || m < 60 || m > 83) return;
      if (sel.has(m)) sel.delete(m); else sel.add(m);
      d.kb.mark([...sel].map(x => ({ midi: x, cls: 'sel', name: FR[x % 12] })));
      if (sel.size < cur.midis.length) return;
      const ms = [...sel].sort((x, y) => x - y), pcs = a => [...new Set(a.map(x => x % 12))].sort((x, y) => x - y).join();
      const notesOk = pcs(ms) === pcs(cur.midis), good = notesOk && (cur.c.inv === undefined || ms[0] % 12 === cur.midis[0] % 12);
      if (!good) d.kb.mark(cur.midis.map((x, i) => ({ midi: x, cls: 'ok', name: M.nameFr(cur.notes[i]) })).concat(ms.filter(x => !cur.midis.includes(x)).map(x => ({ midi: x, cls: 'ko', name: FR[x % 12] }))));
      else d.kb.mark(ms.map(x => ({ midi: x, cls: 'ok', name: M.nameFr(cur.notes[cur.midis.findIndex(y => y % 12 === x % 12)]) })));
      audio(); (good ? ms : cur.midis).forEach(x => play(x, ctx.currentTime + 0.3, 1.2, 0.35));
      d.result(good, `<strong>${cur.en}</strong> = ${cur.notes.map(M.nameFr).join(' – ')}${notesOk && !good ? ' : les bonnes notes, mais pas dans cet ordre (regarde la plus grave).' : ''}`);
    } });
    fit(d.kb); d.scroll.appendChild(d.kb.el);
    d.ask = () => {
      const c = draw(); cur = { ...chordInfo(c), c }; sel = new Set(); d.kb.mark([]); d.kb.names(false);
      const inv = c.inv === undefined ? '' : c.inv === 0 ? ', état fondamental' : `, ${c.inv === 1 ? '1er' : c.inv + 'e'} renversement`;
      d.askEl.innerHTML = `<div class="pn-target">${cur.en}<small>${cur.fr}${inv}</small></div>`;
      d.say(`Joue les ${cur.midis.length} notes, ensemble ou l'une après l'autre. Rejouer une touche la désélectionne.`);
    };
    d.next();
    return d.wrap;
  }

  // Le son s'arrête quand on change de page
  window.addEventListener('hashchange', () => { if (current) stopAll(); });

  window.Piano = { parseHand, chordInfo, createFree, createKeys, createChords, createSong, createReadDrill, createChordDrill, stopAll };
})();

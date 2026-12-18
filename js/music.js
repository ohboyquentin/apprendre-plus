/*
 * Musique : théorie (notes, gammes, accords, intervalles), son (Web Audio),
 * portée et clavier en SVG, et exercices (lecture de notes, oreille, armures, rythme).
 * Les notes s'écrivent en notation anglaise dans les contenus : "C4", "F#3", "Bb4"
 * (C4 = do central, appelé Do3 dans la convention française) ; elles s'affichent en français.
 */
(function () {
  // ======================= THÉORIE =======================
  const LETTERS = 'CDEFGAB';
  const FR = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  const ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

  function parse(s) {
    if (typeof s !== 'string') return s;
    const m = s.match(/^([A-G])(bb|##|b|#|x)?(-?\d)$/);
    if (!m) throw new Error('Note invalide : ' + s);
    const acc = { bb: -2, b: -1, '#': 1, '##': 2, x: 2 }[m[2]] || 0;
    return { letter: LETTERS.indexOf(m[1]), acc, oct: Number(m[3]) };
  }
  const midi = n => 12 * (n.oct + 1) + NAT[n.letter] + n.acc;
  const dia = n => n.letter + 7 * n.oct;
  const fromDia = (d, acc) => ({ letter: ((d % 7) + 7) % 7, oct: Math.floor(d / 7), acc: acc || 0 });
  const nameFr = n => FR[n.letter] + ACC[n.acc];
  const nameEn = n => LETTERS[n.letter] + (n.acc > 0 ? '#'.repeat(n.acc) : 'b'.repeat(-n.acc));

  // Épelle une suite de notes à partir d'une fondamentale (demi-tons + décalage de lettres)
  function spell(root, semis, letters) {
    const r = parse(root), rm = midi(r);
    return semis.map((s, i) => {
      const n = fromDia(dia(r) + letters[i]);
      n.acc = rm + s - midi(n);
      return n;
    });
  }

  const SEVEN = [0, 1, 2, 3, 4, 5, 6, 7];
  const SCALES = {
    major: { name: 'Gamme majeure', semis: [0, 2, 4, 5, 7, 9, 11, 12] },
    minor: { name: 'Gamme mineure naturelle', semis: [0, 2, 3, 5, 7, 8, 10, 12] },
    harmonic: { name: 'Gamme mineure harmonique', semis: [0, 2, 3, 5, 7, 8, 11, 12] },
    melodic: { name: 'Gamme mineure mélodique (ascendante)', semis: [0, 2, 3, 5, 7, 9, 11, 12] },
    ionian: { name: 'Mode ionien', semis: [0, 2, 4, 5, 7, 9, 11, 12] },
    dorian: { name: 'Mode dorien', semis: [0, 2, 3, 5, 7, 9, 10, 12] },
    phrygian: { name: 'Mode phrygien', semis: [0, 1, 3, 5, 7, 8, 10, 12] },
    lydian: { name: 'Mode lydien', semis: [0, 2, 4, 6, 7, 9, 11, 12] },
    mixolydian: { name: 'Mode mixolydien', semis: [0, 2, 4, 5, 7, 9, 10, 12] },
    aeolian: { name: 'Mode éolien', semis: [0, 2, 3, 5, 7, 8, 10, 12] },
    locrian: { name: 'Mode locrien', semis: [0, 1, 3, 5, 6, 8, 10, 12] },
    pentaMajor: { name: 'Pentatonique majeure', semis: [0, 2, 4, 7, 9, 12], letters: [0, 1, 2, 4, 5, 7] },
    pentaMinor: { name: 'Pentatonique mineure', semis: [0, 3, 5, 7, 10, 12], letters: [0, 2, 3, 4, 6, 7] },
    blues: { name: 'Gamme blues', semis: [0, 3, 5, 6, 7, 10, 12], letters: [0, 2, 3, 3, 4, 6, 7] },
    chromatic: { name: 'Gamme chromatique', semis: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], letters: [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 7] }
  };
  const scaleNotes = (root, type) => { const sc = SCALES[type]; return spell(root, sc.semis, sc.letters || SEVEN); };

  const CHORDS = {
    maj: { name: 'majeur', sym: '', en: '', semis: [0, 4, 7] },
    min: { name: 'mineur', sym: 'm', en: 'm', semis: [0, 3, 7] },
    dim: { name: 'diminué', sym: '°', en: 'dim', semis: [0, 3, 6] },
    aug: { name: 'augmenté', sym: '+', en: 'aug', semis: [0, 4, 8] },
    sus2: { name: 'sus2', sym: 'sus2', en: 'sus2', semis: [0, 2, 7], letters: [0, 1, 4] },
    sus4: { name: 'sus4', sym: 'sus4', en: 'sus4', semis: [0, 5, 7], letters: [0, 3, 4] },
    maj7: { name: 'septième majeure', sym: '7M', en: 'maj7', semis: [0, 4, 7, 11] },
    dom7: { name: 'septième de dominante', sym: '7', en: '7', semis: [0, 4, 7, 10] },
    min7: { name: 'mineur septième', sym: 'm7', en: 'm7', semis: [0, 3, 7, 10] },
    hdim: { name: 'demi-diminué', sym: 'm7♭5', en: 'm7b5', semis: [0, 3, 6, 10] },
    dim7: { name: 'septième diminuée', sym: '°7', en: 'dim7', semis: [0, 3, 6, 9] }
  };
  const chordNotes = (root, type) => { const c = CHORDS[type]; return spell(root, c.semis, c.letters || [0, 2, 4, 6]); };
  const chordName = (root, type) => { const r = parse(root); return nameFr(r) + CHORDS[type].sym; };
  function chordQuality(notes) {
    const m0 = midi(notes[0]);
    const key = notes.map(n => midi(n) - m0).join();
    return Object.keys(CHORDS).find(k => CHORDS[k].semis.join() === key && !CHORDS[k].letters);
  }

  const INTERVALS = [
    { s: 1, l: 1, name: 'Seconde mineure', short: '2m' }, { s: 2, l: 1, name: 'Seconde majeure', short: '2M' },
    { s: 3, l: 2, name: 'Tierce mineure', short: '3m' }, { s: 4, l: 2, name: 'Tierce majeure', short: '3M' },
    { s: 5, l: 3, name: 'Quarte juste', short: '4J' }, { s: 6, l: 3, name: 'Triton (quarte augmentée)', short: '4+' },
    { s: 7, l: 4, name: 'Quinte juste', short: '5J' }, { s: 8, l: 5, name: 'Sixte mineure', short: '6m' },
    { s: 9, l: 5, name: 'Sixte majeure', short: '6M' }, { s: 10, l: 6, name: 'Septième mineure', short: '7m' },
    { s: 11, l: 6, name: 'Septième majeure', short: '7M' }, { s: 12, l: 7, name: 'Octave', short: '8J' }
  ];

  // Armures : nombre d'altérations (+ dièses, − bémols) → tonalités
  const KEYSIGS = {
    0: ['C4', 'A3'], 1: ['G4', 'E4'], 2: ['D4', 'B3'], 3: ['A3', 'F#4'], 4: ['E4', 'C#4'], 5: ['B3', 'G#3'], 6: ['F#4', 'D#4'], 7: ['C#4', 'A#3'],
    '-1': ['F4', 'D4'], '-2': ['Bb3', 'G3'], '-3': ['Eb4', 'C4'], '-4': ['Ab3', 'F4'], '-5': ['Db4', 'Bb3'], '-6': ['Gb4', 'Eb4'], '-7': ['Cb4', 'Ab3']
  };
  const SHARP_ORDER = ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'];
  const FLAT_ORDER = ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'];

  // Accords diatoniques d'une gamme (triades ou septièmes)
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  function diatonic(root, type, sevenths) {
    const sc = SCALES[type];
    const two = spell(root, sc.semis.slice(0, 7).concat(sc.semis.slice(0, 7).map(s => s + 12), sc.semis.slice(0, 7).map(s => s + 24)), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    return ROMAN.map((r, i) => {
      const notes = [two[i], two[i + 2], two[i + 4]].concat(sevenths ? [two[i + 6]] : []);
      const q = chordQuality(notes) || 'maj';
      const minorish = ['min', 'dim', 'min7', 'hdim', 'dim7'].includes(q);
      let roman = minorish ? r.toLowerCase() : r;
      if (q === 'dim') roman += '°';
      if (q === 'aug') roman += '+';
      if (sevenths) roman += { maj7: '7M', dom7: '7', min7: '7', hdim: 'ø7', dim7: '°7' }[q] || '';
      return { degree: i + 1, roman, notes, quality: q, name: nameFr(notes[0]) + CHORDS[q].sym };
    });
  }

  // ======================= SON =======================
  let ctx = null, master = null;
  function audio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.55;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(m, when, dur, vol) {
    const c = audio(), t = c.currentTime + (when || 0), f = 440 * Math.pow(2, (m - 69) / 12);
    vol = vol || 0.3; dur = dur || 1;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(vol * 0.35, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const o1 = c.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
    const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
    const g2 = c.createGain(); g2.gain.value = 0.25;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function tick(when, accent) {
    const c = audio(), t = c.currentTime + (when || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'square'; o.frequency.value = accent ? 1760 : 1100;
    g.gain.setValueAtTime(accent ? 0.25 : 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.06);
  }
  // Joue une suite d'« événements » : chaque événement est une liste de notes jouées ensemble
  function playEvents(events, step, onStep) {
    step = step || 0.6;
    const timers = [];
    events.forEach((ev, i) => {
      ev.forEach(n => tone(midi(n), i * step, Math.max(step * 1.6, 0.9), ev.length > 1 ? 0.22 : 0.32));
      if (onStep) timers.push(setTimeout(() => onStep(i), i * step * 1000));
    });
    if (onStep) timers.push(setTimeout(() => onStep(-1), events.length * step * 1000 + 300));
    return timers;
  }

  // ======================= PORTÉE (SVG) =======================
  const SP = 10; // écart entre deux lignes
  const BOTTOM = { treble: dia(parse('E4')), bass: dia(parse('G2')) };
  function staffSVG(o) {
    const clef = o.clef || 'treble';
    const items = o.items || []; // [{notes:[...], label}]
    const ks = o.keySig || 0;
    const top = 30, bottomY = top + 4 * SP;
    const yOf = n => bottomY - (dia(n) - BOTTOM[clef]) * (SP / 2);
    const ksX = 58, ksW = Math.abs(ks) * 11;
    const timeX = ksX + ksW + (ks ? 6 : 0);
    const startX = timeX + (o.time ? 28 : 6) + 22;
    const gap = o.gap || 46;
    const width = Math.max(o.minWidth || 0, startX + items.length * gap + 10);
    const height = 120;
    const ink = '#1d1d1f';
    let s = `<svg class="staff-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`;
    for (let i = 0; i < 5; i++) s += `<line x1="6" x2="${width - 4}" y1="${top + i * SP}" y2="${top + i * SP}" stroke="${ink}" stroke-width="1"/>`;
    s += `<line x1="6" x2="6" y1="${top}" y2="${bottomY}" stroke="${ink}"/><line x1="${width - 4}" x2="${width - 4}" y1="${top}" y2="${bottomY}" stroke="${ink}"/>`;
    // Clé
    if (clef === 'treble') s += `<text x="12" y="${bottomY + 11}" font-size="66" class="clef" fill="${ink}">𝄞</text>`;
    else s += `<text x="12" y="${top + 31}" font-size="38" class="clef" fill="${ink}">𝄢</text>`;
    // Armure
    const shift = clef === 'bass' ? -14 : 0;
    const order = ks > 0 ? SHARP_ORDER : FLAT_ORDER;
    for (let i = 0; i < Math.abs(ks); i++) {
      const n = parse(order[i]);
      const y = bottomY - (dia(n) + shift - BOTTOM[clef]) * (SP / 2);
      s += `<text x="${ksX + i * 11}" y="${y + (ks > 0 ? 5 : 3)}" font-size="${ks > 0 ? 20 : 22}" fill="${ink}" class="acc">${ks > 0 ? '♯' : '♭'}</text>`;
    }
    if (o.time) {
      const [a, b] = o.time.split('/');
      s += `<text x="${timeX + 4}" y="${top + 18}" font-size="22" font-weight="700" fill="${ink}" class="tsig">${a}</text><text x="${timeX + 4}" y="${top + 38}" font-size="22" font-weight="700" fill="${ink}" class="tsig">${b}</text>`;
    }
    // Notes
    items.forEach((it, i) => {
      const x = startX + i * gap;
      const color = o.highlight === i ? '#7c3aed' : (it.color || ink);
      const notes = it.notes.slice().sort((a, b) => dia(a) - dia(b));
      // lignes supplémentaires
      const ds = notes.map(n => dia(n) - BOTTOM[clef]);
      const minP = Math.min(...ds), maxP = Math.max(...ds);
      for (let p = -2; p >= minP; p -= 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${bottomY - p * SP / 2}" y2="${bottomY - p * SP / 2}" stroke="${ink}" stroke-width="1.2"/>`;
      for (let p = 10; p <= maxP; p += 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${bottomY - p * SP / 2}" y2="${bottomY - p * SP / 2}" stroke="${ink}" stroke-width="1.2"/>`;
      let prev = null, accCol = 0;
      notes.forEach(n => {
        const p = dia(n) - BOTTOM[clef];
        const y = bottomY - p * SP / 2;
        const dx = (prev !== null && p - prev === 1) ? 12 : 0; // seconde : décalage
        prev = dx ? null : p;
        s += `<ellipse cx="${x + dx}" cy="${y}" rx="6.6" ry="4.6" transform="rotate(-20 ${x + dx} ${y})" fill="${it.filled ? color : 'none'}" stroke="${color}" stroke-width="2.2"/>`;
        if (n.acc && !it.noAcc) {
          s += `<text x="${x - 20 - accCol * 9}" y="${y + (n.acc < 0 ? 3 : 5)}" font-size="${Math.abs(n.acc) === 2 ? 15 : 19}" fill="${color}" class="acc">${ACC[n.acc]}</text>`;
          accCol = accCol ? 0 : 1;
        }
      });
      if (it.label) s += `<text x="${x}" y="${height - 6}" font-size="12" text-anchor="middle" fill="#555" class="lbl">${it.label}</text>`;
    });
    return s + '</svg>';
  }

  // ======================= CLAVIER (SVG) =======================
  const isBlack = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
  function keyboardEl(o) {
    const from = midi(parse(o.from || 'C4')), to = midi(parse(o.to || 'B5'));
    const W = o.small ? 22 : 30, H = o.small ? 90 : 128, BW = W * 0.62, BH = H * 0.62;
    const whites = [], blacks = [];
    let wi = 0;
    for (let m = from; m <= to; m++) {
      if (isBlack(m)) blacks.push({ m, x: wi * W - BW / 2 });
      else { whites.push({ m, x: wi * W }); wi++; }
    }
    const width = wi * W + 2;
    const wrap = document.createElement('div');
    wrap.className = 'piano';
    let svg = `<svg viewBox="0 0 ${width} ${H + 2}" width="${width}" height="${H + 2}" xmlns="http://www.w3.org/2000/svg">`;
    whites.forEach(k => { svg += `<rect class="key white" data-m="${k.m}" x="${k.x + 1}" y="1" width="${W - 1}" height="${H}" rx="4"/>`; });
    blacks.forEach(k => { svg += `<rect class="key black" data-m="${k.m}" x="${k.x + 1}" y="1" width="${BW}" height="${BH}" rx="3"/>`; });
    whites.forEach(k => { svg += `<text class="klabel" data-m="${k.m}" x="${k.x + W / 2 + 1}" y="${H - 8}" text-anchor="middle"></text>`; });
    blacks.forEach(k => { svg += `<text class="klabel on-black" data-m="${k.m}" x="${k.x + BW / 2 + 1}" y="${BH - 8}" text-anchor="middle"></text>`; });
    wrap.innerHTML = svg + '</svg>';
    const api = {
      el: wrap,
      // marks : [{note, cls}] ; showNames : afficher le nom des notes marquées ; allNames : toutes les touches blanches
      mark(marks, opts) {
        opts = opts || {};
        wrap.querySelectorAll('.key').forEach(k => k.classList.remove('hl', 'ok', 'ko', 'now'));
        wrap.querySelectorAll('.klabel').forEach(t => { t.textContent = ''; });
        if (opts.allNames) wrap.querySelectorAll('.klabel:not(.on-black)').forEach(t => { const m = Number(t.dataset.m); t.textContent = FR[NAT.indexOf(((m % 12) + 12) % 12)]; });
        (marks || []).forEach(mk => {
          const n = parse(mk.note || mk);
          const m = midi(n);
          const k = wrap.querySelector(`.key[data-m="${m}"]`);
          if (k) k.classList.add(mk.cls || 'hl');
          const t = wrap.querySelector(`.klabel[data-m="${m}"]`);
          if (t && opts.names !== false) t.textContent = nameFr(n);
        });
      },
      onPress: null
    };
    wrap.addEventListener('pointerdown', e => {
      const k = e.target.closest('.key');
      if (!k) return;
      const m = Number(k.dataset.m);
      if (o.sound !== false) tone(m, 0, 1);
      k.classList.add('down');
      setTimeout(() => k.classList.remove('down'), 180);
      if (api.onPress) api.onPress(m);
    });
    return api;
  }

  // ======================= BLOCS DE CONTENU =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const accLabel = n => nameFr(n);

  // Bloc générique : portée + clavier + bouton lecture
  function createNotes(b) {
    const events = (b.events || (b.notes || []).map(x => Array.isArray(x) ? x : [x])).map(ev => ev.map(parse));
    const mode = b.mode || 'seq';
    const wrap = h(`<div class="music-block">
        ${b.title ? `<h4>${b.title}</h4>` : ''}
        <div class="paper"></div>
        ${b.names !== false ? '<div class="note-names"></div>' : ''}
        <div class="kb-holder"></div>
        <div class="music-actions"><button class="btn small primary" data-a="play">▶ Écouter</button>${mode === 'both' ? '<button class="btn small" data-a="chord">▶ Accord plaqué</button>' : ''}</div>
        ${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}
      </div>`);
    const paper = wrap.querySelector('.paper');
    const items = mode === 'chord' ? [{ notes: events.flat() }] : events.map((ev, i) => ({ notes: ev, label: b.labels ? b.labels[i] : '' }));
    const draw = hl => { paper.innerHTML = staffSVG({ clef: b.clef, items, keySig: b.keySig, time: b.time, highlight: hl, gap: b.gap }); };
    draw(-1);
    const names = wrap.querySelector('.note-names');
    if (names) names.innerHTML = (b.nameRow || events.map(ev => ev.map(accLabel).join(' + '))).map((t, i) => `<span data-i="${i}">${t}</span>`).join(mode === 'chord' ? ' · ' : ' ');
    let kb = null;
    if (b.keyboard !== false) {
      const all = events.flat(), ms = all.map(midi);
      const lo = Math.min(...ms), hi = Math.max(...ms);
      kb = keyboardEl({ from: b.from || ('C' + (Math.floor(lo / 12) - 1)), to: b.to || ('B' + (Math.floor(hi / 12) - 1)) });
      wrap.querySelector('.kb-holder').appendChild(kb.el);
      kb.mark(all);
    }
    const step = b.step || (mode === 'chord' ? 0.4 : 0.55);
    wrap.querySelector('[data-a="play"]').onclick = () => {
      const evs = mode === 'chord' ? [events.flat()] : events;
      playEvents(evs, step, i => {
        if (mode !== 'chord') draw(i);
        if (names) names.querySelectorAll('span').forEach(s => s.classList.toggle('now', Number(s.dataset.i) === i));
        if (kb) kb.mark(i >= 0 ? evs[i].map(n => ({ note: n, cls: 'now' })).concat(events.flat().map(n => n)) : events.flat());
      });
    };
    const chordBtn = wrap.querySelector('[data-a="chord"]');
    if (chordBtn) chordBtn.onclick = () => playEvents([events.flat()], 1);
    return wrap;
  }

  function createScale(b) {
    const notes = scaleNotes(b.root, b.scale);
    const sc = SCALES[b.scale];
    const steps = sc.semis.slice(1).map((s, i) => s - sc.semis[i]);
    const stepTxt = d => ({ 1: '½', 2: 'T', 3: 'T½', 4: '2T' }[d] || d);
    const block = createNotes({
      title: b.title || `${sc.name} de ${nameFr(parse(b.root))}`,
      clef: b.clef, notes: notes.map(nameEn).map((x, i) => x + notes[i].oct), caption: b.caption,
      step: b.step
    });
    const formula = h(`<div class="formula">${steps.map(d => `<span class="${d === 1 ? 'half' : ''}">${stepTxt(d)}</span>`).join('')}</div>`);
    block.querySelector('.note-names').after(formula);
    return block;
  }

  function createChord(b) {
    const notes = chordNotes(b.root, b.chord);
    const c = CHORDS[b.chord];
    const wrap = h(`<div class="music-block"><h4>${b.title || `Accord de ${nameFr(parse(b.root))} ${c.name} (${chordName(b.root, b.chord)})`}</h4><div class="chord-row"></div>${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    const row = wrap.querySelector('.chord-row');
    const inv = b.inversions ? notes.length : 1;
    const voicings = [];
    for (let i = 0; i < inv; i++) {
      const v = notes.slice(i).concat(notes.slice(0, i).map(n => ({ letter: n.letter, acc: n.acc, oct: n.oct + 1 })));
      voicings.push(v);
    }
    const labels = ['État fondamental', '1er renversement', '2e renversement', '3e renversement'];
    voicings.forEach((v, i) => {
      const cell = h(`<div class="chord-cell"><div class="paper"></div><div class="note-names">${v.map(nameFr).join(' – ')}</div>
        <div class="music-actions"><button class="btn small primary">▶ Écouter</button></div>${inv > 1 ? `<div class="chord-lbl">${labels[i]}</div>` : ''}</div>`);
      cell.querySelector('.paper').innerHTML = staffSVG({ clef: b.clef, items: [{ notes: v }] , minWidth: 150});
      cell.querySelector('button').onclick = () => { playEvents(v.map(n => [n]), 0.35); setTimeout(() => playEvents([v], 1), v.length * 350 + 150); };
      row.appendChild(cell);
    });
    if (b.keyboard !== false) {
      const kb = keyboardEl({ from: 'C' + notes[0].oct, to: 'B' + (notes[0].oct + 1) });
      kb.mark(voicings[0]);
      wrap.insertBefore(kb.el, row.nextSibling);
    }
    return wrap;
  }

  // Accords d'une tonalité, chacun jouable
  function createChordList(b) {
    const chords = diatonic(b.root, b.scale || 'major', b.sevenths);
    const wrap = h(`<div class="music-block"><h4>${b.title || 'Les accords de la gamme'}</h4><div class="chord-grid"></div>${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    const grid = wrap.querySelector('.chord-grid');
    chords.forEach(c => {
      const cell = h(`<button class="chord-chip"><span class="roman">${c.roman}</span><span class="cname">${c.name}</span><span class="cnotes">${c.notes.map(nameFr).join(' ')}</span><span class="cq">${CHORDS[c.quality].name}</span></button>`);
      cell.onclick = () => playEvents([c.notes], 1);
      grid.appendChild(cell);
    });
    return wrap;
  }

  // Progression d'accords dans une tonalité
  function createProgression(b) {
    const chords = diatonic(b.root, b.scale || 'major', b.sevenths);
    const seq = b.degrees.map(d => chords[d - 1]);
    const wrap = h(`<div class="music-block"><h4>${b.title || 'Progression'}</h4>
      <div class="prog-row">${seq.map((c, i) => `<div class="prog-chip" data-i="${i}"><span class="roman">${c.roman}</span><span class="cname">${c.name}</span></div>`).join('')}</div>
      <div class="music-actions"><button class="btn small primary">▶ Écouter</button></div>
      ${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    wrap.querySelector('button').onclick = () => {
      const evs = seq.map(c => [{ letter: c.notes[0].letter, acc: c.notes[0].acc, oct: c.notes[0].oct - 1 }].concat(c.notes));
      playEvents(evs, b.step || 1, i => wrap.querySelectorAll('.prog-chip').forEach(x => x.classList.toggle('now', Number(x.dataset.i) === i)));
    };
    return wrap;
  }

  // ======================= EXERCICES =======================
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // Squelette commun : série de N questions avec score
  function drillShell(b, title, onDone) {
    const total = b.count || 10;
    const wrap = h(`<div class="music-block drill">
      <div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="music-caption">${b.prompt}</p>` : ''}
      <div class="drill-stage"></div>
      <div class="drill-answers"></div>
      <div class="board-status info drill-status"></div>
      <div class="music-actions drill-actions"></div>
    </div>`);
    const st = { n: 0, ok: 0, total, answered: false };
    const score = wrap.querySelector('.drill-score');
    const status = wrap.querySelector('.drill-status');
    const upd = () => { score.textContent = `Question ${Math.min(st.n + 1, total)}/${total} · ✅ ${st.ok}`; };
    const api = {
      wrap, st,
      stage: wrap.querySelector('.drill-stage'),
      answers: wrap.querySelector('.drill-answers'),
      actions: wrap.querySelector('.drill-actions'),
      setStatus(t, c) { status.textContent = t; status.className = 'board-status drill-status ' + (c || 'info'); },
      result(good, text) {
        if (st.answered) return;
        st.answered = true;
        if (good) st.ok++;
        api.setStatus((good ? '✅ ' : '❌ ') + text, good ? 'ok' : 'ko');
        const next = h(`<button class="btn small primary">${st.n + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}</button>`);
        next.onclick = () => { st.n++; api.next(); };
        api.answers.appendChild(next);
        upd();
      },
      next() {
        if (st.n >= total) {
          const pct = Math.round(st.ok / total * 100);
          api.stage.innerHTML = '';
          api.answers.innerHTML = '';
          api.actions.innerHTML = '';
          api.setStatus(`${pct >= 80 ? '🎉' : '💪'} Score : ${st.ok}/${total} (${pct} %)${pct >= 80 ? ' — exercice réussi !' : ' — vise 80 % pour valider.'}`, pct >= 80 ? 'ok' : 'ko');
          if (pct >= 80 && onDone) onDone();
          const again = h('<button class="btn small primary">↺ Nouvelle série</button>');
          again.onclick = () => { st.n = 0; st.ok = 0; api.next(); };
          api.answers.appendChild(again);
          score.textContent = '';
          return;
        }
        st.answered = false;
        api.answers.innerHTML = '';
        api.actions.innerHTML = '';
        api.setStatus(b.waitText || 'Choisis ta réponse.');
        upd();
        api.ask();
      },
      ask: null
    };
    return api;
  }

  // Lecture de notes sur la portée
  function createNoteDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Lis la note', onDone);
    const lo = dia(parse(b.from || 'C4')), hi = dia(parse(b.to || 'A5'));
    const kb = b.answer === 'keyboard' ? keyboardEl({ from: b.kbFrom || 'C4', to: b.kbTo || 'B5' }) : null;
    let last = null;
    d.ask = () => {
      let dd; do { dd = lo + Math.floor(Math.random() * (hi - lo + 1)); } while (dd === last && hi > lo);
      last = dd;
      const n = fromDia(dd, b.accidentals ? pick([-1, 0, 0, 1]) : 0);
      if ((n.acc === 1 && (n.letter === 2 || n.letter === 6)) || (n.acc === -1 && (n.letter === 0 || n.letter === 3))) n.acc = 0;
      d.stage.innerHTML = `<div class="paper">${staffSVG({ clef: b.clef, items: [{ notes: [n] }], minWidth: 170 })}</div>`;
      if (b.sound !== false) {
        const play = h('<button class="btn small">🔊 Entendre la note</button>');
        play.onclick = () => tone(midi(n), 0, 1.2);
        d.actions.appendChild(play);
      }
      const correct = nameFr(n);
      if (kb) {
        d.answers.appendChild(kb.el);
        kb.mark([]);
        kb.onPress = m => {
          if (d.st.answered) return;
          const good = ((m - midi(n)) % 12 + 12) % 12 === 0;
          kb.mark([{ note: n, cls: 'ok' }]);
          d.result(good, good ? `C'est bien ${correct}.` : `C'était ${correct}.`);
        };
      } else {
        const options = b.accidentals ? shuffle([correct].concat(shuffle(FR.flatMap(f => [f, f + '♯', f + '♭']).filter(x => x !== correct)).slice(0, 3))) : FR;
        options.forEach(o => {
          const btn = h(`<button class="btn opt-btn">${o}</button>`);
          btn.onclick = () => {
            if (d.st.answered) return;
            const good = o === correct;
            btn.classList.add(good ? 'good' : 'bad');
            if (!good) [...d.answers.querySelectorAll('.opt-btn')].find(x => x.textContent === correct).classList.add('good');
            tone(midi(n), 0, 1);
            d.result(good, good ? `C'est bien ${correct}.` : `C'était ${correct}.`);
          };
          d.answers.appendChild(btn);
        });
      }
    };
    d.next();
    return d.wrap;
  }

  // Trouver une note nommée sur le clavier
  function createKeyDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Trouve la note sur le clavier', onDone);
    const kb = keyboardEl({ from: b.from || 'C4', to: b.to || 'B4' });
    const pool = b.notes || ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'];
    let last = null;
    d.ask = () => {
      let s; do { s = pick(pool); } while (s === last && pool.length > 1);
      last = s;
      const n = parse(s);
      d.stage.innerHTML = `<div class="big-question">${nameFr(n)}</div>`;
      d.answers.appendChild(kb.el);
      kb.mark([]);
      kb.onPress = m => {
        if (d.st.answered) return;
        const good = ((m - midi(n)) % 12 + 12) % 12 === 0;
        kb.mark([{ note: n, cls: 'ok' }]);
        d.result(good, good ? 'Bravo !' : `${nameFr(n)} était la touche en vert.`);
      };
    };
    d.next();
    return d.wrap;
  }

  // Entraînement de l'oreille
  const CADENCES = {
    parfaite: { name: 'Cadence parfaite (V → I)', degrees: [1, 4, 5, 1] },
    plagale: { name: 'Cadence plagale (IV → I)', degrees: [1, 5, 4, 1] },
    demi: { name: 'Demi-cadence (→ V)', degrees: [1, 4, 1, 5] },
    rompue: { name: 'Cadence rompue (V → vi)', degrees: [1, 4, 5, 6] }
  };
  function createEarDrill(b, onDone) {
    const kind = b.kind;
    const titles = { interval: 'Reconnais l\'intervalle', chord: 'Reconnais l\'accord', scale: 'Reconnais la gamme', cadence: 'Reconnais la cadence' };
    const d = drillShell(b, b.title || titles[kind], onDone);
    let current = null, last = null;
    const roots = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'Bb3', 'C4', 'D4', 'Eb4'];
    const optionsFor = () => {
      if (kind === 'interval') return (b.items || [3, 4, 5, 7, 12]).map(s => ({ key: s, label: INTERVALS.find(i => i.s === s).name }));
      if (kind === 'chord') return (b.items || ['maj', 'min']).map(k => ({ key: k, label: CHORDS[k].name[0].toUpperCase() + CHORDS[k].name.slice(1) }));
      if (kind === 'scale') return (b.items || ['major', 'minor']).map(k => ({ key: k, label: SCALES[k].name }));
      return (b.items || Object.keys(CADENCES)).map(k => ({ key: k, label: CADENCES[k].name }));
    };
    const opts = optionsFor();
    function events(q) {
      const r = parse(q.root);
      if (kind === 'interval') {
        const iv = INTERVALS.find(i => i.s === q.key);
        const top = fromDia(dia(r) + iv.l); top.acc = midi(r) + iv.s - midi(top);
        const mode = b.mode || 'asc';
        if (mode === 'harm') return [[r, top]];
        if (mode === 'desc') return [[top], [r]];
        return [[r], [top]];
      }
      if (kind === 'chord') { const n = chordNotes(q.root, q.key); return b.arpeggio ? n.map(x => [x]).concat([n]) : [n]; }
      if (kind === 'scale') return scaleNotes(q.root, q.key).map(x => [x]);
      const chords = diatonic(q.root, 'major');
      return CADENCES[q.key].degrees.map(dg => { const c = chords[dg - 1]; return [{ letter: c.notes[0].letter, acc: c.notes[0].acc, oct: c.notes[0].oct - 1 }].concat(c.notes); });
    }
    const stepOf = () => (kind === 'scale' ? 0.32 : kind === 'cadence' ? 0.9 : kind === 'chord' && b.arpeggio ? 0.35 : 0.7);
    const play = () => playEvents(events(current), stepOf());
    d.ask = () => {
      let o; do { o = pick(opts); } while (opts.length > 1 && last && o.key === last);
      last = o.key;
      current = { key: o.key, root: kind === 'cadence' ? pick(['C4', 'D4', 'F4', 'G4', 'A3', 'Bb3']) : pick(roots) };
      d.stage.innerHTML = '<div class="big-question">🎧</div>';
      const again = h('<button class="btn small">🔊 Réécouter</button>');
      again.onclick = play;
      d.actions.appendChild(again);
      if (kind === 'interval' || kind === 'chord') {
        const ref = h('<button class="btn small">🎵 Note de départ</button>');
        ref.onclick = () => tone(midi(parse(current.root)), 0, 1);
        d.actions.appendChild(ref);
      }
      opts.forEach(op => {
        const btn = h(`<button class="btn opt-btn">${op.label}</button>`);
        btn.onclick = () => {
          if (d.st.answered) { current2(op); return; }
          const good = op.key === current.key;
          btn.classList.add(good ? 'good' : 'bad');
          if (!good) [...d.answers.querySelectorAll('.opt-btn')][opts.indexOf(opts.find(x => x.key === current.key))].classList.add('good');
          d.result(good, good ? 'Bonne réponse !' : `C'était : ${opts.find(x => x.key === current.key).label}. Clique sur les réponses pour comparer.`);
        };
        d.answers.appendChild(btn);
      });
      setTimeout(play, 250);
    };
    // Après la réponse : cliquer une option la fait entendre pour comparer
    function current2(op) { playEvents(events({ key: op.key, root: current.root }), stepOf()); }
    const start = h('<button class="btn primary">▶ Commencer l\'entraînement</button>');
    d.answers.appendChild(start);
    d.setStatus('Clique sur « Commencer » (le son est nécessaire).');
    start.onclick = () => { audio(); d.next(); };
    return d.wrap;
  }

  // Reconnaître une armure
  function createKeySigDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Quelle est la tonalité ?', onDone);
    const max = b.max || 7;
    let last = null;
    const label = (s, minor) => nameFr(parse(KEYSIGS[s][minor ? 1 : 0])) + (minor ? ' mineur' : ' majeur');
    d.ask = () => {
      let k; do { k = Math.floor(Math.random() * (2 * max + 1)) - max; } while (k === last);
      last = k;
      const minor = b.minor ? Math.random() < 0.5 : false;
      d.stage.innerHTML = `<div class="paper">${staffSVG({ clef: b.clef, keySig: k, items: [], minWidth: 190 })}</div>${b.minor ? `<p class="music-caption">Indice : la gamme est ${minor ? 'mineure' : 'majeure'}.</p>` : ''}`;
      const correct = label(k, minor);
      const others = shuffle(Object.keys(KEYSIGS).filter(x => Number(x) !== k && Math.abs(Number(x)) <= max)).slice(0, 3).map(x => label(Number(x), minor));
      shuffle([correct].concat(others)).forEach(o => {
        const btn = h(`<button class="btn opt-btn">${o}</button>`);
        btn.onclick = () => {
          if (d.st.answered) return;
          const good = o === correct;
          btn.classList.add(good ? 'good' : 'bad');
          if (!good) [...d.answers.querySelectorAll('.opt-btn')].find(x => x.textContent === correct).classList.add('good');
          const n = Math.abs(k);
          d.result(good, `${correct} : ${n === 0 ? 'aucune altération' : n + ' ' + (k > 0 ? 'dièse' : 'bémol') + (n > 1 ? 's' : '')}.`);
        };
        d.answers.appendChild(btn);
      });
    };
    d.next();
    return d.wrap;
  }

  // ======================= RYTHME =======================
  const DUR = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, 'h.': 3, 'q.': 1.5, 'e.': 0.75, t: 1 / 3 };
  function rhythmSVG(pattern, highlight) {
    const xs = []; let x = 24;
    pattern.forEach(p => { xs.push(x); const base = p.replace('r', ''); x += Math.max(30, (DUR[base] || 1) * 30); });
    const width = x + 10, H = 90, base = 60, ink = '#1d1d1f';
    let s = `<svg class="staff-svg" viewBox="0 0 ${width} ${H}" width="${width}" height="${H}" xmlns="http://www.w3.org/2000/svg"><line x1="6" x2="${width - 4}" y1="${base}" y2="${base}" stroke="${ink}"/>`;
    pattern.forEach((p, i) => {
      const cx = xs[i], col = highlight === i ? '#7c3aed' : ink;
      const rest = p.endsWith('r'), v = p.replace('r', ''), dot = v.endsWith('.'), b = v.replace('.', '');
      if (rest) {
        if (b === 'w') s += `<rect x="${cx - 7}" y="${base - 10}" width="14" height="5" fill="${col}"/>`;
        else if (b === 'h') s += `<rect x="${cx - 7}" y="${base - 5}" width="14" height="5" fill="${col}"/>`;
        else s += `<text x="${cx - 6}" y="${base + 2}" font-size="30" fill="${col}" class="acc">${b === 'q' ? '𝄽' : '𝄾'}</text>`;
      } else {
        const filled = !['w', 'h'].includes(b);
        s += `<ellipse cx="${cx}" cy="${base}" rx="6.6" ry="4.6" transform="rotate(-20 ${cx} ${base})" fill="${filled ? col : 'none'}" stroke="${col}" stroke-width="2.2"/>`;
        if (b !== 'w') s += `<line x1="${cx + 6}" x2="${cx + 6}" y1="${base}" y2="${base - 34}" stroke="${col}" stroke-width="1.6"/>`;
        if (b === 'e' || b === 's' || b === 't') s += `<path d="M ${cx + 6} ${base - 34} q 10 8 8 20" fill="none" stroke="${col}" stroke-width="2"/>`;
        if (b === 's') s += `<path d="M ${cx + 6} ${base - 27} q 10 8 8 20" fill="none" stroke="${col}" stroke-width="2"/>`;
        if (b === 't') s += `<text x="${cx}" y="${base - 40}" font-size="11" text-anchor="middle" fill="${col}">3</text>`;
      }
      if (dot) s += `<circle cx="${cx + 12}" cy="${base - 2}" r="2.2" fill="${col}"/>`;
    });
    return s + '</svg>';
  }
  function createRhythm(b) {
    const pattern = b.pattern;
    const wrap = h(`<div class="music-block"><h4>${b.title || 'Rythme'}</h4><div class="paper"></div>
      <div class="music-actions"><button class="btn small primary" data-a="play">▶ Écouter (${b.bpm || 80} BPM)</button><label class="chk"><input type="checkbox" checked> Métronome</label></div>
      ${b.caption ? `<p class="music-caption">${b.caption}</p>` : ''}</div>`);
    const paper = wrap.querySelector('.paper');
    const draw = i => { paper.innerHTML = rhythmSVG(pattern, i); };
    draw(-1);
    wrap.querySelector('[data-a="play"]').onclick = () => {
      const beat = 60 / (b.bpm || 80);
      const beats = b.beats || 4;
      let t = beat * beats; // une mesure de décompte
      const total = pattern.reduce((a, p) => a + (DUR[p.replace('r', '')] || 1), 0);
      if (wrap.querySelector('input').checked) for (let k = 0; k < Math.ceil(total) + beats; k++) tick(k * beat, k % beats === 0);
      pattern.forEach((p, i) => {
        const len = DUR[p.replace('r', '')] || 1;
        if (!p.endsWith('r')) tone(b.pitch || 72, t, Math.min(len * beat, 1.2), 0.3);
        setTimeout(() => draw(i), t * 1000);
        t += len * beat;
      });
      setTimeout(() => draw(-1), t * 1000 + 300);
    };
    return wrap;
  }

  function createMetronome() {
    const wrap = h(`<div class="music-block metronome"><h4>⏱️ Métronome</h4>
      <div class="metro-row">
        <div class="metro-bpm"><span class="bpm-val">90</span> BPM</div>
        <input type="range" min="40" max="208" value="90">
        <select><option value="2">2 temps</option><option value="3">3 temps</option><option value="4" selected>4 temps</option><option value="6">6/8 (2 temps composés)</option></select>
        <button class="btn primary" data-a="go">▶ Démarrer</button>
      </div>
      <div class="metro-dots"></div>
      <p class="music-caption tempo-name"></p></div>`);
    const range = wrap.querySelector('input'), val = wrap.querySelector('.bpm-val'), sel = wrap.querySelector('select');
    const dots = wrap.querySelector('.metro-dots'), go = wrap.querySelector('[data-a="go"]'), tn = wrap.querySelector('.tempo-name');
    const TEMPI = [[40, 'Largo (très lent)'], [60, 'Larghetto / Adagio (lent)'], [76, 'Andante (allant)'], [108, 'Moderato (modéré)'], [120, 'Allegro (rapide)'], [168, 'Presto (très rapide)']];
    const tempoName = bpm => TEMPI.filter(t => bpm >= t[0]).pop()[1];
    let timer = null, beat = 0, nextT = 0;
    const drawDots = () => { const n = Number(sel.value); dots.innerHTML = Array.from({ length: n }, (_, i) => `<span class="dot${i === 0 ? ' accent' : ''}"></span>`).join(''); };
    const upd = () => { val.textContent = range.value; tn.textContent = 'Tempo : ' + tempoName(Number(range.value)); };
    range.oninput = upd; sel.onchange = () => { drawDots(); beat = 0; };
    function schedule() {
      if (!document.body.contains(wrap)) { clearInterval(timer); return; }
      const c = audio();
      const n = Number(sel.value);
      const interval = Number(sel.value) === 6 ? 60 / Number(range.value) / 3 * 1 : 60 / Number(range.value);
      while (nextT < c.currentTime + 0.12) {
        const i = beat % n;
        const accent = i === 0 || (n === 6 && i === 3);
        tick(nextT - c.currentTime, accent);
        const delay = Math.max(0, (nextT - c.currentTime) * 1000);
        setTimeout(() => dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k === i)), delay);
        nextT += interval; beat++;
      }
    }
    go.onclick = () => {
      if (timer) { clearInterval(timer); timer = null; go.textContent = '▶ Démarrer'; dots.querySelectorAll('.dot').forEach(d => d.classList.remove('on')); return; }
      const c = audio(); nextT = c.currentTime + 0.05; beat = 0;
      timer = setInterval(schedule, 25);
      go.textContent = '⏸ Arrêter';
    };
    drawDots(); upd();
    return wrap;
  }

  window.Music = {
    parse, midi, nameFr, nameEn, spell, scaleNotes, chordNotes, chordName, diatonic, SCALES, CHORDS, INTERVALS, KEYSIGS,
    tone, playEvents, staffSVG, keyboardEl,
    createNotes, createScale, createChord, createChordList, createProgression,
    createNoteDrill, createKeyDrill, createEarDrill, createKeySigDrill, createRhythm, createMetronome
  };
})();

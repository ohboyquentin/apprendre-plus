/*
 * Guitare : son de corde pincée (Karplus-Strong), diagrammes d'accords, manche, tablatures jouées,
 * rythmiques en boucle, accordeur (micro) et exercices.
 */
(function () {
  // ======================= DONNÉES =======================
  const OPEN = [40, 45, 50, 55, 59, 64]; // cordes 6 → 1 : Mi2 La2 Ré3 Sol3 Si3 Mi4
  const midiOf = (string, fret) => OPEN[6 - string] + fret;
  const FR = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const EN = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const NATURALS = [0, 2, 4, 5, 7, 9, 11];
  const noteName = (m, lang) => (lang === 'en' ? EN : FR)[((m % 12) + 12) % 12];
  const fullName = m => `${FR[m % 12]} (${EN[m % 12]})`;
  const ROOT_FR = { C: 'Do', D: 'Ré', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  const QUAL_FR = { '': 'majeur', m: 'mineur', 7: 'septième', maj7: 'majeur 7', m7: 'mineur 7', sus2: 'sus2', sus4: 'sus4', add9: 'add9', 5: 'power chord' };
  function chordFr(name) {
    const m = name.match(/^([A-G])([#b]?)(.*)$/);
    if (!m) return name;
    return `${ROOT_FR[m[1]]}${m[2] === '#' ? '♯' : m[2] === 'b' ? '♭' : ''} ${QUAL_FR[m[3]] || m[3]}`;
  }
  const pretty = name => name.replace('#', '♯').replace(/^([A-G])b/, '$1♭');

  // f : frettes des cordes 6 → 1 (x = étouffée) ; fg : doigts (1 index … 4 auriculaire) ; barre : [case, de la corde, à la corde]
  const CHORDS = {
    C: { f: 'x32010', fg: '032010' }, D: { f: 'xx0232', fg: '000132' }, E: { f: '022100', fg: '023100' },
    G: { f: '320003', fg: '210003' }, A: { f: 'x02220', fg: '001230' },
    Am: { f: 'x02210', fg: '002310' }, Em: { f: '022000', fg: '023000' }, Dm: { f: 'xx0231', fg: '000231' },
    F: { f: '133211', fg: '134211', barre: [1, 6, 1] }, Fmaj7: { f: 'xx3210', fg: '003210' },
    E7: { f: '020100', fg: '020100' }, A7: { f: 'x02020', fg: '002030' }, D7: { f: 'xx0212', fg: '000213' },
    G7: { f: '320001', fg: '320001' }, C7: { f: 'x32310', fg: '032410' }, B7: { f: 'x21202', fg: '021304' },
    Am7: { f: 'x02010', fg: '002010' }, Em7: { f: '020000', fg: '020000' }, Dm7: { f: 'xx0211', fg: '000211' },
    Cmaj7: { f: 'x32000', fg: '032000' },
    Bm: { f: 'x24432', fg: '013421', barre: [2, 5, 1] }, 'F#m': { f: '244222', fg: '134111', barre: [2, 6, 1] },
    Gm: { f: '355333', fg: '134111', barre: [3, 6, 1] }, Cm: { f: 'x35543', fg: '013421', barre: [3, 5, 1] },
    Bb: { f: 'x13331', fg: '013331', barre: [1, 5, 1] },
    Asus2: { f: 'x02200', fg: '001200' }, Asus4: { f: 'x02230', fg: '001230' }, Dsus2: { f: 'xx0230', fg: '000130' },
    Dsus4: { f: 'xx0233', fg: '000134' }, Esus4: { f: '022200', fg: '023400' }, Cadd9: { f: 'x32033', fg: '021034' },
    E5: { f: '022xxx', fg: '012000' }, A5: { f: 'x022xx', fg: '001200' }, G5: { f: '355xxx', fg: '134000' }
  };
  // Liste des cordes jouées : [{string, fret, midi}] de la plus grave à la plus aiguë
  function chordNotes(name) {
    const c = CHORDS[name];
    const out = [];
    [...c.f].forEach((ch, i) => { if (ch !== 'x') { const s = 6 - i, fr = +ch; out.push({ string: s, fret: fr, midi: midiOf(s, fr) }); } });
    return out;
  }

  // ======================= SON =======================
  let ctx = null, bus = null;
  function audio() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); newBus(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function newBus() { bus = ctx.createGain(); bus.gain.value = 0.9; bus.connect(ctx.destination); }
  const cache = {};
  function pluckBuffer(m) {
    if (cache[m]) return cache[m];
    const c = audio(), sr = c.sampleRate, freq = 440 * Math.pow(2, (m - 69) / 12);
    const len = Math.floor(sr * 2.6), buf = c.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const N = sr / freq, n = Math.floor(N), frac = N - n;
    const ring = new Float32Array(n + 2);
    for (let i = 0; i < ring.length; i++) ring[i] = Math.random() * 2 - 1;
    // léger filtrage du bruit initial : son plus doux
    for (let k = 0; k < 2; k++) for (let i = 1; i < ring.length; i++) ring[i] = (ring[i] + ring[i - 1]) / 2;
    const decay = 0.996 - Math.min(0.006, freq / 120000);
    let idx = 0;
    for (let i = 0; i < len; i++) {
      const a = ring[idx], b = ring[(idx + 1) % n];
      const v = a * (1 - frac) + b * frac;
      d[i] = v;
      ring[idx] = decay * 0.5 * (a + b);
      idx = (idx + 1) % n;
    }
    // normalisation
    let max = 0; for (let i = 0; i < 2000; i++) max = Math.max(max, Math.abs(d[i]));
    if (max > 0) for (let i = 0; i < len; i++) d[i] /= max * 1.6;
    return (cache[m] = buf);
  }
  const voices = {}; // dernière note jouée sur chaque corde (une corde ne joue qu'une note à la fois)
  function pluck(m, when, opt) {
    opt = opt || {};
    const c = audio(), t = when || c.currentTime;
    const src = c.createBufferSource(), g = c.createGain();
    src.buffer = pluckBuffer(m);
    g.gain.setValueAtTime(opt.vol || 0.8, t);
    if (opt.mute) g.gain.setTargetAtTime(0, t + 0.06, 0.04);
    src.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 2.6);
    if (opt.string) {
      const prev = voices[opt.string];
      if (prev && prev.t < t) { prev.g.gain.cancelScheduledValues(t); prev.g.gain.setTargetAtTime(0, t, 0.015); }
      voices[opt.string] = { g, t };
    }
  }
  function strum(name, when, dir, opt) {
    opt = opt || {};
    const c = audio(), t = when || c.currentTime;
    let notes = chordNotes(name);
    if (dir === 'U') notes = notes.slice().reverse().slice(0, Math.max(3, notes.length - 2));
    const gap = opt.gap || (dir === 'U' ? 0.012 : 0.018);
    notes.forEach((n, i) => pluck(n.midi, t + i * gap, { vol: (dir === 'U' ? 0.45 : 0.6) * (opt.vol || 1), string: n.string, mute: opt.mute }));
  }
  function click(when, accent) {
    const c = audio(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = accent ? 1600 : 1100;
    g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(accent ? 0.35 : 0.2, when + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
    o.connect(g); g.connect(bus); o.start(when); o.stop(when + 0.06);
  }
  // Lecteur partagé : une seule séquence à la fois
  let player = null;
  function stopAll() {
    if (player) { player.timers.forEach(clearTimeout); const p = player; player = null; if (p.onStop) p.onStop(); }
    if (ctx) { bus.disconnect(); newBus(); }
    Object.keys(voices).forEach(k => delete voices[k]);
  }
  // events : [{t (s), fn(time)}] ; visuals : [{t, fn()}]
  function runSequence(build, opt) {
    stopAll();
    const c = audio();
    const me = { timers: [], onStop: opt.onStop };
    player = me;
    function cycle() {
      if (player !== me) return;
      const t0 = c.currentTime + 0.08;
      const seq = build();
      seq.events.forEach(e => e.fn(t0 + e.t));
      seq.visuals.forEach(v => me.timers.push(setTimeout(() => { if (player === me) v.fn(); }, (t0 + v.t - c.currentTime) * 1000)));
      me.timers.push(setTimeout(() => {
        if (player !== me) return;
        if (opt.loop && opt.loop() && (!opt.alive || opt.alive())) { me.timers = []; cycle(); } else stopAll();
      }, (t0 + seq.length - c.currentTime) * 1000));
    }
    cycle();
  }

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- Diagramme d'accord (SVG) ----------
  function chordSVG(name, opt) {
    opt = opt || {};
    const c = CHORDS[name], frets = [...c.f], fingers = [...(c.fg || '000000')];
    const played = frets.filter(x => x !== 'x' && x !== '0').map(Number);
    const maxF = played.length ? Math.max(...played) : 0;
    const base = maxF <= 4 ? 1 : Math.min(...played);
    const X = i => 18 + i * 17, Y = f => 34 + f * 22; // i : 0 = corde 6
    let s = `<svg viewBox="0 0 122 158" class="gt-chord-svg" role="img" aria-label="Accord ${name}">`;
    if (!opt.hideName) s += `<text x="61" y="13" class="gt-cname">${pretty(name)}</text>`;
    // cases
    for (let f = 0; f <= 5; f++) s += `<line x1="${X(0)}" y1="${Y(f)}" x2="${X(5)}" y2="${Y(f)}" stroke="#bfc6d4" stroke-width="${f === 0 && base === 1 ? 4 : 1}"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(5)}" stroke="#bfc6d4" stroke-width="${1 + (5 - i) * 0.18}"/>`;
    if (base > 1) s += `<text x="${X(5) + 6}" y="${Y(0) + 15}" class="gt-basefret">${base}</text>`;
    // barré
    if (c.barre) {
      const [bf, from, to] = c.barre, y = Y(bf - base + 1) - 11;
      s += `<rect x="${X(6 - from) - 7}" y="${y - 7}" width="${X(6 - to) - X(6 - from) + 14}" height="14" rx="7" fill="var(--course)"/>`;
    }
    frets.forEach((ch, i) => {
      if (ch === 'x') s += `<text x="${X(i)}" y="${Y(0) - 6}" class="gt-xo">×</text>`;
      else if (ch === '0') s += `<circle cx="${X(i)}" cy="${Y(0) - 10}" r="4.2" fill="none" stroke="#bfc6d4" stroke-width="1.4"/>`;
      else {
        const f = +ch - base + 1, y = Y(f) - 11, onBarre = c.barre && +ch === c.barre[0] && (6 - i) <= c.barre[1] && (6 - i) >= c.barre[2];
        if (!onBarre) s += `<circle cx="${X(i)}" cy="${y}" r="7" fill="var(--course)"/>`;
        if (fingers[i] !== '0' && (!onBarre || i === 6 - c.barre[1])) s += `<text x="${X(i)}" y="${y + 3.6}" class="gt-finger">${fingers[i]}</text>`;
      }
    });
    return s + '</svg>';
  }
  function createChords(b) {
    const wrap = h(`<div class="gt-block">${b.title ? `<h4>${b.title}</h4>` : ''}
      <div class="gt-chords">${b.chords.map(n => `<button class="gt-chord" data-c="${n}" title="${chordFr(n)}">${chordSVG(n)}<span class="gt-cfr">${chordFr(n)}</span></button>`).join('')}</div>
      <p class="gt-caption">${b.caption || 'Clique sur un accord pour l\'entendre. Les chiffres indiquent les doigts : 1 index, 2 majeur, 3 annulaire, 4 auriculaire. ○ = corde jouée à vide, × = corde à ne pas jouer.'}</p></div>`);
    wrap.querySelectorAll('.gt-chord').forEach(btn => btn.onclick = () => { stopAll(); strum(btn.dataset.c, null, 'D', { gap: 0.035 }); btn.classList.add('on'); setTimeout(() => btn.classList.remove('on'), 400); });
    return wrap;
  }

  // ---------- Manche ----------
  function fretboardSVG(o) {
    const N = o.frets || 12, W = 48 + N * 52, x0 = 40, fw = 52, Y = s => 18 + (s - 1) * 22, H = Y(6) + 26;
    const fx = f => (f === 0 ? 20 : x0 + (f - 0.5) * fw);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="gt-neck-svg" style="min-width:${Math.round(W * 0.85)}px">`;
    s += `<rect x="${x0}" y="${Y(1) - 8}" width="${N * fw}" height="${Y(6) - Y(1) + 16}" fill="#3a2a1c" rx="3"/>`;
    [3, 5, 7, 9, 15, 17, 19, 21].filter(f => f <= N).forEach(f => { s += `<circle cx="${x0 + (f - 0.5) * fw}" cy="${(Y(3) + Y(4)) / 2}" r="5" fill="#cbb48a" opacity=".55"/>`; });
    if (N >= 12) { s += `<circle cx="${x0 + 11.5 * fw}" cy="${(Y(2) + Y(3)) / 2}" r="5" fill="#cbb48a" opacity=".55"/><circle cx="${x0 + 11.5 * fw}" cy="${(Y(4) + Y(5)) / 2}" r="5" fill="#cbb48a" opacity=".55"/>`; }
    for (let f = 0; f <= N; f++) s += `<line x1="${x0 + f * fw}" y1="${Y(1) - 8}" x2="${x0 + f * fw}" y2="${Y(6) + 8}" stroke="${f === 0 ? '#eee' : '#9aa0a8'}" stroke-width="${f === 0 ? 5 : 2}"/>`;
    for (let st = 1; st <= 6; st++) s += `<line x1="${x0 - 4}" y1="${Y(st)}" x2="${x0 + N * fw}" y2="${Y(st)}" stroke="#d9d2c3" stroke-width="${0.8 + (st - 1) * 0.35}"/><text x="6" y="${Y(st) + 4}" class="gt-sname">${noteName(OPEN[6 - st], 'en')}</text>`;
    for (let f = 1; f <= N; f++) if ([3, 5, 7, 9, 12, 15].includes(f)) s += `<text x="${x0 + (f - 0.5) * fw}" y="${H - 3}" class="gt-fnum">${f}</text>`;
    (o.marks || []).forEach(m => {
      const x = fx(m.fret), y = Y(m.string);
      s += `<circle cx="${x}" cy="${y}" r="10" fill="${m.color || 'var(--course)'}" stroke="${m.ring ? '#fff' : 'none'}" stroke-width="2"/>`;
      if (m.label) s += `<text x="${x}" y="${y + 3.5}" class="gt-mlabel">${m.label}</text>`;
    });
    if (o.clickable) for (let st = 1; st <= 6; st++) for (let f = 0; f <= N; f++) s += `<rect class="gt-hit" data-s="${st}" data-f="${f}" x="${f === 0 ? 0 : x0 + (f - 1) * fw}" y="${Y(st) - 11}" width="${f === 0 ? x0 : fw}" height="22" fill="transparent"/>`;
    return s + '</svg>';
  }
  const SCALES = { pentamin: [0, 3, 5, 7, 10], pentamaj: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10], major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function createFretboard(b) {
    const N = b.frets || 12, lang = b.lang || 'fr';
    const marks = [];
    let pcs = null, root = null;
    if (b.scale) { root = PC[b.scale.root]; pcs = SCALES[b.scale.type].map(x => (x + root) % 12); }
    else if (b.notes) pcs = b.notes.map(n => PC[n]);
    else if (b.show === 'naturals') pcs = NATURALS;
    else if (b.show === 'all') pcs = [...Array(12).keys()];
    const from = b.range ? b.range[0] : 0, to = b.range ? b.range[1] : N;
    if (pcs) for (let st = 1; st <= 6; st++) for (let f = from; f <= to; f++) {
      const m = midiOf(st, f), pc = m % 12;
      if (pcs.includes(pc)) marks.push({ string: st, fret: f, label: b.degrees && root !== null ? (pc === root ? 'R' : '') || noteName(m, lang) : noteName(m, lang), color: root !== null && pc === root ? '#e85d75' : null });
    }
    (b.marks || []).forEach(m => marks.push(m));
    const wrap = h(`<div class="gt-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="gt-neck">${fretboardSVG({ frets: N, marks, clickable: true })}</div>
      <div class="gt-neck-info">Clique sur le manche pour entendre une note.</div>
      ${b.scale ? '<div class="gt-actions"><button class="btn small primary" data-a="play">▶ Jouer la gamme</button></div>' : ''}
      ${b.caption ? `<p class="gt-caption">${b.caption}</p>` : ''}</div>`);
    const info = wrap.querySelector('.gt-neck-info');
    wrap.querySelectorAll('.gt-hit').forEach(r => r.addEventListener('click', () => {
      const st = +r.dataset.s, f = +r.dataset.f, m = midiOf(st, f);
      stopAll(); pluck(m, null, { string: st });
      info.innerHTML = `Corde ${st}, ${f === 0 ? 'à vide' : 'case ' + f} : <strong>${fullName(m)}</strong>`;
    }));
    const pb = wrap.querySelector('[data-a="play"]');
    if (pb) pb.onclick = () => {
      const seq = marks.filter(m => m.fret >= from && m.fret <= to).map(m => ({ ...m, midi: midiOf(m.string, m.fret) })).sort((a, c) => a.midi - c.midi || c.string - a.string);
      const uniq = seq.filter((m, i) => i === 0 || m.midi !== seq[i - 1].midi);
      const up = uniq.concat(uniq.slice(0, -1).reverse());
      runSequence(() => ({ events: up.map((m, i) => ({ t: i * 0.28, fn: t => pluck(m.midi, t, { string: m.string }) })), visuals: up.map((m, i) => ({ t: i * 0.28, fn: () => { info.innerHTML = `<strong>${fullName(m.midi)}</strong> — corde ${m.string}, ${m.fret ? 'case ' + m.fret : 'à vide'}`; } })), length: up.length * 0.28 + 0.6 }), {});
    };
    return wrap;
  }

  // ---------- Tablature ----------
  // Jetons séparés par des espaces : « 5.3 » (corde 5, case 3), « 6.0+4.2 » (ensemble), « 3.5h7 » (hammer-on),
  // « 3.7p5 » (pull-off), « 3.5/7 » (glissé), « 2.8b10 » (tiré), « - » (silence) ; « *2 » double la durée.
  function parseTab(str) {
    return str.trim().split(/\s+/).map(tok => {
      let dur = 1; const dm = tok.match(/\*(\d+(?:\.\d+)?)$/); if (dm) { dur = +dm[1]; tok = tok.slice(0, dm.index); }
      if (tok === '-' || tok === '') return { rest: true, dur, notes: [] };
      const notes = tok.split('+').map(p => { const [s, rest] = p.split('.'); const frets = rest.split(/[hpb/\\]/).map(Number); const tech = (rest.match(/[hpb/\\]/g) || []); return { string: +s, text: rest, frets, tech }; });
      return { dur, notes };
    });
  }
  function createTab(b) {
    const cols = parseTab(b.tab);
    const lines = [1, 2, 3, 4, 5, 6];
    const names = ['e', 'B', 'G', 'D', 'A', 'E'];
    const width = c => Math.max(1, ...c.notes.map(n => n.text.length)) + 1 + Math.round((c.dur - 1) * 2);
    let html = '';
    lines.forEach((st, li) => {
      html += `<div class="gt-tabline"><span class="gt-tabname">${names[li]}|</span>`;
      cols.forEach((c, ci) => { const n = c.notes.find(x => x.string === st), w = width(c); const txt = n ? n.text : ''; html += `<span class="gt-col" data-col="${ci}">-${txt}${'-'.repeat(Math.max(0, w - txt.length))}</span>`; });
      html += '<span>|</span></div>';
    });
    const bpm0 = b.bpm || 90;
    const wrap = h(`<div class="gt-block gt-tab">${b.title ? `<h4>${b.title}</h4>` : ''}
      <div class="gt-tabscroll"><div class="gt-tabtext">${html}</div></div>
      <div class="gt-actions"><button class="btn small primary" data-a="play">▶ Écouter</button><button class="btn small" data-a="stop">■ Stop</button>
        <label class="gt-opt">Vitesse <select data-a="speed"><option value="0.5">50 %</option><option value="0.75">75 %</option><option value="1" selected>100 %</option></select></label>
        <label class="gt-opt"><input type="checkbox" data-a="loop"> En boucle</label></div>
      ${b.caption ? `<p class="gt-caption">${b.caption}</p>` : ''}</div>`);
    const speedSel = wrap.querySelector('[data-a="speed"]'), loopBox = wrap.querySelector('[data-a="loop"]');
    const colEls = ci => wrap.querySelectorAll(`.gt-col[data-col="${ci}"]`);
    let lit = -1;
    const light = ci => { if (lit >= 0) colEls(lit).forEach(e => e.classList.remove('now')); lit = ci; if (ci >= 0) { colEls(ci).forEach(e => e.classList.add('now')); const el = colEls(ci)[0]; const sc = wrap.querySelector('.gt-tabscroll'); if (el && (el.offsetLeft < sc.scrollLeft || el.offsetLeft > sc.scrollLeft + sc.clientWidth - 40)) sc.scrollLeft = el.offsetLeft - 40; } };
    wrap.querySelector('[data-a="play"]').onclick = () => {
      runSequence(() => {
        const step = 60 / (bpm0 * +speedSel.value) / 2; // un pas = une croche
        const events = [], visuals = []; let t = 0;
        cols.forEach((c, ci) => {
          const d = c.dur * step;
          visuals.push({ t, fn: () => light(ci) });
          c.notes.forEach(n => {
            const k = n.frets.length;
            n.frets.forEach((f, j) => {
              const tj = t + (j * d) / k, m = midiOf(n.string, f);
              const soft = j > 0 && n.tech[j - 1] !== 'b';
              events.push({ t: tj, fn: tt => pluck(m, tt, { string: n.string, vol: soft ? 0.5 : 0.75 }) });
            });
          });
          t += d;
        });
        visuals.push({ t, fn: () => light(-1) });
        return { events, visuals, length: t };
      }, { loop: () => loopBox.checked, alive: () => document.body.contains(wrap), onStop: () => light(-1) });
    };
    wrap.querySelector('[data-a="stop"]').onclick = stopAll;
    return wrap;
  }

  // ---------- Rythmique (grattage en boucle) ----------
  function createStrum(b) {
    const pattern = (b.pattern || 'D-D-D-D-').split('');
    const prog = b.chords;
    const per = b.beatsPer || pattern.length; // pas par mesure
    const wrap = h(`<div class="gt-block gt-strum">${b.title ? `<h4>${b.title}</h4>` : ''}
      <div class="gt-measures">${prog.map((c, mi) => `<div class="gt-measure" data-m="${mi}"><div class="gt-mchord">${pretty(c)}</div><div class="gt-slots">${pattern.map((p, i) => `<span class="gt-slot ${p === '-' ? 'rest' : ''}" data-i="${i}">${p === 'D' ? '↓' : p === 'U' ? '↑' : p === 'X' ? '✕' : '·'}</span>`).join('')}</div><div class="gt-counts">${pattern.map((p, i) => `<span>${per === 8 ? (i % 2 ? 'et' : i / 2 + 1) : i + 1}</span>`).join('')}</div></div>`).join('')}</div>
      <div class="gt-actions"><button class="btn small primary" data-a="play">▶ Jouer en boucle</button><button class="btn small" data-a="stop">■ Stop</button>
        <label class="gt-opt">Tempo <select data-a="bpm">${[50, 60, 70, 80, 90, 100, 120].map(v => `<option ${v === (b.bpm || 70) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label class="gt-opt"><input type="checkbox" data-a="click" checked> Métronome</label></div>
      ${b.showChords !== false ? `<div class="gt-mini-chords">${[...new Set(prog)].map(c => `<div class="gt-mini">${chordSVG(c)}</div>`).join('')}</div>` : ''}
      <p class="gt-caption">${b.caption || '↓ = coup vers le bas (vers le sol), ↑ = coup vers le haut, · = la main continue son mouvement sans toucher les cordes.'}</p></div>`);
    const bpmSel = wrap.querySelector('[data-a="bpm"]'), clickBox = wrap.querySelector('[data-a="click"]');
    let litEl = null;
    const light = (mi, i) => { if (litEl) litEl.forEach(e => e.classList.remove('now')); if (mi < 0) { litEl = null; return; } const m = wrap.querySelector(`.gt-measure[data-m="${mi}"]`); litEl = [m, m.querySelector(`.gt-slot[data-i="${i}"]`)]; litEl.forEach(e => e.classList.add('now')); };
    wrap.querySelector('[data-a="play"]').onclick = () => {
      runSequence(() => {
        const beat = 60 / +bpmSel.value, step = per === 8 ? beat / 2 : beat;
        const events = [], visuals = []; let t = 0;
        prog.forEach((c, mi) => pattern.forEach((p, i) => {
          if (clickBox.checked && (per !== 8 || i % 2 === 0)) { const acc = i === 0; events.push({ t, fn: tt => click(tt, acc) }); }
          if (p === 'D' || p === 'U') events.push({ t, fn: tt => strum(c, tt, p) });
          if (p === 'X') events.push({ t, fn: tt => strum(c, tt, 'D', { mute: true, vol: 0.8 }) });
          const tt0 = t; visuals.push({ t: tt0, fn: () => light(mi, i) });
          t += step;
        }));
        return { events, visuals, length: t };
      }, { loop: () => true, alive: () => document.body.contains(wrap), onStop: () => light(-1) });
    };
    wrap.querySelector('[data-a="stop"]').onclick = stopAll;
    return wrap;
  }

  // ---------- Accordeur ----------
  function autoCorrelate(buf, sr) {
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.01) return -1;
    let r1 = 0, r2 = buf.length - 1;
    const th = 0.2;
    for (let i = 0; i < buf.length / 2; i++) if (Math.abs(buf[i]) < th) { r1 = i; break; }
    for (let i = 1; i < buf.length / 2; i++) if (Math.abs(buf[buf.length - i]) < th) { r2 = buf.length - i; break; }
    const x = buf.slice(r1, r2), n = x.length, c = new Float32Array(n);
    const maxLag = Math.min(n, Math.ceil(sr / 60)); // rien sous 60 Hz
    for (let lag = 0; lag < maxLag; lag++) { let s = 0; for (let j = 0; j < n - lag; j++) s += x[j] * x[j + lag]; c[lag] = s; }
    let d = 0;
    while (d < maxLag - 1 && c[d] > c[d + 1]) d++;
    let mv = -1, mp = -1;
    for (let i = d; i < maxLag; i++) if (c[i] > mv) { mv = c[i]; mp = i; }
    if (mp <= 0) return -1;
    let T0 = mp;
    const x1 = c[mp - 1], x2 = c[mp], x3 = c[mp + 1] || 0, a = (x1 + x3 - 2 * x2) / 2, bb = (x3 - x1) / 2;
    if (a) T0 = T0 - bb / (2 * a);
    return sr / T0;
  }
  function createTuner(b) {
    const wrap = h(`<div class="gt-block gt-tuner">
      <h4>${b.title || '🎚️ Accordeur'}</h4>
      <div class="gt-refs">${[6, 5, 4, 3, 2, 1].map(s => `<button class="btn small" data-s="${s}"><strong>${s}</strong> ${noteName(OPEN[6 - s])}<small>${noteName(OPEN[6 - s], 'en')}${Math.floor(OPEN[6 - s] / 12) - 1}</small></button>`).join('')}</div>
      <p class="gt-caption">Notes de référence : clique sur une corde pour entendre la note à obtenir.</p>
      <div class="gt-mic">
        <button class="btn primary" data-a="mic">🎤 Accorder avec le micro</button>
        <div class="gt-meter" hidden>
          <div class="gt-note">–</div>
          <div class="gt-scale"><span class="gt-needle"></span><i class="l">♭ trop grave</i><i class="m">juste</i><i class="r">trop aigu ♯</i></div>
          <div class="gt-detail">Joue une corde à vide…</div>
          <button class="btn small" data-a="stopmic">Arrêter le micro</button>
        </div>
      </div>
      <p class="gt-caption">Le micro reste sur ton appareil : le son n'est envoyé nulle part. Ton navigateur te demandera l'autorisation.</p></div>`);
    wrap.querySelectorAll('[data-s]').forEach(btn => btn.onclick = () => { stopAll(); const s = +btn.dataset.s; pluck(OPEN[6 - s], null, { string: s }); });
    let stream = null, raf = null, an = null, buf = null, hist = [];
    const meter = wrap.querySelector('.gt-meter'), noteEl = wrap.querySelector('.gt-note'), needle = wrap.querySelector('.gt-needle'), detail = wrap.querySelector('.gt-detail');
    function stopMic() {
      if (raf) clearInterval(raf); raf = null;
      if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
      meter.hidden = true; wrap.querySelector('[data-a="mic"]').hidden = false;
    }
    function loop() {
      if (!document.body.contains(wrap)) return stopMic();
      an.getFloatTimeDomainData(buf);
      const f = autoCorrelate(buf, ctx.sampleRate);
      if (f < 60 || f > 1400) { if (hist.length) hist.shift(); if (!hist.length) detail.textContent = 'Joue une corde à vide…'; return; }
      hist.push(f); if (hist.length > 5) hist.shift();
      const fs = hist.slice().sort((a, c) => a - c)[Math.floor(hist.length / 2)];
      // corde la plus proche (ou note la plus proche si on n'est près d'aucune corde)
      const m = 69 + 12 * Math.log2(fs / 440);
      let best = OPEN.reduce((a, o) => (Math.abs(o - m) < Math.abs(a - m) ? o : a), OPEN[0]);
      if (Math.abs(best - m) > 2.5) best = Math.round(m);
      const cents = Math.round((m - best) * 100);
      const ok = Math.abs(cents) <= 5;
      const sIdx = OPEN.indexOf(best);
      noteEl.textContent = noteName(best) + ' (' + noteName(best, 'en') + ')';
      noteEl.classList.toggle('ok', ok);
      needle.style.left = (50 + Math.max(-50, Math.min(50, cents))) + '%';
      needle.classList.toggle('ok', ok);
      detail.innerHTML = `${sIdx >= 0 ? `Corde ${6 - sIdx} · ` : ''}${fs.toFixed(1)} Hz · ${cents > 0 ? '+' : ''}${cents} centièmes ${ok ? '✅ Juste !' : cents < 0 ? '→ tends la corde (resserre)' : '→ détends la corde'}`;
    }
    wrap.querySelector('[data-a="mic"]').onclick = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { detail.textContent = 'Le micro n\'est pas disponible ici (il faut une page en https).'; meter.hidden = false; return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      } catch (e) {
        meter.hidden = false; detail.textContent = 'Accès au micro refusé. Tu peux l\'autoriser dans les réglages du navigateur, ou utiliser les notes de référence.';
        return;
      }
      const c = audio();
      const src = c.createMediaStreamSource(stream);
      an = c.createAnalyser(); an.fftSize = 4096; buf = new Float32Array(an.fftSize);
      src.connect(an);
      meter.hidden = false; wrap.querySelector('[data-a="mic"]').hidden = true; hist = [];
      raf = setInterval(loop, 90);
    };
    wrap.querySelector('[data-a="stopmic"]').onclick = stopMic;
    return wrap;
  }

  // ======================= EXERCICES =======================
  function drillShell(b, title, onDone) {
    const total = b.count || 10;
    const wrap = h(`<div class="gt-block drill"><div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="gt-caption">${b.prompt}</p>` : ''}<div class="drill-stage"></div><div class="drill-answers"></div><div class="board-status info drill-status"></div></div>`);
    const st = { n: 0, ok: 0, answered: false };
    const score = wrap.querySelector('.drill-score'), status = wrap.querySelector('.drill-status');
    const upd = () => { score.textContent = `Question ${Math.min(st.n + 1, total)}/${total} · ✅ ${st.ok}`; };
    const api = {
      wrap, st, stage: wrap.querySelector('.drill-stage'), answers: wrap.querySelector('.drill-answers'),
      setStatus(t, c) { status.innerHTML = t; status.className = 'board-status drill-status ' + (c || 'info'); },
      result(good, text) {
        if (st.answered) return;
        st.answered = true; if (good) st.ok++;
        api.setStatus((good ? '✅ ' : '❌ ') + text, good ? 'ok' : 'ko');
        const next = h(`<button class="btn small primary next-btn">${st.n + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}</button>`);
        next.onclick = () => { st.n++; api.next(); };
        api.answers.appendChild(next); next.focus({ preventScroll: true }); upd();
      },
      options(list, good, explain) {
        list.forEach(o => {
          const btn = h('<button class="btn opt-btn"></button>'); btn.textContent = o;
          btn.onclick = () => { if (st.answered) return; const ok = o === good; btn.classList.add(ok ? 'good' : 'bad'); if (!ok) [...api.answers.querySelectorAll('.opt-btn')].find(x => x.textContent === good).classList.add('good'); api.result(ok, explain); };
          api.answers.appendChild(btn);
        });
      },
      next() {
        if (st.n >= total) {
          const p = Math.round(st.ok / total * 100);
          api.stage.innerHTML = ''; api.answers.innerHTML = ''; score.textContent = '';
          api.setStatus(`${p >= 80 ? '🎉' : '💪'} Score : ${st.ok}/${total} (${p} %)${p >= 80 ? ' — exercice réussi !' : ' — vise 80 % pour valider.'}`, p >= 80 ? 'ok' : 'ko');
          if (p >= 80 && onDone) onDone();
          const again = h('<button class="btn small primary">↺ Nouvelle série</button>'); again.onclick = () => { st.n = 0; st.ok = 0; api.next(); }; api.answers.appendChild(again);
          return;
        }
        st.answered = false; api.answers.innerHTML = ''; api.setStatus(b.wait || 'Choisis ta réponse.'); upd(); api.ask();
      },
      start(sound) {
        if (!sound) return api.next();
        const go = h('<button class="btn primary">▶ Commencer (avec le son)</button>');
        api.answers.appendChild(go); api.setStatus('Monte le son, puis clique sur « Commencer ».');
        go.onclick = () => { audio(); api.next(); };
      }
    };
    return api;
  }
  const noRepeat = () => { let last = null; return list => { let x; do { x = pick(list); } while (x === last && list.length > 1); last = x; return x; }; };

  // Reconnaître un accord sur son diagramme, ou majeur / mineur à l'oreille
  function createChordDrill(b, onDone) {
    const ear = b.mode === 'ear';
    const d = drillShell(b, b.title || (ear ? 'Majeur ou mineur ?' : 'Quel est cet accord ?'), onDone);
    const list = b.chords, next = noRepeat();
    d.ask = () => {
      const c = next(list);
      if (ear) {
        const minor = /m(?!aj)/.test(c);
        d.stage.innerHTML = `<div class="gt-big">🎧</div><div class="gt-actions"><button class="btn small" data-a="again">🔊 Réécouter</button></div>`;
        const play = () => { stopAll(); strum(c, null, 'D', { gap: 0.04 }); };
        d.stage.querySelector('[data-a="again"]').onclick = play;
        d.options(['Majeur 😊', 'Mineur 😢'], minor ? 'Mineur 😢' : 'Majeur 😊', `C'était <strong>${pretty(c)}</strong> (${chordFr(c)})`);
        setTimeout(play, 250);
      } else {
        d.stage.innerHTML = `<div class="gt-drill-chord">${chordSVG(c, { hideName: true })}</div>`;
        const opts = shuffle([c].concat(shuffle(list.filter(x => x !== c)).slice(0, 3))).map(pretty);
        d.options(opts, pretty(c), `C'est <strong>${pretty(c)}</strong> (${chordFr(c)})`);
        d.answers.querySelectorAll('.opt-btn').forEach(btn => btn.addEventListener('click', () => { stopAll(); strum(c, null, 'D', { gap: 0.03 }); }));
      }
    };
    d.start(ear);
    return d.wrap;
  }
  // Notes du manche : nommer une note marquée, ou la trouver
  function createFretDrill(b, onDone) {
    const find = b.mode === 'find', strings = b.strings || [6, 5], maxF = b.maxFret || 12, naturalsOnly = b.naturals !== false;
    const d = drillShell(b, b.title || (find ? 'Trouve la note sur le manche' : 'Quelle est cette note ?'), onDone);
    const next = noRepeat();
    const cands = [];
    strings.forEach(s => { for (let f = 0; f <= maxF; f++) { const m = midiOf(s, f); if (!naturalsOnly || NATURALS.includes(m % 12)) cands.push({ s, f, m }); } });
    d.ask = () => {
      const p = next(cands);
      if (find) {
        d.stage.innerHTML = `<p class="gt-center">Clique sur un <strong>${fullName(p.m)}</strong> sur la <strong>corde ${p.s}</strong>.</p><div class="gt-neck">${fretboardSVG({ frets: maxF, clickable: true })}</div>`;
        d.stage.querySelectorAll('.gt-hit').forEach(r => r.addEventListener('click', () => {
          if (d.st.answered) return;
          const s = +r.dataset.s, f = +r.dataset.f, m = midiOf(s, f), ok = s === p.s && m % 12 === p.m % 12;
          pluck(m, null, { string: s });
          const sols = []; for (let ff = 0; ff <= maxF; ff++) if (midiOf(p.s, ff) % 12 === p.m % 12) sols.push(ff);
          d.stage.querySelector('.gt-neck').innerHTML = fretboardSVG({ frets: maxF, marks: sols.map(ff => ({ string: p.s, fret: ff, label: noteName(p.m), color: '#2bb673' })).concat(ok ? [] : [{ string: s, fret: f, label: noteName(m), color: '#e5484d' }]) });
          d.result(ok, `${noteName(p.m)} sur la corde ${p.s} : case${sols.length > 1 ? 's' : ''} ${sols.join(' et ')}`);
        }));
      } else {
        d.stage.innerHTML = `<div class="gt-neck">${fretboardSVG({ frets: maxF, marks: [{ string: p.s, fret: p.f, label: '?', ring: true }] })}</div>`;
        const opts = naturalsOnly ? NATURALS.map(pc => FR[pc]) : FR.slice();
        d.options(opts, FR[p.m % 12], `Corde ${p.s}, ${p.f ? 'case ' + p.f : 'à vide'} : <strong>${fullName(p.m)}</strong>`);
        d.answers.querySelectorAll('.opt-btn').forEach(btn => btn.addEventListener('click', () => pluck(p.m, null, { string: p.s })));
      }
    };
    d.start(false);
    return d.wrap;
  }

  // on coupe le son quand on change de page
  window.addEventListener('hashchange', () => { if (player) stopAll(); });

  window.Guitar = {
    OPEN, CHORDS, SCALES, midiOf, chordNotes, chordFr, chordSVG, pretty, noteName, parseTab, autoCorrelate,
    createChords, createFretboard, createTab, createStrum, createTuner, createChordDrill, createFretDrill, stopAll
  };
})();

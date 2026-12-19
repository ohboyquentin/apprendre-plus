/*
 * Code Morse et alphabet radio : codes, son (Web Audio), rythme PARIS / Farnsworth,
 * voix (synthèse vocale), traducteur, manipulateur et exercices.
 */
(function () {
  // ======================= DONNÉES =======================
  const LETTERS = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--',
    N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..'
  };
  const DIGITS = { 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
  const PUNCT = {
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...',
    ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.'
  };
  const ACCENTS = { 'É': '..-..', 'È': '.-..-', 'À': '.--.-', 'Ç': '-.-..' };
  const CODE = Object.assign({}, LETTERS, DIGITS, PUNCT, ACCENTS);
  const DECODE = {};
  Object.keys(CODE).forEach(k => { if (!DECODE[CODE[k]]) DECODE[CODE[k]] = k; });
  // Ordre d'apprentissage de la méthode Koch (variante courante)
  const KOCH = 'KMURESNAPTLWI.JZ=FOY,VG5/Q92H38B?47C1D60X'.split('');

  const NATO = {
    A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike',
    N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zulu',
    0: 'Zero', 1: 'One', 2: 'Two', 3: 'Tree', 4: 'Four', 5: 'Fife', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Niner'
  };
  const NATO_SAY = { // prononciation recommandée (syllabe accentuée en majuscules)
    A: 'AL-fah', B: 'BRAH-voh', C: 'CHAR-lee', D: 'DELL-tah', E: 'ECK-oh', F: 'FOKS-trot', G: 'golf', H: 'hoh-TELL', I: 'IN-dee-ah', J: 'JEW-lee-ett', K: 'KEY-loh', L: 'LEE-mah', M: 'mike',
    N: 'no-VEM-ber', O: 'OSS-cah', P: 'pah-PAH', Q: 'keh-BECK', R: 'ROW-me-oh', S: 'see-AIR-rah', T: 'TANG-go', U: 'YOU-nee-form', V: 'VIK-tah', W: 'WISS-key', X: 'ECKS-ray', Y: 'YANG-key', Z: 'ZOO-loo'
  };
  const FRENCH_OLD = {
    A: 'Anatole', B: 'Berthe', C: 'Célestin', D: 'Désiré', E: 'Eugène', F: 'François', G: 'Gaston', H: 'Henri', I: 'Irma', J: 'Joseph', K: 'Kléber', L: 'Louis', M: 'Marcel',
    N: 'Nicolas', O: 'Oscar', P: 'Pierre', Q: 'Quintal', R: 'Raoul', S: 'Suzanne', T: 'Thérèse', U: 'Ursule', V: 'Victor', W: 'William', X: 'Xavier', Y: 'Yvonne', Z: 'Zoé'
  };
  const norm = s => s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const natoOk = (letter, answer) => {
    const a = norm(answer).replace(/[^A-Z]/g, ''), w = norm(NATO[letter]).replace(/[^A-Z]/g, '');
    const alt = { ALFA: ['ALPHA'], JULIETT: ['JULIET'], WHISKEY: ['WHISKY'], XRAY: ['XRAY'] };
    return a === w || (alt[w] || []).includes(a);
  };

  // ======================= RÉGLAGES =======================
  const KEY = 'apprendre-plus-morse';
  const settings = Object.assign({ wpm: 18, eff: 10, freq: 600 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* rien */ } };
  // Durées (secondes). Méthode Farnsworth : caractères rapides, espaces allongés pour une vitesse effective plus lente.
  function timing(wpm, eff) {
    wpm = wpm || settings.wpm; eff = Math.min(eff || settings.eff, wpm);
    const u = 1.2 / wpm;
    // formule ARRL : temps total des espaces d'un mot « PARIS » (19 unités), réparti 3/19 et 7/19
    const ta = (60 * wpm - 37.2 * eff) / (wpm * eff);
    return { u, charGap: 3 * ta / 19, wordGap: 7 * ta / 19 };
  }

  // ======================= SON =======================
  let ctx = null, master = null;
  function audio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function beep(t, dur, freq) {
    const c = audio(), o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = freq || settings.freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.005);
    g.gain.setValueAtTime(1, t + dur - 0.005); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.01);
  }
  // Construit la liste des éléments [{on: bool, d: durée, ch: index du caractère}] d'un texte
  function schedule(text, opt) {
    opt = opt || {};
    const T = timing(opt.wpm, opt.eff), out = [];
    const chars = [...text.toUpperCase()];
    chars.forEach((ch, ci) => {
      if (ch === ' ') { if (out.length) out[out.length - 1].d = T.wordGap; return; }
      const code = opt.raw ? ch : CODE[ch];
      if (!code) return;
      [...code].forEach((s, k) => {
        out.push({ on: true, d: s === '.' ? T.u : 3 * T.u, ch: ci, sym: s });
        out.push({ on: false, d: k === code.length - 1 ? T.charGap : T.u, ch: ci });
      });
    });
    return out;
  }
  // Joue un texte ; onEvent(el) est appelé au début de chaque élément (pour la lampe). Renvoie {stop, duration}
  let current = null;
  function play(text, opt) {
    opt = opt || {};
    stop();
    const c = audio(), els = schedule(text, opt);
    let t = c.currentTime + 0.08;
    const timers = [], t0 = t;
    const oscs = [];
    els.forEach(el => {
      if (el.on) beep(t, el.d, opt.freq);
      if (opt.onEvent) timers.push(setTimeout(() => opt.onEvent(el), (t - c.currentTime) * 1000));
      t += el.d;
    });
    const duration = t - t0;
    if (opt.onEnd) timers.push(setTimeout(opt.onEnd, (t - c.currentTime) * 1000 + 50));
    current = { timers, oscs, endAt: t };
    return { duration };
  }
  function stop() {
    if (!current) return;
    current.timers.forEach(clearTimeout);
    if (ctx) { master.disconnect(); master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination); }
    current = null;
  }
  // Voix (alphabet radio)
  function speak(text, lang) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-US'; u.rate = 0.9;
    window.speechSynthesis.speak(u);
    return true;
  }

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const symHTML = code => `<span class="mc-code">${[...code].map(s => `<i class="${s === '.' ? 'dit' : 'dah'}"></i>`).join('')}</span>`;
  const codeText = code => [...code].map(s => (s === '.' ? '•' : '–')).join(' ');
  const textToCode = text => text.toUpperCase().split(/\s+/).filter(Boolean).map(w => [...w].map(ch => CODE[ch] || '?').join(' ')).join(' / ');
  function codeToText(code) {
    return code.trim().replace(/[•·]/g, '.').replace(/[–—_]/g, '-').split(/\s*[/|]\s*|\s{3,}/).map(w => w.trim().split(/\s+/).filter(Boolean).map(c => DECODE[c] || '?').join('')).join(' ');
  }

  // Petit sélecteur de vitesse partagé
  function speedSelect() {
    const el = h(`<label class="mc-speed">⚙️ <select>
      ${[[5, 5], [10, 5], [15, 8], [18, 10], [20, 15], [25, 20], [30, 30]].map(([w, e]) => `<option value="${w}-${e}" ${settings.wpm === w && settings.eff === e ? 'selected' : ''}>${w} mots/min${e < w ? ' (espacé à ' + e + ')' : ''}</option>`).join('')}
    </select></label>`);
    const sel = el.querySelector('select');
    if (!sel.value) sel.selectedIndex = 3;
    sel.onchange = () => { const [w, e] = sel.value.split('-').map(Number); settings.wpm = w; settings.eff = e; save(); };
    return el;
  }

  // ---------- Tableau des codes ----------
  function createTable(b) {
    const set = b.set || 'letters';
    const src = set === 'digits' ? DIGITS : set === 'punct' ? PUNCT : set === 'accents' ? ACCENTS : set === 'all' ? CODE : LETTERS;
    let keys = b.keys ? b.keys.split('') : Object.keys(src);
    if (b.sortBy === 'length') keys = keys.slice().sort((a, c) => src[a].length - src[c].length || src[a].localeCompare(src[c]));
    const wrap = h(`<div class="mc-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="mc-grid"></div><p class="mc-caption">${b.caption || 'Clique sur un caractère pour l\'entendre.'}</p></div>`);
    const grid = wrap.querySelector('.mc-grid');
    keys.forEach(k => {
      const code = src[k] || CODE[k];
      const cell = h(`<button class="mc-cell"><span class="mc-ch">${k}</span>${symHTML(code)}${b.nato && NATO[k] ? `<span class="mc-nato">${NATO[k]}</span>` : ''}</button>`);
      cell.onclick = () => { cell.classList.add('on'); play(k, { onEnd: () => cell.classList.remove('on') }); };
      grid.appendChild(cell);
    });
    return wrap;
  }

  // ---------- Tableau de l'alphabet radio ----------
  function createNatoTable(b) {
    const keys = b.digits ? '0123456789'.split('') : Object.keys(LETTERS);
    const wrap = h(`<div class="mc-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="nato-grid"></div><p class="mc-caption">${b.caption || 'Clique sur un mot pour l\'entendre prononcé (voix de ton appareil, en anglais).'}</p></div>`);
    const grid = wrap.querySelector('.nato-grid');
    keys.forEach(k => {
      const cell = h(`<button class="nato-cell"><span class="nl">${k}</span><span class="nw">${NATO[k]}</span>${b.say && NATO_SAY[k] ? `<span class="ns">${NATO_SAY[k]}</span>` : ''}${b.french ? `<span class="ns">${FRENCH_OLD[k]}</span>` : ''}</button>`);
      cell.onclick = () => speak(b.french ? FRENCH_OLD[k] : NATO[k], b.french ? 'fr-FR' : 'en-US');
      grid.appendChild(cell);
    });
    return wrap;
  }

  // ---------- Traducteur + lampe ----------
  function createTranslator(b) {
    const wrap = h(`<div class="mc-block mc-trans">
      <h4>${b.title || '🔦 Traducteur Morse'}</h4>
      <div class="mc-trans-row">
        <div class="mc-lamp"><span></span></div>
        <div class="mc-trans-io">
          <label>Texte <input data-f="txt" value="${b.text || 'SOS'}" maxlength="60" autocomplete="off"></label>
          <label>Morse <input data-f="code" placeholder=". - / pour séparer les mots" autocomplete="off"></label>
        </div>
      </div>
      <div class="mc-playing"></div>
      <div class="mc-actions"><button class="btn small primary" data-a="play">▶ Écouter</button><button class="btn small" data-a="stop">■ Stop</button></div>
      <div class="mc-actions mc-settings"></div>
      <p class="mc-caption">Écris du texte pour obtenir le Morse, ou du Morse (points et tirets, espaces entre les lettres, « / » entre les mots) pour le traduire en texte.</p></div>`);
    wrap.querySelector('.mc-settings').appendChild(speedSelect());
    const txt = wrap.querySelector('[data-f="txt"]'), code = wrap.querySelector('[data-f="code"]');
    const lamp = wrap.querySelector('.mc-lamp'), playing = wrap.querySelector('.mc-playing');
    const fromText = () => { code.value = textToCode(txt.value); };
    txt.addEventListener('input', fromText);
    code.addEventListener('input', () => { txt.value = codeToText(code.value); });
    fromText();
    const show = (text, i) => { playing.innerHTML = [...text].map((c, k) => `<span class="${k === i ? 'now' : ''}">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); };
    wrap.querySelector('[data-a="play"]').onclick = () => {
      const text = txt.value.toUpperCase();
      show(text, -1);
      play(text, {
        onEvent: el => { lamp.classList.toggle('on', el.on); if (el.on) show(text, el.ch); },
        onEnd: () => { lamp.classList.remove('on'); show(text, -1); }
      });
    };
    wrap.querySelector('[data-a="stop"]').onclick = () => { stop(); lamp.classList.remove('on'); };
    return wrap;
  }

  // ---------- Rythme : visualisation des unités ----------
  function createTimingBar(b) {
    const text = (b.text || 'PARIS').toUpperCase();
    const els = schedule(text + ' ', { wpm: 1.2, eff: 1.2 }); // 1 unité = 1 seconde, pour lire les longueurs
    const total = els.reduce((a, e) => a + e.d, 0);
    const wrap = h(`<div class="mc-block"><h4>${b.title || 'Le rythme de « ' + text + ' »'}</h4>
      <div class="mc-bar">${els.map(e => `<span class="${e.on ? 'on' : 'off'}${!e.on && e.d >= 3 ? ' gap' : ''}" style="flex:${e.d}" title="${Math.round(e.d)} unité(s)"></span>`).join('')}</div>
      <div class="mc-bar-legend"><span><i class="on"></i> son</span><span><i class="off"></i> silence</span><span><i class="gap"></i> espace entre lettres ou mots</span><strong>${Math.round(total)} unités</strong></div>
      <div class="mc-actions"><button class="btn small primary">▶ Écouter</button></div>
      ${b.caption ? `<p class="mc-caption">${b.caption}</p>` : ''}</div>`);
    wrap.querySelector('button').onclick = () => play(text);
    return wrap;
  }

  // ---------- Manipulateur ----------
  function createKey(b) {
    const targets = b.targets || null;
    const wrap = h(`<div class="mc-block mc-keyer">
      <h4>${b.title || '📡 Manipulateur : émets du Morse'}</h4>
      ${targets ? '<div class="mc-target"></div>' : ''}
      <button class="mc-key" aria-label="Manipulateur">Appuie ici<br><small>(ou maintiens la barre Espace)</small></button>
      <div class="mc-out"><div class="mc-out-code"></div><div class="mc-out-text"></div></div>
      <div class="mc-actions"><button class="btn small" data-a="clear">Effacer</button></div>
      <div class="mc-actions mc-settings"></div>
      <p class="mc-caption">Appui court = point, appui long = trait. Fais une pause pour finir une lettre, une pause plus longue pour finir un mot. La vitesse choisie sert de référence pour reconnaître tes points et tes traits.</p></div>`);
    wrap.querySelector('.mc-settings').appendChild(speedSelect());
    const key = wrap.querySelector('.mc-key'), outCode = wrap.querySelector('.mc-out-code'), outText = wrap.querySelector('.mc-out-text');
    let down = 0, osc = null, gain = null, letter = '', codeStr = '', text = '', lastUp = 0, timer = null, target = '', done = false;
    const unit = () => 1.2 / Math.min(settings.wpm, 12) * 1000; // tolérant : au moins 100 ms par point
    function newTarget() {
      if (!targets) return;
      target = pick(targets); text = ''; codeStr = ''; letter = ''; done = false; render();
      wrap.querySelector('.mc-target').innerHTML = `Émets : <strong>${target}</strong> <button class="btn small" data-a="hear">🔊</button>`;
      wrap.querySelector('[data-a="hear"]').onclick = () => play(target);
    }
    function render() {
      outCode.textContent = (codeStr + (letter ? (codeStr ? ' ' : '') + letter : '')).replace(/\./g, '•').replace(/-/g, '–') || ' ';
      outText.textContent = text || ' ';
    }
    function endLetter() {
      if (!letter) return;
      text += DECODE[letter] || '?';
      codeStr += (codeStr ? ' ' : '') + letter;
      letter = '';
      render();
      if (target && text.replace(/ /g, '') === target.replace(/ /g, '')) {
        done = true;
        wrap.querySelector('.mc-target').innerHTML = `✅ Bravo, tu as émis <strong>${target}</strong> ! <button class="btn small primary" data-a="again">Suivant →</button>`;
        wrap.querySelector('[data-a="again"]').onclick = newTarget;
      }
    }
    function press(e) {
      if (e) e.preventDefault();
      if (down || done) return;
      const c = audio();
      clearTimeout(timer);
      down = performance.now();
      osc = c.createOscillator(); gain = c.createGain();
      osc.frequency.value = settings.freq; gain.gain.setValueAtTime(0, c.currentTime); gain.gain.linearRampToValueAtTime(0.35, c.currentTime + 0.005);
      osc.connect(gain); gain.connect(c.destination); osc.start();
      key.classList.add('down');
    }
    function release(e) {
      if (e) e.preventDefault();
      if (!down) return;
      const d = (performance.now() - down) / unit();
      down = 0;
      const c = audio();
      gain.gain.setValueAtTime(gain.gain.value, c.currentTime); gain.gain.linearRampToValueAtTime(0, c.currentTime + 0.01); osc.stop(c.currentTime + 0.02);
      key.classList.remove('down');
      letter += d < 2 ? '.' : '-';
      lastUp = performance.now();
      render();
      timer = setTimeout(() => {
        endLetter();
        timer = setTimeout(() => { if (text && !text.endsWith(' ') && !targets) { text += ' '; codeStr += ' /'; render(); } }, unit() * 5);
      }, unit() * 3);
    }
    key.addEventListener('pointerdown', press);
    key.addEventListener('pointerup', release);
    key.addEventListener('pointerleave', release);
    key.addEventListener('contextmenu', e => e.preventDefault());
    const kd = e => { if (e.code === 'Space' && !e.repeat && document.body.contains(wrap) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) press(e); };
    const ku = e => { if (e.code === 'Space' && document.body.contains(wrap)) release(e); };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    const cleanup = setInterval(() => { if (!document.body.contains(wrap)) { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); clearInterval(cleanup); } }, 2000);
    wrap.querySelector('[data-a="clear"]').onclick = () => { text = ''; codeStr = ''; letter = ''; done = false; render(); if (targets) newTarget(); };
    if (targets) newTarget(); else render();
    return wrap;
  }

  // ======================= EXERCICES =======================
  function drillShell(b, title, onDone, opts) {
    const total = b.count || 10;
    const wrap = h(`<div class="mc-block drill">
      <div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="mc-caption">${b.prompt}</p>` : ''}
      <div class="drill-stage"></div><div class="drill-answers"></div>
      <div class="board-status info drill-status"></div>
      <div class="mc-actions drill-tools"></div></div>`);
    if (opts && opts.speed) wrap.querySelector('.drill-tools').appendChild(speedSelect());
    const st = { n: 0, ok: 0, answered: false, started: false };
    const score = wrap.querySelector('.drill-score'), status = wrap.querySelector('.drill-status');
    const upd = () => { score.textContent = `Question ${Math.min(st.n + 1, total)}/${total} · ✅ ${st.ok}`; };
    const api = {
      wrap, st,
      stage: wrap.querySelector('.drill-stage'), answers: wrap.querySelector('.drill-answers'),
      setStatus(t, c) { status.innerHTML = t; status.className = 'board-status drill-status ' + (c || 'info'); },
      result(good, text) {
        if (st.answered) return;
        st.answered = true; if (good) st.ok++;
        api.setStatus((good ? '✅ ' : '❌ ') + text, good ? 'ok' : 'ko');
        const next = h(`<button class="btn small primary next-btn">${st.n + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}</button>`);
        next.onclick = () => { st.n++; api.next(); };
        api.answers.appendChild(next); next.focus();
        upd();
      },
      options(opts2, good, explain) {
        opts2.forEach(o => {
          const btn = h(`<button class="btn opt-btn">${o}</button>`);
          btn.onclick = () => {
            if (st.answered) return;
            const ok = o === good;
            btn.classList.add(ok ? 'good' : 'bad');
            if (!ok) [...api.answers.querySelectorAll('.opt-btn')].find(x => x.textContent === good).classList.add('good');
            api.result(ok, explain);
          };
          api.answers.appendChild(btn);
        });
      },
      input(placeholder, check) {
        const f = h(`<form class="mc-answer"><input autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${placeholder}"><button class="btn small primary">Valider</button></form>`);
        const inp = f.querySelector('input');
        f.onsubmit = e => { e.preventDefault(); if (st.answered || !inp.value.trim()) return; inp.disabled = true; check(inp.value); };
        api.answers.appendChild(f);
        setTimeout(() => inp.focus({ preventScroll: true }), 50);
        return inp;
      },
      next() {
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
        api.setStatus(b.waitText || 'Réponds ci-dessus.');
        upd(); api.ask();
      },
      start(needSound) {
        if (!needSound) { api.next(); return; }
        const go = h('<button class="btn primary">▶ Commencer (avec le son)</button>');
        api.answers.appendChild(go);
        api.setStatus('Monte le son, puis clique sur « Commencer ».');
        go.onclick = () => { audio(); api.next(); };
      }
    };
    return api;
  }
  const poolOf = b => (b.chars || 'ETIANMSOH').split('');

  // Lire : on voit le code, on trouve le caractère
  function createReadDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Lis le code', onDone);
    const pool = poolOf(b); let last = null;
    d.ask = () => {
      let ch; do { ch = pick(pool); } while (ch === last && pool.length > 1); last = ch;
      d.stage.innerHTML = `<div class="mc-big">${symHTML(CODE[ch])}</div>`;
      const opts = shuffle([ch].concat(shuffle(pool.filter(x => x !== ch)).slice(0, Math.min(5, pool.length - 1))));
      d.options(opts, ch, `${codeText(CODE[ch])} = <strong>${ch}</strong>`);
    };
    d.start(false);
    return d.wrap;
  }
  // Écrire : on voit le caractère, on tape le code
  function createWriteDrill(b, onDone) {
    const d = drillShell(b, b.title || 'Écris le code', onDone);
    const pool = poolOf(b); let last = null;
    d.ask = () => {
      let ch; do { ch = pick(pool); } while (ch === last && pool.length > 1); last = ch;
      d.stage.innerHTML = `<div class="mc-big"><span class="mc-ch big">${ch}</span></div>
        <div class="mc-actions"><button class="btn small" data-k=".">• point</button><button class="btn small" data-k="-">– trait</button><button class="btn small" data-k="back">⌫</button></div>`;
      const inp = d.input('ex. .-  (point = .  trait = -)', v => {
        const val = v.trim().replace(/[•·]/g, '.').replace(/[–—_]/g, '-').replace(/\s+/g, '');
        const good = val === CODE[ch];
        d.result(good, `${ch} = ${symHTML(CODE[ch])} <span class="mc-mono">${CODE[ch]}</span>`);
      });
      d.stage.querySelectorAll('[data-k]').forEach(btn => { btn.onclick = () => { if (d.st.answered) return; inp.value = btn.dataset.k === 'back' ? inp.value.slice(0, -1) : inp.value + btn.dataset.k; }; });
    };
    d.start(false);
    return d.wrap;
  }
  // Écouter : on entend un caractère (ou un mot), on le reconnaît
  function createListenDrill(b, onDone) {
    const words = b.words;
    const d = drillShell(b, b.title || (words ? 'Écoute et écris le mot' : 'Reconnais à l\'oreille'), onDone, { speed: true });
    const pool = poolOf(b); let last = null, cur = '';
    d.ask = () => {
      do { cur = words ? pick(words) : pick(pool); } while (cur === last && (words || pool).length > 1); last = cur;
      d.stage.innerHTML = `<div class="mc-big">🎧</div><div class="mc-actions"><button class="btn small" data-a="again">🔊 Réécouter</button></div>`;
      d.stage.querySelector('[data-a="again"]').onclick = () => play(cur);
      const explain = () => `C'était <strong>${cur}</strong> : ${[...cur].map(c => (c === ' ' ? ' / ' : symHTML(CODE[c]))).join(' ')}`;
      if (words || b.answer === 'input') {
        d.input(words ? 'Écris le mot entendu' : 'Tape le caractère', v => d.result(norm(v).replace(/\s+/g, ' ').trim() === norm(cur), explain()));
      } else {
        const opts = pool.length <= 8 ? pool.slice() : shuffle([cur].concat(shuffle(pool.filter(x => x !== cur)).slice(0, 7)));
        d.options(opts, cur, explain());
        // après la réponse, cliquer une option la fait entendre
        d.answers.querySelectorAll('.opt-btn').forEach(btn => btn.addEventListener('click', () => { if (d.st.answered && btn.textContent !== cur) play(btn.textContent); }));
      }
      setTimeout(() => play(cur), 300);
    };
    d.start(true);
    return d.wrap;
  }
  // Alphabet radio : lettre → mot (ou épellation à l'oreille)
  function createNatoDrill(b, onDone) {
    const mode = b.mode || 'word';
    const d = drillShell(b, b.title || (mode === 'word' ? 'Quel est le mot de code ?' : mode === 'letter' ? 'Quelle lettre ?' : 'Déchiffre l\'épellation'), onDone);
    const pool = (b.chars || Object.keys(LETTERS).join('')).split('');
    const words = b.words || ['PARIS', 'LYON', 'RADIO', 'MORSE', 'CLUB', 'AVION', 'BATEAU', 'ZEBRE', 'JAZZ', 'QUIZ', 'WIFI', 'KAYAK', 'OXYGENE', 'VELO', 'HIBOU'];
    let last = null;
    d.ask = () => {
      if (mode === 'word') {
        let ch; do { ch = pick(pool); } while (ch === last); last = ch;
        d.stage.innerHTML = `<div class="mc-big"><span class="mc-ch big">${ch}</span></div>`;
        d.input('Mot de code (ex. Alfa)', v => d.result(natoOk(ch, v), `${ch} = <strong>${NATO[ch]}</strong>`));
      } else if (mode === 'letter') {
        let ch; do { ch = pick(pool); } while (ch === last); last = ch;
        d.stage.innerHTML = `<div class="mc-big"><span class="mc-word">${NATO[ch]}</span></div>`;
        const opts = shuffle([ch].concat(shuffle(pool.filter(x => x !== ch)).slice(0, 5)));
        d.options(opts, ch, `${NATO[ch]} = <strong>${ch}</strong>`);
      } else {
        let w; do { w = pick(words); } while (w === last); last = w;
        const spelled = [...w].map(c => NATO[c]).join(' ');
        const canSpeak = 'speechSynthesis' in window;
        d.stage.innerHTML = `<div class="mc-big">${canSpeak ? '🎧' : `<span class="mc-word">${spelled}</span>`}</div>${canSpeak ? '<div class="mc-actions"><button class="btn small" data-a="again">🔊 Réécouter</button><button class="btn small" data-a="show">👁 Afficher</button></div>' : ''}`;
        if (canSpeak) {
          const say = () => speak(spelled.replace(/ /g, ', '));
          d.stage.querySelector('[data-a="again"]').onclick = say;
          d.stage.querySelector('[data-a="show"]').onclick = () => { d.stage.querySelector('.mc-big').innerHTML = `<span class="mc-word">${spelled}</span>`; };
          setTimeout(say, 300);
        }
        d.input('Écris le mot épelé', v => d.result(norm(v).trim() === w, `<strong>${w}</strong> = ${spelled}`));
      }
    };
    d.start(false);
    return d.wrap;
  }

  window.Morse = {
    LETTERS, DIGITS, PUNCT, ACCENTS, CODE, DECODE, KOCH, NATO, FRENCH_OLD, timing, schedule, textToCode, codeToText, natoOk,
    play, stop, speak,
    createTable, createNatoTable, createTranslator, createTimingBar, createKey,
    createReadDrill, createWriteDrill, createListenDrill, createNatoDrill
  };
})();

/*
 * Japonais : kanas, rōmaji, voix (synthèse vocale), conjugaison des verbes et adjectifs,
 * tableaux, cartes de vocabulaire, phrases et exercices.
 */
(function () {
  // ======================= KANAS =======================
  const ROWS = {
    a: [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']],
    k: [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']],
    s: [['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so']],
    t: [['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to']],
    n: [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']],
    h: [['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho']],
    m: [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']],
    y: [['や', 'ya'], null, ['ゆ', 'yu'], null, ['よ', 'yo']],
    r: [['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro']],
    w: [['わ', 'wa'], null, null, null, ['を', 'o']],
    nn: [['ん', 'n'], null, null, null, null],
    g: [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go']],
    z: [['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']],
    d: [['だ', 'da'], ['ぢ', 'ji'], ['づ', 'zu'], ['で', 'de'], ['ど', 'do']],
    b: [['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo']],
    p: [['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']],
    ky: [['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo']],
    sh: [['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho']],
    ch: [['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho']],
    ny: [['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo']],
    hy: [['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo']],
    my: [['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo']],
    ry: [['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo']],
    gy: [['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo']],
    j: [['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo']],
    by: [['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo']],
    py: [['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']]
  };
  const SETS = { base: 'a k s t n h m y r w nn', daku: 'g z d b p', yoon: 'ky sh ch ny hy my ry gy j by py' };
  // Variantes de rōmaji acceptées (autres systèmes de transcription)
  const ALT = {
    'し': ['si'], 'ち': ['ti'], 'つ': ['tu'], 'ふ': ['hu'], 'じ': ['zi'], 'ぢ': ['di', 'zi'], 'づ': ['du'], 'を': ['wo'], 'ん': ['nn'],
    'しゃ': ['sya'], 'しゅ': ['syu'], 'しょ': ['syo'], 'ちゃ': ['tya', 'cya'], 'ちゅ': ['tyu', 'cyu'], 'ちょ': ['tyo', 'cyo'],
    'じゃ': ['zya', 'jya'], 'じゅ': ['zyu', 'jyu'], 'じょ': ['zyo', 'jyo']
  };
  const toKata = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
  const toHira = s => s.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  function rowsOf(spec) {
    const ids = (spec.rows || SETS[spec.set || 'base']).split(/\s+/);
    return ids.map(id => ({ id, cells: ROWS[id] }));
  }
  function cellsOf(spec) {
    const out = [];
    rowsOf(spec).forEach(r => r.cells.forEach(c => { if (c) out.push(c); }));
    return out;
  }

  // ---------- Kana → rōmaji (Hepburn simplifié) ----------
  const ROMA = {};
  Object.values(ROWS).forEach(r => r.forEach(c => { if (c) ROMA[c[0]] = c[1]; }));
  Object.assign(ROMA, { 'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o', 'ゔ': 'vu', 'ゃ': 'ya', 'ゅ': 'yu', 'ょ': 'yo' });
  ROMA['を'] = 'o'; ROMA['ぢ'] = 'ji'; ROMA['づ'] = 'zu';
  const MACRON = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
  function toRomaji(text) {
    const s = toHira(text);
    const parts = [];
    for (let i = 0; i < s.length; i++) {
      const c = s[i], two = s.slice(i, i + 2);
      if (ROMA[two] && two.length === 2) { parts.push(ROMA[two]); i++; continue; }
      if (s[i + 1] && 'ぁぃぅぇぉ'.includes(s[i + 1]) && ROMA[c]) { // ファ, ティ, ウィ, シェ…
        const small = ROMA[s[i + 1]];
        if (c === 'う') parts.push('w' + small);
        else parts.push(ROMA[c].replace(/[aiueo]$/, '') + small);
        i++; continue;
      }
      parts.push(c in ROMA ? ROMA[c] : c);
    }
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], next = parts[i + 1] || '';
      if (p === 'っ' || p === 'ッ') { out += next.startsWith('ch') ? 't' : (/^[a-z]/.test(next) && !/^[aiueon]/.test(next) ? next[0] : ''); continue; }
      if (p === 'ー') { const v = out.slice(-1); out = MACRON[v] ? out.slice(0, -1) + MACRON[v] : out; continue; }
      if (p === 'n' && /^[aiueoy]/.test(next)) { out += "n'"; continue; }
      out += p;
    }
    return out.replace(/　/g, ' ');
  }

  // ======================= VOIX =======================
  let jaVoice = null;
  function findVoice() {
    if (!('speechSynthesis' in window)) return null;
    const vs = window.speechSynthesis.getVoices();
    jaVoice = vs.find(v => /^ja(-|_|$)/i.test(v.lang)) || null;
    return vs.length ? jaVoice : undefined; // undefined : liste pas encore chargée
  }
  if ('speechSynthesis' in window) { findVoice(); window.speechSynthesis.onvoiceschanged = findVoice; }
  const hasVoice = () => { if (!('speechSynthesis' in window)) return false; const v = findVoice(); return v !== null; };
  function speak(text, rate) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP'; u.rate = rate || 0.85;
    if (jaVoice) u.voice = jaVoice;
    window.speechSynthesis.speak(u);
    return true;
  }

  // ======================= CONJUGAISON =======================
  const VERBS = [
    { d: 'たべる', k: '食べる', g: 'ichidan', fr: 'manger' },
    { d: 'みる', k: '見る', g: 'ichidan', fr: 'voir, regarder' },
    { d: 'おきる', k: '起きる', g: 'ichidan', fr: 'se lever' },
    { d: 'ねる', k: '寝る', g: 'ichidan', fr: 'dormir, se coucher' },
    { d: 'おしえる', k: '教える', g: 'ichidan', fr: 'enseigner' },
    { d: 'いる', g: 'ichidan', fr: 'être, se trouver (êtres vivants)' },
    { d: 'いく', k: '行く', g: 'godan', fr: 'aller' },
    { d: 'のむ', k: '飲む', g: 'godan', fr: 'boire' },
    { d: 'よむ', k: '読む', g: 'godan', fr: 'lire' },
    { d: 'かく', k: '書く', g: 'godan', fr: 'écrire' },
    { d: 'およぐ', k: '泳ぐ', g: 'godan', fr: 'nager' },
    { d: 'はなす', k: '話す', g: 'godan', fr: 'parler' },
    { d: 'まつ', k: '待つ', g: 'godan', fr: 'attendre' },
    { d: 'かう', k: '買う', g: 'godan', fr: 'acheter' },
    { d: 'あそぶ', k: '遊ぶ', g: 'godan', fr: 'jouer, s\'amuser' },
    { d: 'しぬ', k: '死ぬ', g: 'godan', fr: 'mourir' },
    { d: 'かえる', k: '帰る', g: 'godan', fr: 'rentrer (chez soi)' },
    { d: 'はいる', k: '入る', g: 'godan', fr: 'entrer' },
    { d: 'わかる', k: '分かる', g: 'godan', fr: 'comprendre' },
    { d: 'ある', g: 'godan', fr: 'y avoir, se trouver (objets)' },
    { d: 'する', g: 'suru', fr: 'faire' },
    { d: 'べんきょうする', k: '勉強する', g: 'suru', fr: 'étudier' },
    { d: 'くる', k: '来る', g: 'kuru', fr: 'venir' }
  ];
  const ADJS = [
    { d: 'たかい', k: '高い', g: 'i', fr: 'cher ; haut' },
    { d: 'やすい', k: '安い', g: 'i', fr: 'bon marché' },
    { d: 'おおきい', k: '大きい', g: 'i', fr: 'grand' },
    { d: 'ちいさい', k: '小さい', g: 'i', fr: 'petit' },
    { d: 'おいしい', g: 'i', fr: 'délicieux' },
    { d: 'あたらしい', k: '新しい', g: 'i', fr: 'nouveau, neuf' },
    { d: 'さむい', k: '寒い', g: 'i', fr: 'froid (temps)' },
    { d: 'たのしい', k: '楽しい', g: 'i', fr: 'amusant, agréable' },
    { d: 'いい', g: 'i', fr: 'bon, bien' },
    { d: 'しずか', k: '静か', g: 'na', fr: 'calme' },
    { d: 'きれい', g: 'na', fr: 'beau ; propre' },
    { d: 'げんき', k: '元気', g: 'na', fr: 'en forme' },
    { d: 'すき', k: '好き', g: 'na', fr: 'aimé (aimer)' },
    { d: 'ゆうめい', k: '有名', g: 'na', fr: 'célèbre' },
    { d: 'べんり', k: '便利', g: 'na', fr: 'pratique' }
  ];
  const FORMS = {
    dict: 'forme du dictionnaire', masu: 'polie (～ます)', masen: 'polie négative (～ません)', mashita: 'polie passée (～ました)',
    masendeshita: 'polie négative passée (～ませんでした)', te: 'forme en て', nai: 'neutre négative (～ない)', ta: 'neutre passée (～た)', nakatta: 'neutre négative passée (～なかった)'
  };
  const AFORMS = { desu: 'polie (～です)', neg: 'négative', past: 'passée', negpast: 'négative passée', te: 'forme en て (liaison)', pastpolite: 'polie passée' };
  const GODAN = { 'う': 'わいうえお', 'く': 'かきくけこ', 'ぐ': 'がぎぐげご', 'す': 'さしすせそ', 'つ': 'たちつてと', 'ぬ': 'なにぬねの', 'ぶ': 'ばびぶべぼ', 'む': 'まみむめも', 'る': 'らりるれろ' };
  function godanTe(base, last, d) {
    if (d === 'いく') return base + 'って';
    if ('うつる'.includes(last)) return base + 'って';
    if ('むぶぬ'.includes(last)) return base + 'んで';
    if (last === 'く') return base + 'いて';
    if (last === 'ぐ') return base + 'いで';
    return base + 'して';
  }
  function stems(v, g) {
    const d = v.d;
    g = g || v.g;
    if (g === 'ichidan') { const b = d.slice(0, -1); return { i: b, a: b, te: b + 'て' }; }
    if (g === 'suru') { const p = d.slice(0, -2); return { i: p + 'し', a: p + 'し', te: p + 'して' }; }
    if (g === 'kuru') { const p = d.slice(0, -2); return { i: p + 'き', a: p + 'こ', te: p + 'きて' }; }
    const last = d.slice(-1), base = d.slice(0, -1), row = GODAN[last] || GODAN['る'];
    return { i: base + row[1], a: base + row[0], te: godanTe(base, last, d) };
  }
  function conjVerb(v, form, g) {
    const s = stems(v, g);
    switch (form) {
      case 'dict': return v.d;
      case 'masu': return s.i + 'ます';
      case 'masen': return s.i + 'ません';
      case 'mashita': return s.i + 'ました';
      case 'masendeshita': return s.i + 'ませんでした';
      case 'te': return s.te;
      case 'ta': return s.te.slice(0, -1) + (s.te.endsWith('で') ? 'だ' : 'た');
      case 'nai': return v.d === 'ある' && !g ? 'ない' : s.a + 'ない';
      case 'nakatta': return (v.d === 'ある' && !g ? 'な' : s.a + 'な') + 'かった';
    }
    return '';
  }
  function conjAdj(a, form, g) {
    g = g || a.g;
    const d = a.d;
    if (g === 'i') {
      const st = d === 'いい' ? 'よ' : d.slice(0, -1);
      return { desu: d + 'です', neg: st + 'くない', past: st + 'かった', negpast: st + 'くなかった', te: st + 'くて', pastpolite: st + 'かったです' }[form];
    }
    return { desu: d + 'です', neg: d + 'じゃない', past: d + 'だった', negpast: d + 'じゃなかった', te: d + 'で', pastpolite: d + 'でした' }[form];
  }
  // Même forme écrite avec les kanjis du mot
  function withKanji(w, kana, isAdj) {
    if (!w.k) return kana;
    if (!isAdj && w.g === 'kuru') return w.k.slice(0, -1) + kana.slice(1);
    if (!isAdj && w.g === 'suru') return w.k.slice(0, -2) + kana.slice(w.d.length - 2);
    if (isAdj && w.g === 'na') return w.k + kana.slice(w.d.length);
    // godan, ichidan, adjectifs en い : seule la dernière syllabe change
    return w.k.slice(0, -1) + kana.slice(w.d.length - 1);
  }
  const findVerb = d => VERBS.find(v => v.d === d || v.k === d);
  const findAdj = d => ADJS.find(v => v.d === d || v.k === d);

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const speakBtn = text => `<button class="jp-say" data-say="${esc(text)}" title="Écouter" aria-label="Écouter">🔊</button>`;
  function wireSpeak(root) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-say]');
      if (!b) return;
      e.stopPropagation();
      speak(b.dataset.say);
      if (!hasVoice()) showNoVoice(root);
    });
  }
  function showNoVoice(root) {
    if (root.querySelector('.jp-novoice')) return;
    root.appendChild(h('<p class="jp-novoice">🔇 Ton appareil ne semble pas avoir de voix japonaise. Tu peux en installer une dans les réglages de synthèse vocale de ton téléphone ou de ton ordinateur (langue : japonais).</p>'));
  }

  // ---------- Tableau des kanas ----------
  function createKanaTable(b) {
    let script = b.script || 'hira', showRoma = true;
    const set = b.set || (b.rows ? null : 'base');
    const yoon = (b.rows || SETS[set]).split(/\s+/).every(id => ROWS[id].length === 3);
    const heads = yoon ? ['ya', 'yu', 'yo'] : ['a', 'i', 'u', 'e', 'o'];
    const wrap = h(`<div class="jp-block">
      <div class="jp-head"><h4>${b.title || 'Les kanas'}</h4>
        <div class="jp-tools">${b.both ? '<button class="btn small" data-a="script"></button>' : ''}<button class="btn small" data-a="roma">🙈 Masquer les rōmaji</button></div></div>
      <div class="jp-kana-grid ${yoon ? 'c3' : 'c5'}"></div>
      <p class="jp-caption">${b.caption || 'Clique sur un kana pour l\'entendre. Masque les rōmaji pour te tester.'}</p></div>`);
    const grid = wrap.querySelector('.jp-kana-grid');
    function draw() {
      grid.innerHTML = `<span class="jp-kh"></span>${heads.map(x => `<span class="jp-kh">${x}</span>`).join('')}` +
        rowsOf({ rows: b.rows, set }).map(r => `<span class="jp-kh row">${r.id === 'a' ? '' : r.id === 'nn' ? 'n' : r.id}</span>` + r.cells.map(c => c
          ? `<button class="jp-kana" data-say="${c[0]}"><span class="k">${script === 'kata' ? toKata(c[0]) : c[0]}</span><span class="r">${c[1]}</span></button>`
          : '<span class="jp-kana empty"></span>').join('')).join('');
      grid.classList.toggle('hide-roma', !showRoma);
      const sb = wrap.querySelector('[data-a="script"]');
      if (sb) sb.textContent = script === 'hira' ? 'Voir en katakana (カ)' : 'Voir en hiragana (か)';
    }
    wrap.querySelector('[data-a="roma"]').onclick = e => { showRoma = !showRoma; e.target.textContent = showRoma ? '🙈 Masquer les rōmaji' : '👁 Afficher les rōmaji'; draw(); };
    const sb = wrap.querySelector('[data-a="script"]');
    if (sb) sb.onclick = () => { script = script === 'hira' ? 'kata' : 'hira'; draw(); };
    wireSpeak(wrap);
    draw();
    return wrap;
  }

  // ---------- Cartes de vocabulaire ----------
  function wordCard(w) {
    const r = w.r || toRomaji(w.jp);
    return `<div class="jp-card" tabindex="0">
      <div class="front"><span class="jp-main">${w.k || w.jp}</span>${w.k ? `<span class="jp-read">${w.jp}</span>` : ''}</div>
      <div class="back"><span class="jp-fr">${w.fr}</span><span class="jp-roma">${r}</span></div>
      ${speakBtn(w.say || w.jp)}</div>`;
  }
  function createVocab(b) {
    const wrap = h(`<div class="jp-block">
      <div class="jp-head"><h4>${b.title || 'Vocabulaire'}</h4><div class="jp-tools"><button class="btn small" data-a="all">🔄 Tout retourner</button></div></div>
      <div class="jp-cards">${b.words.map(wordCard).join('')}</div>
      <p class="jp-caption">${b.caption || 'Clique sur une carte pour voir le sens et la prononciation, et sur 🔊 pour l\'écouter. Essaie de deviner avant de retourner !'}</p></div>`);
    wrap.querySelectorAll('.jp-card').forEach(c => { c.onclick = () => c.classList.toggle('flipped'); c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flipped'); } }; });
    let all = false;
    wrap.querySelector('[data-a="all"]').onclick = () => { all = !all; wrap.querySelectorAll('.jp-card').forEach(c => c.classList.toggle('flipped', all)); };
    wireSpeak(wrap);
    return wrap;
  }

  // ---------- Phrases ----------
  function createPhrases(b) {
    const wrap = h(`<div class="jp-block">${b.title ? `<h4>${b.title}</h4>` : ''}
      <div class="jp-phrases">${b.items.map(p => `<div class="jp-phrase">${speakBtn(p.say || p.jp)}
        <div><div class="jp-p-jp">${p.jp}</div><div class="jp-p-r">${p.r || toRomaji(p.jp)}</div><div class="jp-p-fr">${p.fr}</div>${p.note ? `<div class="jp-p-note">${p.note}</div>` : ''}</div></div>`).join('')}</div>
      ${b.caption ? `<p class="jp-caption">${b.caption}</p>` : ''}</div>`);
    wireSpeak(wrap);
    return wrap;
  }

  // ---------- Tableau de conjugaison ----------
  function createConjTable(b) {
    const isAdj = !!b.adjs;
    const words = (b.adjs || b.verbs).map(x => (isAdj ? findAdj(x) : findVerb(x)));
    const forms = b.forms || (isAdj ? ['desu', 'neg', 'past', 'negpast', 'te'] : ['masu', 'masen', 'mashita', 'te']);
    const labels = isAdj ? AFORMS : FORMS;
    const groupName = w => isAdj ? (w.g === 'i' ? 'adj. en い' : 'adj. en な') : ({ ichidan: 'groupe 2 (ichidan)', godan: 'groupe 1 (godan)', suru: 'irrégulier', kuru: 'irrégulier' })[w.g];
    const cell = (w, f) => { const kana = isAdj ? conjAdj(w, f) : conjVerb(w, f); const kj = withKanji(w, kana, isAdj); return `<td><button class="jp-conj" data-say="${kana}"><span>${kj}</span>${kj !== kana ? `<small>${kana}</small>` : ''}<small class="rm">${toRomaji(kana)}</small></button></td>`; };
    const wrap = h(`<div class="jp-block">${b.title ? `<h4>${b.title}</h4>` : ''}<div class="table-wrap"><table class="jp-conj-table">
      <thead><tr><th>${isAdj ? 'Adjectif' : 'Verbe'}</th>${forms.map(f => `<th>${labels[f]}</th>`).join('')}</tr></thead>
      <tbody>${words.map(w => `<tr><td class="jp-conj-w"><strong>${w.k || w.d}</strong>${w.k ? `<small>${w.d}</small>` : ''}<small>${w.fr}</small><em>${groupName(w)}</em></td>${forms.map(f => cell(w, f)).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="jp-caption">${b.caption || 'Clique sur une forme pour l\'entendre.'}</p></div>`);
    wireSpeak(wrap);
    return wrap;
  }

  // ======================= EXERCICES =======================
  function drillShell(b, title, onDone) {
    const total = b.count || 10;
    const wrap = h(`<div class="jp-block drill">
      <div class="drill-head"><h4>${title}</h4><span class="drill-score"></span></div>
      ${b.prompt ? `<p class="jp-caption">${b.prompt}</p>` : ''}
      <div class="drill-stage"></div><div class="drill-answers"></div>
      <div class="board-status info drill-status"></div></div>`);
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
        api.answers.appendChild(next); next.focus({ preventScroll: true });
        upd();
      },
      options(list, good, explain, cls) {
        list.forEach(o => {
          const btn = h(`<button class="btn opt-btn ${cls || ''}"></button>`);
          btn.textContent = o;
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
        const f = h(`<form class="jp-answer"><input autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${placeholder}"><button class="btn small primary">Valider</button></form>`);
        const inp = f.querySelector('input');
        f.onsubmit = e => { e.preventDefault(); if (st.answered || !inp.value.trim()) return; inp.disabled = true; check(inp.value.trim().toLowerCase()); };
        api.answers.appendChild(f);
        setTimeout(() => inp.focus({ preventScroll: true }), 50);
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
        api.setStatus('Choisis ta réponse.');
        upd(); api.ask();
      }
    };
    wireSpeak(wrap);
    return api;
  }
  const noRepeat = () => { let last = null; return list => { let x; do { x = pick(list); } while (x === last && list.length > 1); last = x; return x; }; };

  // Kanas : lire (choix ou saisie) ou écouter
  function createKanaDrill(b, onDone) {
    let mode = b.mode || 'read';
    if (mode === 'listen' && hasVoice() === false) mode = 'read';
    const script = b.script || 'hira';
    const show = k => (script === 'kata' ? toKata(k) : script === 'mix' && Math.random() < 0.5 ? toKata(k) : k);
    const title = b.title || (mode === 'listen' ? 'Reconnais à l\'oreille' : mode === 'type' ? 'Écris la lecture' : 'Lis les kanas');
    const d = drillShell(b, title, onDone);
    const pool = cellsOf(b), next = noRepeat();
    // quand deux kanas se lisent pareil (じ/ぢ), on n'en garde qu'un comme distracteur
    const sameRoma = (x, y) => x[1] === y[1];
    d.ask = () => {
      const c = next(pool), shown = show(c[0]);
      const others = shuffle(pool.filter(x => x !== c && !sameRoma(x, c)));
      if (mode === 'listen') {
        d.stage.innerHTML = `<div class="jp-big">🎧</div><div class="jp-center">${speakBtn(c[0])} <span class="jp-caption">Réécouter</span></div>`;
        const opts = shuffle([shown].concat(others.slice(0, 5).map(x => (script === 'kata' ? toKata(x[0]) : x[0]))));
        d.options(opts, shown, `C'était <strong>${shown}</strong> (${c[1]})`, 'jp-opt');
        setTimeout(() => speak(c[0]), 250);
      } else if (mode === 'type') {
        d.stage.innerHTML = `<div class="jp-big"><span class="jp-main">${shown}</span></div>`;
        d.input('Rōmaji (ex. ka)', v => {
          const ok = v === c[1] || (ALT[c[0]] || []).includes(v);
          d.result(ok, `<strong>${shown}</strong> se lit <strong>${c[1]}</strong> ${speakBtn(c[0])}`);
          if (ok) speak(c[0]);
        });
      } else {
        d.stage.innerHTML = `<div class="jp-big"><span class="jp-main">${shown}</span></div>`;
        const opts = shuffle([c[1]].concat(others.slice(0, 5).map(x => x[1])));
        d.options(opts, c[1], `<strong>${shown}</strong> se lit <strong>${c[1]}</strong> ${speakBtn(c[0])}`);
        d.answers.querySelectorAll('.opt-btn').forEach(btn => btn.addEventListener('click', () => { if (btn.textContent === c[1]) speak(c[0]); }));
      }
    };
    d.next();
    return d.wrap;
  }

  // Vocabulaire : japonais → français, français → japonais, ou à l'oreille
  function createVocabDrill(b, onDone) {
    let mode = b.mode || 'jp-fr';
    if (mode === 'listen' && hasVoice() === false) mode = 'jp-fr';
    const d = drillShell(b, b.title || 'Teste ton vocabulaire', onDone);
    const words = b.words, next = noRepeat();
    const label = w => w.k || w.jp;
    d.ask = () => {
      const w = next(words), others = shuffle(words.filter(x => x !== w && x.fr !== w.fr)).slice(0, 3);
      const explain = `<strong>${label(w)}</strong>${w.k ? ` (${w.jp})` : ''} · ${w.r || toRomaji(w.jp)} = <strong>${w.fr}</strong> ${speakBtn(w.say || w.jp)}`;
      if (mode === 'fr-jp') {
        d.stage.innerHTML = `<div class="jp-big"><span class="jp-word">${w.fr}</span></div>`;
        d.options(shuffle([label(w)].concat(others.map(label))), label(w), explain, 'jp-opt');
      } else if (mode === 'listen') {
        d.stage.innerHTML = `<div class="jp-big">🎧</div><div class="jp-center">${speakBtn(w.say || w.jp)} <span class="jp-caption">Réécouter</span></div>`;
        d.options(shuffle([w.fr].concat(others.map(x => x.fr))), w.fr, explain);
        setTimeout(() => speak(w.say || w.jp), 250);
      } else {
        d.stage.innerHTML = `<div class="jp-big"><span class="jp-main">${label(w)}</span>${b.hideReading || !w.k ? '' : `<span class="jp-read">${w.jp}</span>`}</div>`;
        d.options(shuffle([w.fr].concat(others.map(x => x.fr))), w.fr, explain);
      }
    };
    d.next();
    return d.wrap;
  }

  // Conjugaison : choisir la bonne forme parmi des erreurs plausibles
  function createConjDrill(b, onDone) {
    const isAdj = !!b.adjs;
    const words = (b.adjs || b.verbs).map(x => (isAdj ? findAdj(x) : findVerb(x)));
    const forms = b.forms || (isAdj ? ['neg', 'past', 'negpast'] : ['masu', 'masen', 'mashita']);
    const labels = isAdj ? AFORMS : FORMS;
    const d = drillShell(b, b.title || 'Conjugue !', onDone);
    const next = noRepeat(), combos = [];
    words.forEach(w => forms.forEach(f => combos.push([w, f])));
    d.ask = () => {
      const [w, f] = next(combos);
      const good = isAdj ? conjAdj(w, f) : conjVerb(w, f);
      const wrong = new Set();
      if (isAdj) {
        wrong.add(conjAdj(w, f, w.g === 'i' ? 'na' : 'i'));
        if (w.d === 'いい') wrong.add({ neg: 'いくない', past: 'いかった', negpast: 'いくなかった', te: 'いくて' }[f] || '');
        forms.filter(x => x !== f).forEach(x => wrong.add(conjAdj(w, x)));
        if (w.g === 'na' && w.d.endsWith('い')) wrong.add(conjAdj({ d: w.d, g: 'i' }, f));
      } else {
        ['ichidan', 'godan'].filter(g => g !== w.g).forEach(g => wrong.add(conjVerb(w, f, g)));
        if (f === 'te' || f === 'ta') {
          const base = w.g === 'godan' ? w.d.slice(0, -1) : stems(w).i;
          ['って', 'んで', 'いて', 'して', 'いで'].forEach(e => wrong.add(base + (f === 'ta' ? e.slice(0, -1) + (e.endsWith('で') ? 'だ' : 'た') : e)));
        }
        forms.filter(x => x !== f).forEach(x => wrong.add(conjVerb(w, x)));
      }
      wrong.delete(good); wrong.delete(''); wrong.delete(undefined);
      const opts = shuffle([good].concat(shuffle([...wrong]).slice(0, 3)));
      const kj = withKanji(w, good, isAdj);
      d.stage.innerHTML = `<div class="jp-big"><span class="jp-main">${w.k || w.d}</span>${w.k ? `<span class="jp-read">${w.d}</span>` : ''}<span class="jp-fr-small">${w.fr}</span></div>
        <p class="jp-center">Forme demandée : <strong>${labels[f]}</strong></p>`;
      d.options(opts, good, `<strong>${kj}</strong>${kj !== good ? ` (${good})` : ''} · ${toRomaji(good)} ${speakBtn(good)}`, 'jp-opt');
    };
    d.next();
    return d.wrap;
  }

  window.Japanese = {
    ROWS, SETS, VERBS, ADJS, FORMS, AFORMS, toKata, toHira, toRomaji, cellsOf, conjVerb, conjAdj, withKanji, findVerb, findAdj, speak, hasVoice,
    createKanaTable, createVocab, createPhrases, createConjTable, createKanaDrill, createVocabDrill, createConjDrill
  };
})();

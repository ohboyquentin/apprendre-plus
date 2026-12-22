/*
 * Sauvegarde et transfert de la progression entre appareils, sans serveur :
 * un fichier ou un code à copier, puis une FUSION sur l'autre appareil (rien n'est perdu d'un côté ni de l'autre).
 * Tout ce qui est importé est vérifié et nettoyé : une sauvegarde abîmée ou modifiée ne peut pas casser le site.
 *
 * Si une nouvelle donnée est enregistrée dans localStorage, ajoute-la dans PARTS (clean + merge).
 */
(function () {
  const APP = 'apprendre-plus', VERSION = 1, PREFIX = 'APPRENDRE1:', MAX = 3e6;
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const int = (x, max) => (Number.isFinite(x) && x > 0 ? Math.min(Math.floor(x), max || 1e6) : 0);
  const dict = () => Object.create(null);
  const uniq = a => [...new Set(a)];
  const okKey = k => k.length < 200 && k !== '__proto__';

  // ======================= DONNÉES =======================
  // Pour chaque clé : clean(brut) → données sûres ; merge(a, b) → réunion des deux
  const DELAYS = [1, 3, 7, 16, 35, 90]; // les mêmes que dans review.js : retrouvent le jour de la dernière réponse
  const PARTS = {
    'apprendre-plus-progress-v1': {
      clean(x) {
        const out = dict();
        if (isObj(x)) Object.keys(x).filter(okKey).forEach(c => { if (isObj(x[c])) { out[c] = dict(); Object.keys(x[c]).filter(okKey).forEach(l => { if (x[c][l] === true) out[c][l] = true; }); } });
        return out;
      },
      merge(a, b) { const out = dict(); uniq(Object.keys(a).concat(Object.keys(b))).forEach(c => { out[c] = Object.assign(dict(), a[c], b[c]); }); return out; }
    },
    'apprendre-plus-revision-v1': {
      clean(x) {
        x = isObj(x) ? x : {};
        const k = isObj(x.streak) ? x.streak : {}, s = x.session, items = dict(), str = a => (Array.isArray(a) ? a.filter(i => typeof i === 'string').slice(0, 200) : []);
        if (isObj(x.items)) Object.keys(x.items).filter(okKey).forEach(id => { const v = x.items[id]; if (Array.isArray(v) && int(v[1])) items[id] = [int(v[0], 5), int(v[1])]; });
        const days = uniq((Array.isArray(x.days) ? x.days : []).map(d => int(d)).filter(Boolean)).sort((p, q) => p - q).slice(-60);
        const out = {
          items, days, session: null, streak: { last: int(k.last), count: int(k.count), best: int(k.best) },
          reviewDay: int(x.reviewDay === undefined ? k.last : x.reviewDay), sessions: int(x.sessions === undefined ? days.length : x.sessions), perfect: int(x.perfect), right: int(x.right)
        };
        if (isObj(s) && int(s.day) && str(s.queue).length) {
          const queue = str(s.queue), i = Math.min(int(s.i), queue.length);
          out.session = { day: int(s.day), queue, i, ok: int(s.ok), total: Math.min(int(s.total), queue.length), missed: str(s.missed), done: i >= queue.length };
        }
        return out;
      },
      merge(a, b) {
        const items = Object.assign(dict(), a.items);
        // question connue des deux côtés : on garde la réponse la plus récente
        const seen = v => v[1] - DELAYS[v[0]];
        Object.keys(b.items).forEach(id => { const p = items[id], q = b.items[id]; if (!p || seen(q) > seen(p) || (seen(q) === seen(p) && q[0] < p[0])) items[id] = q; });
        const all = uniq(a.days.concat(b.days)).sort((p, q) => p - q), has = new Set(all), last = Math.max(a.streak.last, b.streak.last);
        // la série se recalcule sur les jours réunis : lundi sur le téléphone + mardi sur l'ordinateur = 2 jours
        let count = 0;
        while (has.has(last - count)) count++;
        [a, b].forEach(s => {
          let d = s.streak.last;
          if (!d) return;
          while (d < last && has.has(d + 1)) d++;
          if (d === last) count = Math.max(count, s.streak.count + last - s.streak.last);
        });
        const S = [a.session, b.session].filter(Boolean).sort((p, q) => q.day - p.day || q.done - p.done || q.i - p.i);
        const max = f => Math.max(a[f], b[f]);
        return { items, days: all.slice(-60), session: S[0] || null, streak: { last, count, best: Math.max(count, a.streak.best, b.streak.best) }, reviewDay: max('reviewDay'), sessions: max('sessions'), perfect: max('perfect'), right: max('right') };
      }
    },
    'apprendre-plus-badges-v1': {
      clean(x) { const out = dict(); if (isObj(x)) Object.keys(x).filter(okKey).forEach(k => { if (int(x[k])) out[k] = int(x[k]); }); return out; },
      merge(a, b) { const out = Object.assign(dict(), a); Object.keys(b).forEach(k => { out[k] = out[k] ? Math.min(out[k], b[k]) : b[k]; }); return out; }
    },
    'apprendre-plus-calcul': {
      clean(x) {
        const out = dict();
        if (isObj(x)) Object.keys(x).filter(okKey).forEach(k => { const r = x[k]; if (isObj(r) && Number.isFinite(r.score)) { out[k] = { score: int(r.score) }; if (Number.isFinite(r.time) && r.time > 0) out[k].time = r.time; } });
        return out;
      },
      merge(a, b) {
        const out = Object.assign(dict(), a), better = (p, q) => p.score > q.score || (p.score === q.score && (p.time || 0) < (q.time || 0));
        Object.keys(b).forEach(k => { if (!out[k] || better(b[k], out[k])) out[k] = b[k]; });
        return out;
      }
    },
    'apprendre-plus-cube-times': {
      clean: x => (Array.isArray(x) ? x : []).filter(t => isObj(t) && int(t.t, 1e9) && int(t.d, 1e14)).map(t => ({ t: int(t.t, 1e9), s: String(t.s || '').replace(/[^RUFBLD2' ]/g, '').slice(0, 200), d: int(t.d, 1e14) })),
      merge(a, b) { const seen = new Set(); return a.concat(b).filter(t => { const k = t.d + ':' + t.t; return seen.has(k) ? false : seen.add(k); }).sort((p, q) => p.d - q.d); }
    }
  };

  function readLocal() {
    const out = {};
    Object.keys(PARTS).forEach(k => { let raw = null; try { raw = JSON.parse(localStorage.getItem(k)); } catch (e) { /* illisible : on repart de vide */ } out[k] = PARTS[k].clean(raw); });
    return out;
  }
  const mergeAll = (a, b) => { const out = {}; Object.keys(PARTS).forEach(k => { out[k] = PARTS[k].merge(a[k], b[k]); }); return out; };
  function writeLocal(data) {
    const before = {};
    try { Object.keys(PARTS).forEach(k => { before[k] = localStorage.getItem(k); localStorage.setItem(k, JSON.stringify(data[k])); }); }
    catch (e) { // plus de place : on remet tout comme avant
      Object.keys(before).forEach(k => { try { if (before[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, before[k]); } catch (e2) { /* rien */ } });
      throw new Error('Le navigateur n\'a pas pu enregistrer (espace plein ou navigation privée). Rien n\'a été modifié.');
    }
  }

  // ======================= FICHIER ET CODE =======================
  const exportJSON = () => JSON.stringify({ app: APP, version: VERSION, date: new Date().toISOString(), data: readLocal() });
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
  // Code compact à copier-coller ; sans compression possible (vieux navigateur), le texte brut marche aussi
  async function encode(json) {
    if (typeof CompressionStream === 'undefined') return json;
    const z = await pipe(new TextEncoder().encode(json), new CompressionStream('gzip'));
    let s = '';
    for (let i = 0; i < z.length; i += 8192) s += String.fromCharCode(...z.subarray(i, i + 8192));
    return PREFIX + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  async function decode(text) {
    text = String(text).replace(/^\uFEFF/, '').trim();
    if (!text) throw new Error('Colle d\'abord un code, ou choisis un fichier.');
    if (text.length > MAX) throw new Error('Ce fichier est trop gros pour être une sauvegarde Apprendre+.');
    const bad = new Error('Ce n\'est pas une sauvegarde Apprendre+, ou elle est incomplète. Vérifie que tu as copié tout le code.');
    if (text.startsWith(PREFIX)) {
      if (typeof DecompressionStream === 'undefined') throw new Error('Ce navigateur est trop ancien pour lire un code. Utilise plutôt le fichier.');
      try {
        const s = atob(text.slice(PREFIX.length).replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/'));
        text = new TextDecoder().decode(await pipe(Uint8Array.from(s, c => c.charCodeAt(0)), new DecompressionStream('gzip')));
      } catch (e) { throw bad; }
    }
    let x;
    try { x = JSON.parse(text); } catch (e) { throw bad; }
    if (!isObj(x) || x.app !== APP || !isObj(x.data)) throw bad;
    if (x.version > VERSION) throw new Error('Cette sauvegarde vient d\'une version plus récente du site. Recharge la page, puis réessaie.');
    const data = {};
    Object.keys(PARTS).forEach(k => { data[k] = PARTS[k].clean(x.data[k]); });
    const date = new Date(x.date);
    return { date: isNaN(date) ? null : date, data };
  }

  function summary(data) {
    const p = data['apprendre-plus-progress-v1'], r = data['apprendre-plus-revision-v1'];
    const n = o => Object.keys(o || {}).length;
    return {
      lessons: (window.COURSES || []).reduce((s, c) => s + c.lessons.filter(l => p[c.id] && p[c.id][l.id]).length, 0),
      openings: n(p.ouvertures), badges: n(data['apprendre-plus-badges-v1']), best: r.streak.best, questions: n(r.items),
      records: n(data['apprendre-plus-calcul']), times: data['apprendre-plus-cube-times'].length
    };
  }

  // ======================= PAGE =======================
  const ROWS = [['lessons', 'Leçons terminées'], ['openings', 'Ouvertures d\'échecs maîtrisées'], ['badges', 'Badges'], ['best', 'Record de jours d\'affilée'], ['questions', 'Questions déjà révisées'], ['records', 'Records de calcul mental'], ['times', 'Temps au Rubik\'s Cube']];
  const DONE = 'apprendre-plus-import-ok';

  function page(root) {
    const mine = summary(readLocal());
    root.innerHTML = `<div class="breadcrumb"><a href="#/">Accueil</a> › Sauvegarde</div>
      <div class="course-head"><div class="icon">💾</div><div><h1>Sauvegarder et transférer</h1><p>Retrouve ta progression sur un autre appareil, ou garde-la en lieu sûr. Rien n'est envoyé sur Internet : c'est toi qui transportes le fichier ou le code.</p></div></div>
      <div class="bk-done"></div>
      <section class="bk-card"><h2>1. Sur l'appareil où est ta progression</h2>
        <p>Cet appareil contient <strong>${mine.lessons} leçon${mine.lessons > 1 ? 's' : ''} terminée${mine.lessons > 1 ? 's' : ''}</strong> et <strong>${mine.badges} badge${mine.badges > 1 ? 's' : ''}</strong>.</p>
        <div class="bk-actions"><button class="btn primary" data-a="share" hidden>📤 Envoyer le fichier</button><button class="btn" data-a="file">⬇️ Télécharger le fichier</button><button class="btn" data-a="copy" disabled>📋 Copier le code</button></div>
        <div class="bk-msg" data-m="out" role="status"></div>
        <textarea class="bk-code" readonly hidden aria-label="Code de sauvegarde"></textarea>
        <p class="bk-note">Envoie-toi ensuite le fichier ou le code : par e-mail, message, clé USB ou service de stockage en ligne.</p></section>
      <section class="bk-card"><h2>2. Sur l'autre appareil</h2>
        <p>Ouvre cette même page, puis choisis le fichier ou colle le code.</p>
        <label class="btn bk-pick">📂 Choisir le fichier<input type="file" class="bk-file"></label>
        <textarea class="bk-in" rows="3" placeholder="… ou colle ici le code qui commence par APPRENDRE1:" aria-label="Code à importer" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
        <div class="bk-actions"><button class="btn primary" data-a="read">Lire le code</button></div>
        <div class="bk-msg" data-m="in" role="status"></div><div class="bk-preview"></div></section>
      <div class="callout info"><div class="callout-title">ℹ️ Bon à savoir</div><ul>
        <li>Les deux progressions sont <strong>réunies</strong>, jamais remplacées. Pour que les deux appareils soient identiques, refais le transfert dans l'autre sens.</li>
        <li>Ce n'est pas automatique : recommence quand tu veux mettre l'autre appareil à jour.</li>
        <li>Sur iPhone, l'appli de l'écran d'accueil et le site dans Safari ont chacun leur progression : importe la sauvegarde dans celui que tu utilises.</li></ul></div>`;
    const q = s => root.querySelector(s);
    const say = (m, text, cls) => { const el = q(`[data-m="${m}"]`); el.textContent = text; el.className = 'bk-msg ' + (text ? 'board-status ' + (cls || 'info') : ''); };

    let ok = null;
    try { ok = sessionStorage.getItem(DONE); sessionStorage.removeItem(DONE); } catch (e) { /* rien */ }
    if (ok) q('.bk-done').appendChild(h('<div class="board-status ok">✅ C\'est fait ! Les deux progressions sont réunies sur cet appareil.</div>'));

    // --- Exporter --- (préparé à l'avance : le partage et la copie doivent partir aussitôt après le clic)
    const json = exportJSON(), d = new Date(), two = n => String(n).padStart(2, '0');
    const name = `apprendre-plus-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.txt`;
    let file = null, code = '';
    try { file = new File([json], name, { type: 'text/plain' }); } catch (e) { /* vieux navigateur */ }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) q('[data-a="share"]').hidden = false;
    q('[data-a="share"]').onclick = async () => {
      try { await navigator.share({ files: [file], title: 'Ma progression Apprendre+' }); say('out', '✅ Fichier envoyé.', 'ok'); }
      catch (e) { if (e.name !== 'AbortError') say('out', 'L\'envoi n\'a pas marché : utilise « Télécharger » ou « Copier le code ».', 'ko'); }
    };
    q('[data-a="file"]').onclick = () => {
      const url = URL.createObjectURL(new Blob([json], { type: 'text/plain' })), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      say('out', `Fichier « ${name} » créé : regarde dans tes téléchargements.`, 'ok');
    };
    encode(json).catch(() => json).then(c => { code = c; q('.bk-code').value = c; q('[data-a="copy"]').disabled = false; });
    q('[data-a="copy"]').onclick = async () => {
      try { await navigator.clipboard.writeText(code); say('out', '✅ Code copié. Colle-le dans un message ou un e-mail pour toi.', 'ok'); }
      catch (e) { const t = q('.bk-code'); t.hidden = false; t.focus(); t.select(); say('out', 'Sélectionne tout le code ci-dessous et copie-le.', 'info'); }
    };

    // --- Importer ---
    async function read(getText) {
      q('.bk-preview').innerHTML = ''; say('in', '');
      try {
        const x = await decode(await getText()), merged = mergeAll(readLocal(), x.data);
        const a = summary(readLocal()), b = summary(x.data), c = summary(merged);
        const when = x.date ? ` du ${x.date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} à ${x.date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : '';
        const box = h(`<div><p>Sauvegarde${when} :</p><div class="table-wrap"><table><thead><tr><th></th><th>Cet appareil</th><th>Sauvegarde</th><th>Réunis</th></tr></thead><tbody>${ROWS.filter(([k]) => c[k]).map(([k, l]) => `<tr><td>${l}</td><td>${a[k]}</td><td>${b[k]}</td><td><strong>${c[k]}</strong></td></tr>`).join('') || '<tr><td colspan="4">Cette sauvegarde est vide.</td></tr>'}</tbody></table></div>
          <div class="bk-actions"><button class="btn success">✓ Réunir sur cet appareil</button><button class="btn">Annuler</button></div></div>`);
        const [yes, no] = box.querySelectorAll('button');
        yes.onclick = () => {
          try { writeLocal(mergeAll(readLocal(), x.data)); } catch (e) { say('in', e.message, 'ko'); return; }
          try { sessionStorage.setItem(DONE, '1'); } catch (e) { /* rien */ }
          location.reload(); // tout le site relit la nouvelle progression
        };
        no.onclick = () => { q('.bk-preview').innerHTML = ''; };
        q('.bk-preview').appendChild(box);
      } catch (e) { say('in', e.message, 'ko'); }
    }
    q('[data-a="read"]').onclick = () => read(async () => q('.bk-in').value);
    q('.bk-file').onchange = e => {
      const f = e.target.files[0]; e.target.value = '';
      if (f) read(async () => { if (f.size > MAX) throw new Error('Ce fichier est trop gros pour être une sauvegarde Apprendre+.'); return f.text(); });
    };
  }

  window.Backup = { page, _: { PARTS, readLocal, mergeAll, writeLocal, exportJSON, encode, decode, summary } };
})();

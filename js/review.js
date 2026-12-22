/*
 * Révision du jour : 10 questions tirées des leçons terminées, avec répétition espacée, et série de jours.
 *
 * Chaque question a un niveau (0 à 5). Bonne réponse : elle revient plus tard (3, 7, 16, 35 puis 90 jours).
 * Erreur : elle est reposée en fin de séance et revient dès le lendemain.
 * Les questions viennent des quiz, des cartes mémoire et des exercices (kanas, accords, calculs, morse…).
 */
(function () {
  const STORE = 'apprendre-plus-revision-v1';
  const DELAYS = [1, 3, 7, 16, 35, 90];
  const SIZE = 10;
  const MAX_DUE = 7; // au-delà, on garde de la place pour des questions nouvelles

  // ======================= OUTILS =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
  const hash = s => { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x * 33) ^ s.charCodeAt(i)) >>> 0; return x.toString(36); };
  // Numéro du jour, à l'heure locale (insensible aux changements d'heure)
  const dayOf = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  let clock = () => new Date();
  const today = () => dayOf(clock());

  // ======================= MÉMOIRE =======================
  const empty = () => ({ items: {}, session: null, streak: { last: 0, count: 0, best: 0 }, days: [], reviewDay: 0, sessions: 0, perfect: 0, right: 0 });
  let state = null;
  function load() {
    if (state) return state;
    try {
      const old = JSON.parse(localStorage.getItem(STORE));
      state = Object.assign(empty(), old);
      // première version : la série ne venait que des révisions
      if (old && old.reviewDay === undefined) { state.reviewDay = state.streak.last; state.sessions = state.days.length; }
    } catch (e) { state = empty(); }
    return state;
  }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* stockage indisponible */ } };
  function reset() { state = empty(); save(); }

  // ======================= QUESTIONS =======================
  // Réponse + 3 mauvaises réponses différentes, prises dans une liste
  function choices(good, others) {
    const bad = shuffle([...new Set(others)].filter(x => x !== good)).slice(0, 3);
    return { options: [good].concat(bad), answer: 0 };
  }
  function mathChoices(a) {
    const fmt = window.Mental.fmt, dec = (String(a).split('.')[1] || '').length, u = Math.pow(10, -dec);
    const near = [a + u, a - u, a + 2 * u, a + 10 * u, a - 10 * u].concat(dec ? [a * 10, a + 1] : []).filter(x => x > 0);
    return choices(fmt(a), near.map(fmt));
  }
  const big = (cls, x) => `<div class="rv-big ${cls}">${x}</div>`;

  // Questions tirées d'un exercice : [{ key, make() → { q, options, answer, explain } }]
  const FROM_DRILL = {
    mathdrill(b) {
      if (b.mode === 'sprint') return [];
      const name = (b.gens || [b.gen]).join('+');
      return [0, 1, 2].map(i => ({ key: `calc:${name}:${i}`, make() {
        const p = window.Mental.generate(b);
        return Object.assign({ q: 'Calcule de tête :' + big('', p.q.includes('?') ? p.q : p.q + ' = ?'), explain: p.how.join('<br>') }, mathChoices(p.a));
      } }));
    },
    kanadrill(b) {
      const J = window.Japanese, cells = J.cellsOf(b);
      return cells.map(c => {
        const s = b.script === 'kata' ? J.toKata(c[0]) : c[0];
        return { key: 'kana:' + s, make: () => Object.assign({ q: 'Comment se lit ce signe ?' + big('jp-main', s), explain: `${s} se lit <strong>${c[1]}</strong>.` }, choices(c[1], cells.map(x => x[1]))) };
      });
    },
    vocabdrill(b) {
      return b.words.map(w => {
        const s = w.k || w.jp, r = w.r || window.Japanese.toRomaji(w.jp);
        return { key: 'mot:' + s, make: () => Object.assign({ q: 'Que veut dire ce mot japonais ?' + big('jp-main', s), explain: `${s} (${r}) = <strong>${w.fr}</strong>` }, choices(w.fr, b.words.map(x => x.fr))) };
      });
    },
    morse(b) {
      if (b.words || !b.chars) return [];
      const M = window.Morse, pool = [...b.chars];
      return pool.map(ch => ({ key: 'morse:' + ch, make: () => Object.assign({ q: 'Quel caractère correspond à ce code morse ?' + big('rv-mono', [...M.CODE[ch]].map(s => (s === '.' ? '•' : '−')).join(' ')), explain: `C'est la réponse <strong>${ch}</strong>.` }, choices(ch, pool)) }));
    },
    natodrill(b) {
      if (b.mode === 'spell') return [];
      const N = window.Morse.NATO, letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
      // le mot commence par sa lettre : on demande donc le mot, avec des pièges de même initiale
      const TRAPS = { A: 'Alice Ambre', B: 'Bernard Bingo', C: 'Canada César', D: 'Denver Domino', E: 'Europe Eagle', F: 'France Falcon', G: 'Gamma George', H: 'Henri Harry', I: 'Irlande Igloo', J: 'Jupiter Jackson', K: 'Karaté King', L: 'London Lion', M: 'Maria Metro', N: 'Norway Nelson', O: 'Omega Orange', P: 'Paris Peter', Q: 'Queen Quartz', R: 'Radio Robert', S: 'Sugar Samba', T: 'Tokyo Tiger', U: 'Union Ulysse', V: 'Victoire Viking', W: 'William Washington', X: 'Xylo Xenon', Y: 'York Yoga', Z: 'Zebra Zurich' };
      return letters.map(c => ({ key: 'nato:' + c, make: () => Object.assign({ q: `Quel est le mot de l'alphabet radio pour la lettre <strong>${c}</strong> ?`, explain: '' }, choices(N[c], TRAPS[c].split(' '))) }));
    },
    guitardrill(b) {
      if (b.mode === 'ear') return [];
      const G = window.Guitar;
      return b.chords.map(c => ({ key: 'accord:' + c, make: () => Object.assign({ q: 'Quel est cet accord de guitare ?' + big('rv-chord', G.chordSVG(c, { hideName: true })), explain: `${G.pretty(c)} : ${G.chordFr(c)}` }, choices(G.pretty(c), b.chords.map(G.pretty))) }));
    },
    guitarfretdrill(b) {
      const G = window.Guitar, NAT = [0, 2, 4, 5, 7, 9, 11], out = [];
      (b.strings || []).forEach(s => { for (let f = 1; f <= 12; f++) { const m = G.midiOf(s, f); if (NAT.includes(m % 12)) out.push({ s, f, m }); } });
      return out.map(p => ({ key: `manche:${p.s}.${p.f}`, make: () => Object.assign({ q: `Guitare : quelle note joue-t-on sur la corde ${p.s}, case ${p.f} ?`, explain: '' }, choices(G.noteName(p.m), NAT.map(x => G.noteName(x)))) }));
    },
    pianochorddrill(b) {
      const P = window.Piano, M = window.Music, names = c => P.chordInfo(c).notes.map(M.nameFr).join(' – ');
      return b.chords.filter(c => !c.inv).map(c => {
        const i = P.chordInfo(c), root = c.root, q = c.q || 'maj';
        // pièges : même fondamentale avec une autre couleur, et autres accords de la leçon
        const same = (q.includes('7') ? ['maj7', 'dom7', 'min7'] : ['maj', 'min', 'dim', 'aug']).map(x => names({ root, q: x }));
        return { key: `piano:${root}${q}`, make: () => Object.assign({ q: `Quelles notes composent l'accord <strong>${i.en}</strong> (${i.fr}) ?`, explain: '' }, choices(names({ root, q }), same.concat(b.chords.filter(x => x.root !== root).map(x => names({ root: x.root, q: x.q })).slice(0, 2)))) };
      });
    },
    staff(clef, notes) {
      const M = window.Music, all = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
      return notes.map(n => ({ key: `portee:${clef}:${n}`, make: () => Object.assign({ q: `Quelle est cette note (clé de ${clef === 'bass' ? 'fa' : 'sol'}) ?` + `<div class="rv-paper">${M.staffSVG({ clef, items: [{ notes: [M.parse(n)], filled: true }], minWidth: 170 })}</div>`, explain: '' }, choices(M.nameFr(M.parse(n)), all)) }));
    },
    notedrill(b) {
      if (b.accidentals) return [];
      const L = 'CDEFGAB', idx = s => L.indexOf(s[0]) + 7 * Number(s[1]), out = [];
      for (let i = idx(b.from || 'C4'); i <= idx(b.to || 'A5'); i++) out.push(L[i % 7] + Math.floor(i / 7));
      return FROM_DRILL.staff(b.clef || 'treble', out);
    },
    pianoread(b) { return b.items.flatMap(i => FROM_DRILL.staff(i.clef, i.notes.split(' '))); }
  };
  FROM_DRILL.morseread = FROM_DRILL.morsewrite = FROM_DRILL.morselisten = FROM_DRILL.morse;

  function lessonItems(course, lesson) {
    const out = [], base = course.id + '/';
    lesson.blocks.forEach(b => {
      if (b.type === 'quiz') b.questions.forEach(q => out.push({ id: `${base}${lesson.id}/q${hash(q.q)}`, make: () => q }));
      else if (b.type === 'flashcards') b.cards.forEach(c => out.push({ id: `${base}${lesson.id}/c${hash(c.front)}`, make: () => ({ front: c.front, back: c.back }) }));
      else if (b.type !== 'staff' && b.type !== 'morse' && FROM_DRILL[b.type]) FROM_DRILL[b.type](b).forEach(x => out.push({ id: base + x.key, make: x.make }));
    });
    return out.map(x => Object.assign(x, { course, lesson }));
  }
  // Toutes les questions des leçons terminées : Map id → question
  function pool(isDone) {
    const map = new Map();
    (window.COURSES || []).forEach(c => c.lessons.forEach(l => {
      if (isDone(c.id, l.id)) lessonItems(c, l).forEach(x => { if (!map.has(x.id)) map.set(x.id, x); });
    }));
    return map;
  }

  // ======================= SÉANCE =======================
  // Prend les questions en alternant les leçons, pour varier les thèmes
  function alternate(items, n) {
    const groups = {};
    shuffle(items.slice()).forEach(x => { const k = x.course.id; (groups[k] = groups[k] || []).push(x); });
    const lists = shuffle(Object.values(groups)), out = [];
    while (out.length < n && lists.some(l => l.length)) lists.forEach(l => { if (l.length && out.length < n) out.push(l.shift()); });
    return out;
  }
  function buildSession(map) {
    const s = load(), t = today(), all = [...map.values()];
    const due = all.filter(x => s.items[x.id] && s.items[x.id][1] <= t).sort((a, b) => s.items[a.id][1] - s.items[b.id][1]);
    const fresh = all.filter(x => !s.items[x.id]);
    let pick = due.slice(0, fresh.length ? Math.max(MAX_DUE, SIZE - fresh.length) : SIZE);
    pick = pick.concat(alternate(fresh, SIZE - pick.length));
    // Pas assez de questions prévues : on complète avec les prochaines
    if (pick.length < SIZE) pick = pick.concat(all.filter(x => !pick.includes(x)).sort((a, b) => s.items[a.id][1] - s.items[b.id][1]).slice(0, SIZE - pick.length));
    s.session = { day: t, queue: alternate(pick, SIZE).map(x => x.id), i: 0, ok: 0, total: pick.length, missed: [], done: false };
    save();
    return s.session;
  }
  function currentSession(map) {
    const ses = load().session;
    if (!ses || ses.day !== today()) return null;
    // une leçon a pu être « démarquée » entre-temps
    if (!ses.done && ses.queue.slice(ses.i).some(id => !map.has(id))) return null;
    return ses;
  }
  // Enregistre une réponse ; ne compte que le premier essai de la séance
  function answer(id, good) {
    const s = load(), ses = s.session, t = today(), old = s.items[id], first = ses.i < ses.total;
    if (first) {
      if (!good) s.items[id] = [0, t + DELAYS[0]];
      else if (!old || old[1] <= t) { const box = Math.min(old ? old[0] + 1 : 1, DELAYS.length - 1); s.items[id] = [box, t + DELAYS[box]]; }
      if (good) { ses.ok++; s.right++; } else ses.missed.push(id);
    }
    if (!good) ses.queue.push(id);
    ses.i++;
    if (ses.i >= ses.queue.length) finish();
    save();
  }
  function finish() {
    const s = load();
    s.session.done = true; s.reviewDay = today(); s.sessions++;
    if (s.session.total === SIZE && s.session.ok === SIZE) s.perfect++;
    activity();
  }
  // Journée comptée dans la série : une révision finie ou une leçon terminée
  function activity() {
    const s = load(), t = today(), k = s.streak;
    if (k.last !== t) {
      k.count = k.last === t - 1 ? k.count + 1 : 1;
      k.last = t; k.best = Math.max(k.best, k.count);
      s.days = s.days.concat(t).slice(-60);
    }
    save();
  }
  // Série en cours : perdue si la journée d'hier a été manquée
  function streak() {
    const k = load().streak, t = today();
    return { count: k.last >= t - 1 ? k.count : 0, best: k.best, active: k.last === t, doneToday: load().reviewDay === t };
  }

  // ======================= AFFICHAGE =======================
  function weekHTML() {
    const days = load().days, t = today(), names = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
    let out = '';
    for (let d = t - 6; d <= t; d++) {
      const on = days.includes(d), name = names[new Date(d * 864e5).getUTCDay()];
      out += `<div class="rv-day ${on ? 'on' : ''} ${d === t ? 'today' : ''}"><span>${on ? '✓' : ''}</span><small>${name}</small></div>`;
    }
    return `<div class="rv-week" aria-label="Sept derniers jours">${out}</div>`;
  }

  // Encadré de la page d'accueil
  function homeCard(isDone) {
    const map = pool(isDone), k = streak(), ses = currentSession(map);
    let text, go;
    if (!map.size) { text = 'Termine une première leçon : ses questions reviendront ici au bon moment, pour ne plus les oublier.'; go = 'Découvrir →'; }
    else if (k.doneToday) { text = `Révision du jour faite, bravo ! À demain pour continuer ta série.`; go = 'Revoir →'; }
    else if (ses && ses.i) { text = `Séance commencée : il te reste ${plural(ses.queue.length - ses.i, 'question')}.`; go = 'Reprendre →'; }
    else { text = `${plural(Math.min(SIZE, map.size), 'question')} sur ce que tu as déjà appris, environ 3 minutes.${k.count && !k.active ? ' Ne casse pas ta série !' : ''}`; go = 'Commencer →'; }
    return `<a class="op-banner rv-home ${k.doneToday ? 'done' : ''}" href="#/revision">
      <span class="icon">${k.doneToday ? '✅' : '🔁'}</span>
      <span><strong>Révision du jour</strong><br><span class="s">${text}</span></span>
      <span class="go">${go}</span></a>`;
  }
  const pending = isDone => !streak().doneToday && pool(isDone).size > 0;

  function page(root, isDone, onFinish) {
    const map = pool(isDone);
    root.innerHTML = `<div class="breadcrumb"><a href="#/">Accueil</a> › Révision du jour</div>
      <div class="course-head"><div class="icon">🔁</div><div><h1>Révision du jour</h1><p>Dix questions sur tes leçons terminées. Celles que tu sais reviennent de moins en moins souvent, celles que tu rates reviennent vite.</p></div></div>
      <div class="rv-top"></div><div class="rv-main"></div>`;
    const top = root.querySelector('.rv-top'), main = root.querySelector('.rv-main');
    function drawTop() {
      const k = streak();
      top.innerHTML = `<div class="rv-streak"><div class="rv-count">🔥 ${k.count}</div><div><strong>${k.count > 1 ? 'jours d\'affilée' : 'jour d\'affilée'}</strong><small>Record : ${plural(k.best, 'jour')} · une révision ou une leçon terminée par jour</small></div></div>${weekHTML()}`;
    }
    drawTop();
    if (!map.size) {
      main.appendChild(h(`<div class="rv-card"><h2>Rien à réviser pour l'instant</h2><p>Termine une leçon (en réussissant son quiz ou un exercice, ou avec le bouton « Marquer comme terminée ») et reviens ici.</p><a class="btn primary" href="#/">Choisir une leçon</a></div>`));
      return;
    }

    function run() {
      let ses = currentSession(map);
      if (!ses) ses = buildSession(map);
      if (ses.done) return summary(ses);
      const item = map.get(ses.queue[ses.i]), q = item.make(), retry = ses.i >= ses.total;
      const card = h(`<div class="rv-card" style="--course:${item.course.color}">
        <div class="rv-head"><span>${item.course.icon} ${item.course.title} · ${item.lesson.title}</span><span>${retry ? '↺ À retenter' : `${ses.i + 1}/${ses.total}`}</span></div>
        <div class="progress"><span style="width:${Math.min(100, ses.i / ses.queue.length * 100)}%"></span></div>
        <div class="rv-q"></div><div class="options"></div><div class="rv-foot" aria-live="polite"></div></div>`);
      const opts = card.querySelector('.options'), foot = card.querySelector('.rv-foot');
      function done(good, text) {
        answer(item.id, good); drawTop();
        if (load().session.done && onFinish) onFinish();
        foot.innerHTML = `<div class="board-status ${good ? 'ok' : 'ko'}">${text}</div>`;
        const row = h(`<div class="rv-actions"><button class="btn primary">${load().session.done ? 'Voir le résultat' : 'Continuer →'}</button>${good ? '' : `<a class="btn" href="#/${item.course.id}/${item.lesson.id}">Relire la leçon</a>`}</div>`);
        row.querySelector('button').onclick = run;
        foot.appendChild(row);
        row.querySelector('button').focus({ preventScroll: true });
      }
      if (q.front) {
        card.querySelector('.rv-q').innerHTML = q.front;
        const show = h('<button class="btn primary">Voir la réponse</button>');
        show.onclick = () => {
          opts.innerHTML = '';
          foot.innerHTML = `<div class="rv-back">${q.back}</div><p class="rv-ask">Tu avais la bonne réponse ?</p>`;
          const row = h('<div class="rv-actions"><button class="btn success">✓ Je savais</button><button class="btn">✗ Pas encore</button></div>');
          const [yes, no] = row.querySelectorAll('button');
          yes.onclick = () => done(true, `✅ ${q.back}`);
          no.onclick = () => done(false, `À retenir : ${q.back}`);
          foot.appendChild(row);
        };
        opts.appendChild(show);
      } else {
        card.querySelector('.rv-q').innerHTML = q.q;
        const good = q.options[q.answer];
        shuffle(q.options.slice()).forEach(o => {
          const btn = h(`<button class="opt">${o}</button>`);
          btn.dataset.good = o === good ? '1' : '';
          btn.onclick = () => {
            opts.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.good) x.classList.add('correct'); });
            if (o !== good) btn.classList.add('wrong');
            done(o === good, (o === good ? '✅ Bonne réponse !' : `❌ La bonne réponse était : <strong>${good}</strong>`) + (q.explain ? `<div class="rv-explain">${q.explain}</div>` : ''));
          };
          opts.appendChild(btn);
        });
      }
      main.replaceChildren(card);
    }

    function summary(ses) {
      const s = load(), t = today(), k = streak(), pct = Math.round(ses.ok / ses.total * 100);
      const known = [...map.keys()].filter(id => s.items[id] && s.items[id][0] >= 3).length;
      const tomorrow = [...map.keys()].filter(id => s.items[id] && s.items[id][1] <= t + 1).length;
      const lessons = [...new Set(ses.missed.filter(id => map.has(id)).map(id => map.get(id)))].reduce((m, x) => m.set(x.course.id + '/' + x.lesson.id, x), new Map());
      const card = h(`<div class="rv-card rv-end">
        <div class="rv-emoji">${pct >= 80 ? '🎉' : '💪'}</div>
        <h2>${ses.ok}/${ses.total} du premier coup</h2>
        <p>${k.count > 1 ? `🔥 ${k.count} jours d'affilée !` : '🔥 Premier jour de ta série : reviens demain pour la continuer.'}</p>
        <div class="rv-stats"><div><strong>${map.size}</strong><small>questions débloquées</small></div><div><strong>${known}</strong><small>bien ancrées</small></div><div><strong>${tomorrow}</strong><small>à revoir demain</small></div></div>
        ${lessons.size ? `<h3>À relire</h3><div class="rv-links">${[...lessons.values()].map(x => `<a class="btn small" href="#/${x.course.id}/${x.lesson.id}">${x.course.icon} ${x.lesson.title}</a>`).join('')}</div>` : ''}
        <div class="rv-actions"><button class="btn">↺ Encore 10 questions</button><a class="btn primary" href="#/">Retour à l'accueil</a></div></div>`);
      card.querySelector('button').onclick = () => { buildSession(map); run(); };
      main.replaceChildren(card);
    }
    run();
  }

  window.Review = {
    page, homeCard, pending, reset, shuffle, activity, today, streak,
    // chiffres pour les badges
    stats() { const s = load(); return { best: s.streak.best, sessions: s.sessions, perfect: s.perfect, right: s.right, known: Object.values(s.items).filter(x => x[0] >= 3).length }; },
    // pour les tests
    _: { pool, buildSession, currentSession, answer, streak, load, lessonItems, setClock: f => { clock = f; } }
  };
})();

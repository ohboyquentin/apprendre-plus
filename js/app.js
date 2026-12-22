/*
 * Apprendre+ — application monopage (routeur par hash, rendu des leçons, progression).
 * Routes : #/  |  #/<cours>  |  #/<cours>/<leçon>
 */
(function () {
  const COURSES = window.COURSES || [];
  const app = document.getElementById('app');
  const STORE = 'apprendre-plus-progress-v1';
  const LEVEL_CLASS = ['lvl-1', 'lvl-2', 'lvl-3', 'lvl-4'];

  // ---------- Progression ----------
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { progress = {}; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch (e) { /* stockage indisponible */ } };
  const isDone = (c, l) => !!(progress[c] && progress[c][l]);
  function setDone(c, l, v) {
    progress[c] = progress[c] || {};
    if (v) progress[c][l] = true; else delete progress[c][l];
    save();
    if (v) { window.Review.activity(); window.Badges.check(isDone); }
  }
  function courseStats(course) {
    const total = course.lessons.length;
    const done = course.lessons.filter(l => isDone(course.id, l.id)).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  // ---------- Utilitaires ----------
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const findCourse = id => COURSES.find(c => c.id === id);
  const progressBar = (pct) => `<div class="progress"><span style="width:${pct}%"></span></div>`;

  const doneFn = (c, l) => isDone(c, l);
  function renderNav(activeId) {
    const nav = document.getElementById('topnav');
    nav.innerHTML = `<a href="#/" class="${activeId ? '' : 'active'}">Accueil</a>` +
      `<a href="#/revision" class="${activeId === 'revision' ? 'active' : ''}">🔁 Révision${window.Review.pending(doneFn) ? '<span class="rv-dot" title="À faire aujourd\'hui"></span>' : ''}</a>` +
      `<a href="#/badges" class="${activeId === 'badges' ? 'active' : ''}">🏅 Badges</a>` +
      COURSES.map(c => `<a href="#/${c.id}" class="${c.id === activeId ? 'active' : ''}">${c.icon} ${c.title}</a>`).join('');
    // Sur mobile, la ligne défile : on montre la catégorie active
    const act = nav.querySelector('a.active');
    if (act && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = act.offsetLeft - nav.clientWidth / 2 + act.offsetWidth / 2;
  }

  // ---------- Pages ----------
  function homePage() {
    renderNav(null);
    document.documentElement.style.setProperty('--course', '#6ea8ff');
    const cards = COURSES.map(c => {
      const s = courseStats(c);
      return `
        <a class="course-card" href="#/${c.id}" style="--course:${c.color}">
          <div class="icon">${c.icon}</div>
          <h2>${c.title}</h2>
          <p>${c.tagline}</p>
          <div class="meta"><span>📚 ${c.lessons.length} leçons</span><span>🎯 ${c.levels.length} niveaux</span></div>
          ${progressBar(s.pct)}
          <div class="progress-label">${s.done}/${s.total} leçons terminées (${s.pct} %)</div>
        </a>`;
    }).join('');
    app.innerHTML = `
      <section class="hero">
        <h1>Apprends tout, <span class="accent">des bases au top niveau</span></h1>
        <p>Des parcours progressifs, des exercices interactifs et des quiz pour progresser à ton rythme.</p>
      </section>
      ${window.Review.homeCard(doneFn)}
      ${window.Badges.homeCard(doneFn)}
      <div class="grid">
        ${cards}
        <div class="course-card soon"><div class="icon">✨</div><h2>Bientôt…</h2><p>De nouveaux thèmes arrivent. Chaque thème est un simple fichier dans <code>js/courses/</code>.</p></div>
      </div>`;
  }

  function reviewPage() {
    renderNav('revision');
    document.documentElement.style.setProperty('--course', '#6ea8ff');
    window.Review.page(app, doneFn, () => { renderNav('revision'); window.Badges.check(isDone); });
  }
  function backupPage() {
    renderNav('sauvegarde');
    document.documentElement.style.setProperty('--course', '#6ea8ff');
    window.Backup.page(app);
  }
  function badgesPage() {
    renderNav('badges');
    document.documentElement.style.setProperty('--course', '#ffc857');
    window.Badges.page(app, doneFn);
  }

  function coursePage(course) {
    renderNav(course.id);
    document.documentElement.style.setProperty('--course', course.color);
    const s = courseStats(course);
    let n = 0;
    const levels = course.levels.map((lv, i) => {
      const lessons = course.lessons.filter(l => l.level === lv.id);
      const doneCount = lessons.filter(l => isDone(course.id, l.id)).length;
      const items = lessons.map(l => {
        n++;
        const done = isDone(course.id, l.id);
        return `
          <a class="lesson-item ${done ? 'done' : ''}" href="#/${course.id}/${l.id}">
            <span class="lesson-num">${done ? '✓' : n}</span>
            <span><div class="t">${l.title}</div><div class="s">${l.summary}</div></span>
            <span class="d">⏱ ${l.duration}</span>
          </a>`;
      }).join('');
      return `
        <section class="level">
          <div class="level-head">
            <h2 class="${LEVEL_CLASS[i] || ''}">${lv.icon || ''} ${lv.title}</h2>
            <span class="badge">${doneCount}/${lessons.length} terminées</span>
          </div>
          <p class="level-desc">${lv.description}</p>
          <div class="lesson-list">${items}</div>
        </section>`;
    }).join('');

    app.innerHTML = `
      <div class="breadcrumb"><a href="#/">Accueil</a> › ${course.title}</div>
      <div class="course-head">
        <div class="icon">${course.icon}</div>
        <div><h1>${course.title}</h1><p>${course.description}</p></div>
      </div>
      <div class="course-progress">${progressBar(s.pct)}<div class="progress-label">${s.done}/${s.total} leçons terminées (${s.pct} %)</div></div>
      ${course.id === 'echecs' && window.OPENINGS ? `
        <a class="op-banner" href="#/${course.id}/ouvertures">
          <span class="icon">📖</span>
          <span><strong>Bibliothèque des ouvertures</strong><br><span class="s">${window.OPENINGS.length} ouvertures : Italienne, Sicilienne, Gambit Dame, Est-Indienne, Londres… avec lecteur coup par coup et entraînement.</span></span>
          <span class="go">Explorer →</span>
        </a>` : ''}
      ${course.banner ? `
        <a class="op-banner" href="${course.banner.href}">
          <span class="icon">${course.banner.icon}</span>
          <span><strong>${course.banner.title}</strong><br><span class="s">${course.banner.text}</span></span>
          <span class="go">Ouvrir →</span>
        </a>` : ''}
      ${levels}`;
  }

  function lessonPage(course, lesson) {
    renderNav(course.id);
    document.documentElement.style.setProperty('--course', course.color);
    const idx = course.lessons.indexOf(lesson);
    const prev = course.lessons[idx - 1], next = course.lessons[idx + 1];
    const lvIndex = course.levels.findIndex(l => l.id === lesson.level);
    const level = course.levels[lvIndex];

    app.innerHTML = `
      <div class="breadcrumb"><a href="#/">Accueil</a> › <a href="#/${course.id}">${course.title}</a> › ${lesson.title}</div>
      <div class="lesson-layout">
        <header class="lesson-header">
          <span class="badge ${LEVEL_CLASS[lvIndex] || ''}">${level ? level.title : ''}</span>
          <span class="badge">⏱ ${lesson.duration}</span>
          <span class="badge">Leçon ${idx + 1}/${course.lessons.length}</span>
          <h1>${lesson.title}</h1>
          <p class="summary">${lesson.summary}</p>
        </header>
        <div class="lesson-body"></div>
      </div>`;

    const body = app.querySelector('.lesson-body');
    const markDone = () => { setDone(course.id, lesson.id, true); updateCompleteBox(); };
    lesson.blocks.forEach(b => body.appendChild(renderBlock(b, markDone)));

    const box = h(`<div class="complete-box"><p></p><button class="btn"></button></div>`);
    body.appendChild(box);
    function updateCompleteBox() {
      const done = isDone(course.id, lesson.id);
      box.querySelector('p').textContent = done ? '✅ Leçon terminée. Tu peux passer à la suite !' : 'Tu as tout compris ? Réussis le quiz ou marque la leçon comme terminée.';
      const btn = box.querySelector('button');
      btn.className = 'btn ' + (done ? '' : 'success');
      btn.textContent = done ? 'Marquer comme non terminée' : '✓ Marquer comme terminée';
      btn.onclick = () => { setDone(course.id, lesson.id, !done); updateCompleteBox(); };
    }
    updateCompleteBox();

    body.appendChild(h(`
      <nav class="lesson-nav">
        ${prev ? `<a class="btn" href="#/${course.id}/${prev.id}">← ${prev.title}</a>` : `<a class="btn" href="#/${course.id}">← Sommaire</a>`}
        ${next ? `<a class="btn primary" href="#/${course.id}/${next.id}">${next.title} →</a>` : `<a class="btn primary" href="#/${course.id}">🏁 Retour au sommaire</a>`}
      </nav>`));
  }

  // ---------- Blocs de contenu ----------
  function renderBlock(b, markDone) {
    switch (b.type) {
      case 'text': return h(`<div class="prose">${b.html}</div>`);
      case 'callout': {
        const icons = { tip: '💡', warn: '⚠️', key: '🔑', info: 'ℹ️' };
        return h(`<div class="callout ${b.variant || 'info'}"><div class="callout-title">${icons[b.variant] || 'ℹ️'} ${b.title || ''}</div>${b.html}</div>`);
      }
      case 'table': return h(`<div class="table-wrap"><table>
          <thead><tr>${b.headers.map(x => `<th>${x}</th>`).join('')}</tr></thead>
          <tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`);
      case 'board': return window.ChessBoard.createStatic(b);
      case 'puzzle': return window.ChessBoard.createPuzzle(b);
      case 'quiz': return renderQuiz(b, markDone);
      case 'flashcards': return renderFlashcards(b);
      case 'cube': return window.Cube.createStatic(b);
      case 'cubealg': return window.Cube.createAlgViewer(b).el;
      case 'algtable': return window.Cube.createAlgTable(b);
      case 'cubeplay': return window.Cube.createPlay(b);
      case 'cubesim': return window.Cube.createSim();
      case 'cubetimer': return window.Cube.createTimer();
      case 'notes': return window.Music.createNotes(b);
      case 'scale': return window.Music.createScale(b);
      case 'chord': return window.Music.createChord(b);
      case 'chordlist': return window.Music.createChordList(b);
      case 'progression': return window.Music.createProgression(b);
      case 'rhythm': return window.Music.createRhythm(b);
      case 'metronome': return window.Music.createMetronome();
      case 'notedrill': return window.Music.createNoteDrill(b, markDone);
      case 'keydrill': return window.Music.createKeyDrill(b, markDone);
      case 'eardrill': return window.Music.createEarDrill(b, markDone);
      case 'keysigdrill': return window.Music.createKeySigDrill(b, markDone);
      case 'cards': return window.Poker.createCards(b);
      case 'ranking': return window.Poker.createRanking();
      case 'rangechart': return window.Poker.createRangeChart(b);
      case 'equity': return window.Poker.createEquity(b);
      case 'handnamedrill': return window.Poker.createHandNameDrill(b, markDone);
      case 'showdowndrill': return window.Poker.createShowdownDrill(b, markDone);
      case 'outsdrill': return window.Poker.createOutsDrill(b, markDone);
      case 'potoddsdrill': return window.Poker.createPotOddsDrill(b, markDone);
      case 'preflopdrill': return window.Poker.createPreflopDrill(b, markDone);
      case 'goboard': return window.Go.createBoard(b);
      case 'gosequence': return window.Go.createSequence(b);
      case 'goproblem': return window.Go.createProblem(b, markDone);
      case 'goplay': return window.Go.createGame(b);
      case 'morsetable': return window.Morse.createTable(b);
      case 'natotable': return window.Morse.createNatoTable(b);
      case 'morsetrans': return window.Morse.createTranslator(b);
      case 'morsetiming': return window.Morse.createTimingBar(b);
      case 'morsekey': return window.Morse.createKey(b);
      case 'morseread': return window.Morse.createReadDrill(b, markDone);
      case 'morsewrite': return window.Morse.createWriteDrill(b, markDone);
      case 'morselisten': return window.Morse.createListenDrill(b, markDone);
      case 'natodrill': return window.Morse.createNatoDrill(b, markDone);
      case 'kanatable': return window.Japanese.createKanaTable(b);
      case 'vocab': return window.Japanese.createVocab(b);
      case 'phrases': return window.Japanese.createPhrases(b);
      case 'conjtable': return window.Japanese.createConjTable(b);
      case 'kanadrill': return window.Japanese.createKanaDrill(b, markDone);
      case 'vocabdrill': return window.Japanese.createVocabDrill(b, markDone);
      case 'conjdrill': return window.Japanese.createConjDrill(b, markDone);
      case 'mathdrill': return window.Mental.createDrill(b, markDone);
      case 'mathexample': return window.Mental.createExample(b);
      case 'guitarchords': return window.Guitar.createChords(b);
      case 'guitarneck': return window.Guitar.createFretboard(b);
      case 'guitartab': return window.Guitar.createTab(b);
      case 'guitarstrum': return window.Guitar.createStrum(b);
      case 'guitartuner': return window.Guitar.createTuner(b);
      case 'guitardrill': return window.Guitar.createChordDrill(b, markDone);
      case 'guitarfretdrill': return window.Guitar.createFretDrill(b, markDone);
      case 'pianofree': return window.Piano.createFree(b);
      case 'pianokeys': return window.Piano.createKeys(b);
      case 'pianochords': return window.Piano.createChords(b);
      case 'pianosong': return window.Piano.createSong(b, markDone);
      case 'pianoread': return window.Piano.createReadDrill(b, markDone);
      case 'pianochorddrill': return window.Piano.createChordDrill(b, markDone);
      default: return h(`<div></div>`);
    }
  }

  function renderQuiz(b, markDone) {
    const el = h(`<div class="quiz"><h3>📝 ${b.title || 'Quiz'}</h3><p class="quiz-sub">Réponds à toutes les questions. 70 % de bonnes réponses valident la leçon.</p></div>`);
    let answered = 0, correct = 0;
    const result = h(`<div class="quiz-result" hidden></div>`);
    b.questions.forEach((q, qi) => {
      const qEl = h(`<div class="q"><div class="q-title">${qi + 1}. ${q.q}</div><div class="options"></div></div>`);
      const opts = qEl.querySelector('.options');
      // réponses mélangées : la bonne n'est pas toujours à la même place
      window.Review.shuffle(q.options.map((o, oi) => ({ o, oi }))).forEach(({ o, oi }) => {
        const btn = h(`<button class="opt">${o}</button>`);
        if (oi === q.answer) btn.dataset.good = '1';
        btn.onclick = () => {
          const all = opts.querySelectorAll('.opt');
          all.forEach(x => x.disabled = true);
          opts.querySelector('[data-good]').classList.add('correct');
          if (oi !== q.answer) btn.classList.add('wrong'); else correct++;
          if (q.explain) qEl.appendChild(h(`<div class="explain">${q.explain}</div>`));
          answered++;
          if (answered === b.questions.length) {
            const pct = Math.round((correct / b.questions.length) * 100);
            result.hidden = false;
            if (pct >= 70) {
              result.className = 'quiz-result ok';
              result.textContent = `🎉 ${correct}/${b.questions.length} — leçon validée !`;
              markDone();
            } else {
              result.className = 'quiz-result ko';
              result.textContent = `${correct}/${b.questions.length} — relis la leçon et retente ta chance. `;
              const retry = h(`<button class="btn small">↺ Recommencer le quiz</button>`);
              retry.onclick = () => el.replaceWith(renderQuiz(b, markDone));
              result.appendChild(retry);
            }
          }
        };
        opts.appendChild(btn);
      });
      el.appendChild(qEl);
    });
    el.appendChild(result);
    return el;
  }

  function renderFlashcards(b) {
    const el = h(`<div class="flash"><h3>🃏 ${b.title || 'Cartes mémoire'}</h3><p class="flash-sub">Clique sur la carte pour la retourner.</p>
      <div class="flash-card"></div>
      <div class="flash-controls">
        <button class="btn small" data-a="prev">← Précédente</button>
        <span class="flash-count"></span>
        <button class="btn small" data-a="shuffle">🔀 Mélanger</button>
        <button class="btn small" data-a="next">Suivante →</button>
      </div></div>`);
    let cards = b.cards.slice(), i = 0, flipped = false;
    const card = el.querySelector('.flash-card'), count = el.querySelector('.flash-count');
    function draw() {
      const c = cards[i];
      card.classList.toggle('flipped', flipped);
      card.innerHTML = flipped ? `<div>${c.back}</div>` : `<div>${c.front}<span class="hint">(clique pour voir la réponse)</span></div>`;
      count.textContent = `${i + 1} / ${cards.length}`;
    }
    card.onclick = () => { flipped = !flipped; draw(); };
    el.querySelector('[data-a="prev"]').onclick = () => { i = (i - 1 + cards.length) % cards.length; flipped = false; draw(); };
    el.querySelector('[data-a="next"]').onclick = () => { i = (i + 1) % cards.length; flipped = false; draw(); };
    el.querySelector('[data-a="shuffle"]').onclick = () => {
      for (let k = cards.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [cards[k], cards[j]] = [cards[j], cards[k]]; }
      i = 0; flipped = false; draw();
    };
    draw();
    return el;
  }

  // ---------- Bibliothèque des ouvertures ----------
  const OPENINGS = window.OPENINGS || [];
  const FAMILIES = window.OPENING_FAMILIES || [];
  const OP_STORE = 'ouvertures';
  const LEVEL_NAMES = ['', 'Accessible', 'Intermédiaire', 'Très théorique'];
  const sideLabel = s => (s === 'w' ? '♔ Pour les Blancs' : '♚ Pour les Noirs');
  const lineCache = {};
  function sanLine(moves, max) {
    const key = moves + '|' + (max || 0);
    if (!(key in lineCache)) {
      try { lineCache[key] = window.ChessBoard.formatLine(window.ChessBoard.replay(moves), max); } catch (e) { lineCache[key] = '?'; }
    }
    return lineCache[key];
  }
  const opFilter = { q: '', family: 'all', side: 'all' };

  function openingsList(course) {
    renderNav(course.id);
    document.documentElement.style.setProperty('--course', course.color);
    const done = OPENINGS.filter(o => isDone(OP_STORE, o.id)).length;
    const pct = OPENINGS.length ? Math.round((done / OPENINGS.length) * 100) : 0;
    app.innerHTML = `
      <div class="breadcrumb"><a href="#/">Accueil</a> › <a href="#/${course.id}">${course.title}</a> › Ouvertures</div>
      <div class="course-head">
        <div class="icon">📖</div>
        <div><h1>Bibliothèque des ouvertures</h1>
        <p>${OPENINGS.length} ouvertures avec leurs variantes principales, les idées, les plans et les pièges. Rejoue chaque ligne coup par coup, puis entraîne-toi à la jouer de mémoire.</p></div>
      </div>
      <div class="course-progress">${progressBar(pct)}<div class="progress-label">${done}/${OPENINGS.length} ouvertures maîtrisées (entraînement réussi)</div></div>
      <div class="op-toolbar">
        <input type="search" class="op-search" placeholder="🔍 Rechercher : nom, code ECO ou coups (ex. « Sicilienne », « C60 », « Cf3 »)" value="${opFilter.q.replace(/"/g, '&quot;')}">
        <div class="chips" data-k="family">
          <button class="chip" data-v="all">Toutes</button>
          ${FAMILIES.map(f => `<button class="chip" data-v="${f.id}">${f.title}</button>`).join('')}
        </div>
        <div class="chips" data-k="side">
          <button class="chip" data-v="all">Les deux camps</button>
          <button class="chip" data-v="w">♔ Blancs</button>
          <button class="chip" data-v="b">♚ Noirs</button>
        </div>
      </div>
      <div class="op-results"></div>`;

    const results = app.querySelector('.op-results');
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    function draw() {
      app.querySelectorAll('.chips').forEach(c => c.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.v === opFilter[c.dataset.k])));
      const q = norm(opFilter.q.trim());
      const list = OPENINGS.filter(o =>
        (opFilter.family === 'all' || o.family === opFilter.family) &&
        (opFilter.side === 'all' || o.side === opFilter.side) &&
        (!q || norm([o.name, o.eco, o.summary, sanLine(o.moves), ...(o.variations || []).map(v => v.name)].join(' ')).includes(q)));
      if (!list.length) { results.innerHTML = '<p class="empty">Aucune ouverture ne correspond à ta recherche.</p>'; return; }
      results.innerHTML = FAMILIES.map(f => {
        const items = list.filter(o => o.family === f.id);
        if (!items.length) return '';
        return `<section class="level">
          <div class="level-head"><h2>${f.title}</h2><span class="op-sub">${f.sub}</span><span class="badge">${items.length}</span></div>
          <p class="level-desc">${f.desc}</p>
          <div class="op-grid">${items.map(o => `
            <a class="op-card ${isDone(OP_STORE, o.id) ? 'done' : ''}" href="#/${course.id}/ouvertures/${o.id}">
              <div class="op-top"><span class="eco">${o.eco}</span>${isDone(OP_STORE, o.id) ? '<span class="op-check">✓ maîtrisée</span>' : ''}</div>
              <h3>${o.name}</h3>
              <div class="op-moves">${sanLine(o.moves, 8)}</div>
              <p>${o.summary}</p>
              <div class="meta"><span>${sideLabel(o.side)}</span><span>${'★'.repeat(o.level)}${'☆'.repeat(3 - o.level)} ${LEVEL_NAMES[o.level]}</span>${o.variations && o.variations.length ? `<span>${o.variations.length} variante${o.variations.length > 1 ? 's' : ''}</span>` : ''}</div>
            </a>`).join('')}</div>
        </section>`;
      }).join('');
    }
    const search = app.querySelector('.op-search');
    search.addEventListener('input', () => { opFilter.q = search.value; draw(); });
    app.querySelectorAll('.chips').forEach(c => c.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      opFilter[c.dataset.k] = b.dataset.v; draw();
    }));
    draw();
  }

  function openingPage(course, op) {
    renderNav(course.id);
    document.documentElement.style.setProperty('--course', course.color);
    const idx = OPENINGS.indexOf(op);
    const prev = OPENINGS[idx - 1], next = OPENINGS[idx + 1];
    const fam = FAMILIES.find(f => f.id === op.family) || {};
    const lines = [{ name: 'Ligne principale', moves: op.moves, note: op.summary }].concat(op.variations || []);
    const base = `#/${course.id}/ouvertures`;

    app.innerHTML = `
      <div class="breadcrumb"><a href="#/">Accueil</a> › <a href="#/${course.id}">${course.title}</a> › <a href="${base}">Ouvertures</a> › ${op.name}</div>
      <header class="lesson-header">
        <span class="badge">${op.eco}</span>
        <span class="badge">${fam.title || ''}</span>
        <span class="badge">${sideLabel(op.side)}</span>
        <span class="badge">${'★'.repeat(op.level)}${'☆'.repeat(3 - op.level)} ${LEVEL_NAMES[op.level]}</span>
        <span class="badge op-status"></span>
        <h1>${op.name}</h1>
        <p class="summary">${op.summary}</p>
      </header>
      <div class="lesson-body">
        <div class="op-study">
          <div class="op-viewer"></div>
          <div class="op-panel">
            <h3>Variantes</h3>
            <div class="op-tabs">${lines.map((l, i) => `<button class="op-tab" data-i="${i}">${l.name}</button>`).join('')}</div>
            <div class="callout key op-note"></div>
            <p class="op-help">Utilise les boutons ou les flèches ← → du clavier (après avoir cliqué sur l'échiquier). Clique sur un coup pour y aller directement.</p>
          </div>
        </div>
        <div class="prose">
          <h3>💡 Idées clés</h3>
          <ul>${op.ideas.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Camp</th><th>Plan typique</th></tr></thead>
          <tbody>
            <tr><td>♔ Blancs</td><td>${op.plans.w}</td></tr>
            <tr><td>♚ Noirs</td><td>${op.plans.b}</td></tr>
          </tbody>
        </table></div>
        <div class="op-trap"></div>
        <div class="op-train"></div>
      </div>`;

    const body = app.querySelector('.lesson-body');
    const viewer = window.ChessBoard.createViewer({ moves: op.moves, orientation: op.side });
    app.querySelector('.op-viewer').appendChild(viewer.el);
    const note = app.querySelector('.op-note');
    const status = app.querySelector('.op-status');
    const updateStatus = () => {
      const d = isDone(OP_STORE, op.id);
      status.textContent = d ? '✓ Maîtrisée' : 'À entraîner';
      status.classList.toggle('ok-badge', d);
    };
    updateStatus();

    let current = 0;
    let trainSide = op.side;
    function selectLine(i) {
      current = i;
      app.querySelectorAll('.op-tab').forEach(t => t.classList.toggle('on', Number(t.dataset.i) === i));
      viewer.setLine(lines[i].moves);
      note.innerHTML = `<div class="callout-title">${lines[i].name}</div><p class="op-line">${sanLine(lines[i].moves)}</p><p>${lines[i].note || ''}</p>`;
      buildTrainer();
    }
    function buildTrainer() {
      const box = app.querySelector('.op-train');
      box.innerHTML = '';
      const line = lines[current];
      const head = h(`<div class="op-train-head">
          <h3>🎯 Entraînement : rejoue « ${line.name} » de mémoire</h3>
          <div class="chips"><button class="chip ${trainSide === 'w' ? 'on' : ''}" data-s="w">♔ Jouer les Blancs</button><button class="chip ${trainSide === 'b' ? 'on' : ''}" data-s="b">♚ Jouer les Noirs</button></div>
        </div>`);
      head.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { trainSide = b.dataset.s; buildTrainer(); });
      box.appendChild(head);
      box.appendChild(window.ChessBoard.createPuzzle({
        icon: '🎯', title: 'À toi de jouer', solution: line.moves, side: trainSide,
        prompt: `Joue les coups des ${trainSide === 'w' ? 'Blancs' : 'Noirs'} ; l'adversaire répond automatiquement. Réussir l'entraînement marque l'ouverture comme maîtrisée.`,
        hint: 'La pièce à jouer est surlignée. Revois la ligne dans le lecteur au-dessus si besoin.',
        wrongText: '❌ Ce n\'est pas le coup de la ligne. Réessaie (ou utilise l\'indice).',
        continueText: 'À toi : quel est le coup suivant de la ligne ?',
        success: 'Ligne rejouée sans erreur. Ouverture maîtrisée !'
      }, () => { setDone(OP_STORE, op.id, true); updateStatus(); }));
    }
    app.querySelectorAll('.op-tab').forEach(t => t.onclick = () => selectLine(Number(t.dataset.i)));
    selectLine(0);

    if (op.trap) {
      const trapBox = app.querySelector('.op-trap');
      trapBox.appendChild(h(`<div class="callout warn"><div class="callout-title">⚠️ Piège à connaître : ${op.trap.name}</div><p>${op.trap.note}</p><p class="op-line">${sanLine(op.trap.moves)}</p></div>`));
      const tv = window.ChessBoard.createViewer({ moves: op.trap.moves, orientation: op.side, startAtEnd: false });
      tv.el.classList.add('trap-viewer');
      trapBox.appendChild(tv.el);
    }

    body.appendChild(h(`
      <nav class="lesson-nav">
        ${prev ? `<a class="btn" href="${base}/${prev.id}">← ${prev.name}</a>` : `<a class="btn" href="${base}">← Toutes les ouvertures</a>`}
        ${next ? `<a class="btn primary" href="${base}/${next.id}">${next.name} →</a>` : `<a class="btn primary" href="${base}">📖 Toutes les ouvertures</a>`}
      </nav>`));
  }

  // ---------- Routeur ----------
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const course = parts[0] && findCourse(parts[0]);
    if (course && course.id === 'echecs' && parts[1] === 'ouvertures' && OPENINGS.length) {
      const op = parts[2] && OPENINGS.find(o => o.id === parts[2]);
      if (op) openingPage(course, op); else openingsList(course);
    }
    else if (parts[0] === 'revision') reviewPage();
    else if (parts[0] === 'badges') badgesPage();
    else if (parts[0] === 'sauvegarde') backupPage();
    else if (!course) homePage();
    else if (!parts[1]) coursePage(course);
    else {
      const lesson = course.lessons.find(l => l.id === parts[1]);
      if (lesson) lessonPage(course, lesson); else coursePage(course);
    }
    window.scrollTo(0, 0);
  }

  document.getElementById('reset-progress').onclick = () => {
    if (confirm('Effacer toute ta progression, y compris tes révisions, ta série de jours et tes badges ?')) { progress = {}; save(); window.Review.reset(); window.Badges.reset(); route(); }
  };
  window.addEventListener('hashchange', route);
  window.Badges.check(isDone); // badges déjà mérités par la progression existante
  route();
})();

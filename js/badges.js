/*
 * Badges : objectifs calculés à partir de la progression, des révisions et de la série de jours.
 * Un badge gagné le reste, même si une leçon est ensuite « démarquée ».
 */
(function () {
  const STORE = 'apprendre-plus-badges-v1';
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  // ======================= LISTE =======================
  // Paliers d'une même famille : [objectif, icône, nom, description]
  const tiers = (group, stat, list) => list.map(([goal, icon, name, desc]) => ({ id: `${stat}-${goal}`, group, icon, name, desc, goal, value: s => s[stat] }));
  let cache = null;
  function badges() {
    if (cache) return cache;
    const courses = window.COURSES || [], total = courses.reduce((n, c) => n + c.lessons.length, 0);
    const all = (id, stat, goal, rest) => Object.assign({ id, goal, value: s => s[stat] }, rest);
    return (cache = [].concat(
      tiers('🔥 Régularité', 'best', [
        [2, '✨', 'Ça démarre', '2 jours d\'affilée'], [3, '🔥', 'Bonne flamme', '3 jours d\'affilée'], [7, '📅', 'Semaine parfaite', '7 jours d\'affilée'],
        [14, '⚡', 'Quinzaine', '14 jours d\'affilée'], [30, '🌙', 'Un mois entier', '30 jours d\'affilée'], [100, '💯', 'Inarrêtable', '100 jours d\'affilée']
      ]),
      tiers('📚 Leçons', 'lessons', [
        [1, '🌱', 'Premier pas', 'Terminer une leçon'], [5, '🌿', 'Lancé', 'Terminer 5 leçons'], [20, '🌳', 'Bon élève', 'Terminer 20 leçons'],
        [50, '🎓', 'Savant', 'Terminer 50 leçons'], [100, '🦉', 'Érudit', 'Terminer 100 leçons']
      ]),
      // « tout » se recalcule quand un thème s'ajoute au site
      all('lessons-all', 'lessons', total, { group: '📚 Leçons', icon: '👑', name: 'Légende', desc: 'Terminer toutes les leçons du site' }),
      tiers('🧭 Curiosité', 'themes', [[3, '🧭', 'Curieux', 'Terminer une leçon dans 3 thèmes'], [6, '🗺️', 'Explorateur', 'Terminer une leçon dans 6 thèmes']]),
      all('themes-all', 'themes', courses.length, { group: '🧭 Curiosité', icon: '🌍', name: 'Touche-à-tout', desc: 'Terminer une leçon dans chaque thème' }),
      tiers('🧭 Curiosité', 'levels', [[1, '🪜', 'Niveau suivant', 'Terminer toutes les leçons d\'un niveau'], [5, '🧗', 'Grimpeur', 'Terminer 5 niveaux']]),
      tiers('🔁 Révision', 'sessions', [[1, '🔁', 'Première révision', 'Finir une séance de révision'], [10, '🧠', 'Bonne mémoire', 'Finir 10 séances'], [50, '🐘', 'Mémoire d\'éléphant', 'Finir 50 séances']]),
      tiers('🔁 Révision', 'perfect', [[1, '🎯', 'Sans faute', '10/10 du premier coup à une révision'], [10, '🏹', 'Tireur d\'élite', 'Dix révisions sans faute']]),
      tiers('🔁 Révision', 'right', [[100, '✅', 'Cent bonnes réponses', '100 bonnes réponses en révision'], [500, '💎', 'Cinq cents !', '500 bonnes réponses en révision']]),
      tiers('🔁 Révision', 'known', [[50, '⚓', 'Bien ancré', '50 questions retenues sur la durée']]),
      tiers('🏆 Thèmes maîtrisés', 'openings', [[5, '📖', 'Répertoire', 'Maîtriser 5 ouvertures d\'échecs']]),
      courses.map(c => ({ id: 'theme-' + c.id, group: '🏆 Thèmes maîtrisés', icon: c.icon, name: c.title, desc: 'Terminer tout le parcours', goal: c.lessons.length, value: s => s.done[c.id] }))
    ));
  }

  function stats(isDone) {
    const s = Object.assign({ lessons: 0, themes: 0, levels: 0, openings: 0, done: {} }, window.Review.stats());
    (window.COURSES || []).forEach(c => {
      const n = c.lessons.filter(l => isDone(c.id, l.id)).length;
      s.done[c.id] = n; s.lessons += n; if (n) s.themes++;
      c.levels.forEach(lv => { const ls = c.lessons.filter(l => l.level === lv.id); if (ls.length && ls.every(l => isDone(c.id, l.id))) s.levels++; });
    });
    s.openings = (window.OPENINGS || []).filter(o => isDone('ouvertures', o.id)).length;
    return s;
  }

  // ======================= BADGES GAGNÉS =======================
  let earned = null; // { id: numéro du jour }
  function load() {
    if (!earned) { try { earned = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { earned = {}; } }
    return earned;
  }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(earned)); } catch (e) { /* stockage indisponible */ } };
  function reset() { earned = {}; save(); }
  // Attribue les nouveaux badges, les annonce et les renvoie
  function check(isDone) {
    const got = load(), s = stats(isDone);
    const fresh = badges().filter(b => !got[b.id] && b.value(s) >= b.goal);
    if (!fresh.length) return fresh;
    fresh.forEach(b => { got[b.id] = window.Review.today(); });
    save();
    if (document.body) toast(fresh);
    return fresh;
  }

  // ======================= AFFICHAGE =======================
  let timer = null;
  function toast(list) {
    let box = document.querySelector('.bd-toast');
    // une annonce encore à l'écran est complétée plutôt que remplacée
    const shown = box ? box.badges.concat(list) : list;
    if (!box) { box = h('<a class="bd-toast" href="#/badges" role="status"></a>'); document.body.appendChild(box); }
    box.badges = shown;
    const one = shown.length === 1;
    box.innerHTML = `<span class="bd-ico">${one ? shown[0].icon : '🏅'}</span><span><strong>${one ? `Badge gagné : ${shown[0].name}` : `${shown.length} badges gagnés !`}</strong><small>${one ? shown[0].desc : shown.slice(0, 3).map(b => b.name).join(', ') + (shown.length > 3 ? '…' : '')}</small></span>`;
    clearTimeout(timer);
    timer = setTimeout(() => box.remove(), 6000);
    box.onclick = () => { clearTimeout(timer); box.remove(); };
  }

  const pct = (b, s) => Math.min(1, b.value(s) / b.goal);
  // Badges les plus proches d'être gagnés
  const nextOnes = (s, n) => badges().filter(b => !load()[b.id]).sort((a, b) => pct(b, s) - pct(a, s) || a.goal - b.goal).slice(0, n);
  const count = () => badges().filter(b => load()[b.id]).length;

  function homeCard(isDone) {
    const s = stats(isDone), next = nextOnes(s, 1)[0], k = window.Review.streak();
    return `<a class="op-banner bd-home" href="#/badges"><span class="icon">🏅</span>
      <span><strong>${count()}/${badges().length} badges</strong> <span class="rv-flame">🔥 ${k.count} jour${k.count > 1 ? 's' : ''} d'affilée</span><br>
      <span class="s">${next ? `Prochain : ${next.icon} ${next.name} (${next.value(s)}/${next.goal})` : 'Tu les as tous, incroyable !'}</span></span>
      <span class="go">Voir →</span></a>`;
  }

  function card(b, s) {
    const day = load()[b.id];
    const date = day && new Date(day * 864e5).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    return `<div class="bd-card ${day ? 'on' : ''}"><div class="bd-ico">${b.icon}</div><strong>${b.name}</strong><p>${b.desc}</p>
      ${day ? `<small class="bd-date">✓ Gagné le ${date}</small>` : `<div class="progress"><span style="width:${pct(b, s) * 100}%"></span></div><small>${b.value(s)}/${b.goal}</small>`}</div>`;
  }
  function page(root, isDone) {
    const s = stats(isDone), k = window.Review.streak(), next = nextOnes(s, 3), n = count(), all = badges();
    root.innerHTML = `<div class="breadcrumb"><a href="#/">Accueil</a> › Badges</div>
      <div class="course-head"><div class="icon">🏅</div><div><h1>Mes badges</h1><p>Termine des leçons et reviens chaque jour pour les gagner tous.</p></div></div>
      <div class="course-progress"><div class="progress"><span style="width:${n / all.length * 100}%"></span></div><div class="progress-label">${n}/${all.length} badges gagnés</div></div>
      <p><a class="btn small" href="#/sauvegarde">💾 Sauvegarder ou transférer ma progression</a></p>
      <div class="rv-stats bd-stats"><div><strong>🔥 ${k.count}</strong><small>jour${k.count > 1 ? 's' : ''} d'affilée</small></div><div><strong>${k.best}</strong><small>record de jours</small></div><div><strong>${s.lessons}</strong><small>leçon${s.lessons > 1 ? 's' : ''} terminée${s.lessons > 1 ? 's' : ''}</small></div><div><strong>${s.right}</strong><small>bonne${s.right > 1 ? 's' : ''} réponse${s.right > 1 ? 's' : ''} en révision</small></div></div>
      ${next.length ? `<h2 class="bd-title">À ta portée</h2><div class="bd-grid">${next.map(b => card(b, s)).join('')}</div>` : ''}
      ${[...new Set(all.map(b => b.group))].map(g => `<h2 class="bd-title">${g}</h2><div class="bd-grid">${all.filter(b => b.group === g).map(b => card(b, s)).join('')}</div>`).join('')}`;
  }

  window.Badges = { check, page, homeCard, reset, _: { badges, stats, load } };
})();

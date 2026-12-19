/*
 * Calcul mental : générateurs de calculs (avec la méthode expliquée), séries chronométrées,
 * sprints de 60 secondes, pavé numérique et records.
 */
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const round = x => Math.round(x * 1e6) / 1e6;
  const fmt = x => round(x).toLocaleString('fr-FR', { maximumFractionDigits: 4 });
  const B = x => `<strong>${fmt(x)}</strong>`;

  // Chaque générateur renvoie { q: énoncé, a: réponse, how: [étapes de la méthode] }
  const GEN = {
    add10() { const a = rnd(1, 9); return { q: `${a} + ? = 10`, a: 10 - a, how: [`${a} + ${B(10 - a)} = 10 : les « amis de 10 » vont par paires (1-9, 2-8, 3-7, 4-6, 5-5).`] }; },
    add2() {
      const x = rnd(15, 89); let y; do { y = rnd(12, 89); } while (y % 10 === 0); const t = Math.floor(y / 10) * 10, u = y % 10;
      const how = [`On ajoute d'abord les dizaines : ${x} + ${t} = ${x + t}`];
      if (u) how.push(`puis les unités : ${x + t} + ${u} = ${B(x + y)}`);
      if (u >= 7) how.push(`Ou en arrondissant : ${x} + ${t + 10} − ${10 - u} = ${x + t + 10} − ${10 - u} = ${B(x + y)}`);
      return { q: `${x} + ${y}`, a: x + y, how };
    },
    add3() {
      const x = rnd(120, 899), y = rnd(25, 399), c = Math.floor(y / 100) * 100, t = Math.floor((y % 100) / 10) * 10, u = y % 10;
      const how = []; let s = x;
      if (c) { how.push(`Les centaines : ${s} + ${c} = ${s + c}`); s += c; }
      if (t) { how.push(`les dizaines : ${s} + ${t} = ${s + t}`); s += t; }
      if (u) { how.push(`les unités : ${s} + ${u} = ${s + u}`); s += u; }
      how[how.length - 1] = how[how.length - 1].replace(/= (\d+)$/, `= ${B(x + y)}`);
      return { q: `${x} + ${y}`, a: x + y, how };
    },
    sub2() {
      const x = rnd(41, 99); let y; do { y = rnd(12, x - 8); } while (y % 10 === 0); const t = Math.floor(y / 10) * 10, u = y % 10;
      const how = [`On retire les dizaines : ${x} − ${t} = ${x - t}`];
      if (u) how.push(`puis les unités : ${x - t} − ${u} = ${B(x - y)}`);
      if (y >= 15 && x - y <= 30) how.push(`Ou on compte l'écart (comme le rendu de monnaie) : de ${y} à ${x}, il y a ${B(x - y)}`);
      return { q: `${x} − ${y}`, a: x - y, how };
    },
    comp100() {
      let x; do { x = rnd(11, 89); } while (x % 10 === 0);
      const d = Math.floor(x / 10), u = x % 10;
      return { q: `${x} + ? = 100`, a: 100 - x, how: [`Les dizaines vont à 9 : ${d} → ${9 - d}`, `les unités vont à 10 : ${u} → ${10 - u}`, `Réponse : ${B(100 - x)}`] };
    },
    sub3() {
      const x = rnd(200, 999), y = rnd(95, x - 50), r = Math.ceil(y / 100) * 100;
      return { q: `${x} − ${y}`, a: x - y, how: [`On arrondit ${y} à ${r} : ${x} − ${r} = ${x - r}`, `puis on rajoute ce qu'on a retiré en trop (${r - y}) : ${x - r} + ${r - y} = ${B(x - y)}`] };
    },
    tables(o) {
      const list = (o && o.tables) || [2, 3, 4, 5, 6, 7, 8, 9];
      const a = pick(list), b = rnd(2, 10);
      const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a];
      const how = [];
      if (x === 9 || y === 9) { const n = x === 9 ? y : x; how.push(`× 9 = × 10 − 1 fois : ${n} × 10 − ${n} = ${B(n * 9)}`); }
      else if (x === 5 || y === 5) { const n = x === 5 ? y : x; how.push(`× 5 = la moitié de × 10 : ${n * 10} ÷ 2 = ${B(n * 5)}`); }
      else if (x === 4 || y === 4) { const n = x === 4 ? y : x; how.push(`× 4 = doubler deux fois : ${n} → ${2 * n} → ${B(4 * n)}`); }
      else how.push(`${x} × ${y} = ${B(x * y)}`, `Si tu bloques, pars d'un résultat connu : ${x} × ${y - 1} = ${x * (y - 1)}, plus ${x} = ${x * y}`);
      return { q: `${x} × ${y}`, a: x * y, how };
    },
    div(o) {
      const b = pick((o && o.tables) || [2, 3, 4, 5, 6, 7, 8, 9]), a = rnd(2, 10);
      return { q: `${a * b} ÷ ${b}`, a, how: [`On cherche dans la table de ${b} : ${b} × ${a} = ${a * b}, donc ${a * b} ÷ ${b} = ${B(a)}`] };
    },
    double() {
      if (Math.random() < 0.5) { const n = rnd(13, 99) * (Math.random() < 0.3 ? 10 : 1); const t = Math.floor(n / 10) * 10; return { q: `Double de ${n}`, a: 2 * n, how: [`${t} × 2 = ${2 * t} et ${n - t} × 2 = ${2 * (n - t)}`, `${2 * t} + ${2 * (n - t)} = ${B(2 * n)}`] }; }
      const n = rnd(13, 99) * 2; const t = Math.floor(n / 20) * 20;
      return { q: `Moitié de ${n}`, a: n / 2, how: [`Moitié de ${t} = ${t / 2} et moitié de ${n - t} = ${(n - t) / 2}`, `${t / 2} + ${(n - t) / 2} = ${B(n / 2)}`] };
    },
    mul5() { const n = rnd(12, 248); return { q: `${n} × 5`, a: n * 5, how: [`× 5 = × 10 puis ÷ 2`, `${n} × 10 = ${n * 10}`, `${n * 10} ÷ 2 = ${B(n * 5)}`] }; },
    mul25() { const n = rnd(3, 40) * 4; return { q: `${n} × 25`, a: n * 25, how: [`× 25 = ÷ 4 puis × 100 (car 25 = 100 ÷ 4)`, `${n} ÷ 4 = ${n / 4}`, `${n / 4} × 100 = ${B(n * 25)}`] }; },
    mul9() { const n = rnd(12, 99); return { q: `${n} × 9`, a: n * 9, how: [`× 9 = × 10 − 1 fois`, `${n} × 10 = ${n * 10}`, `${n * 10} − ${n} = ${B(n * 9)}`] }; },
    mul11() {
      const n = rnd(12, 99), a = Math.floor(n / 10), b = n % 10, s = a + b;
      const how = [`On écarte les deux chiffres ${a} _ ${b} et on met leur somme au milieu : ${a} + ${b} = ${s}`];
      how.push(s < 10 ? `${a} ${s} ${b} → ${B(n * 11)}` : `${s} a deux chiffres : on garde ${s - 10} au milieu et on ajoute 1 à gauche → ${B(n * 11)}`);
      return { q: `${n} × 11`, a: n * 11, how };
    },
    mul2x1() {
      const n = rnd(13, 99), m = rnd(3, 9), t = Math.floor(n / 10) * 10, u = n % 10;
      return { q: `${n} × ${m}`, a: n * m, how: [`On découpe ${n} = ${t} + ${u}`, `${t} × ${m} = ${t * m} et ${u} × ${m} = ${u * m}`, `${t * m} + ${u * m} = ${B(n * m)}`] };
    },
    near() {
      const base = pick([20, 30, 50, 100, 100, 200]), d = pick([-3, -2, -1, 1, 2, 3]), n = base + d, m = rnd(3, 9);
      return { q: `${n} × ${m}`, a: n * m, how: [`${n} est tout près de ${base} : ${base} × ${m} = ${base * m}`, `on corrige de ${Math.abs(d)} × ${m} = ${Math.abs(d * m)} : ${base * m} ${d < 0 ? '−' : '+'} ${Math.abs(d * m)} = ${B(n * m)}`] };
    },
    divtrick() {
      const k = pick([5, 4, 25, 50]);
      if (k === 5) { const n = rnd(11, 199) * 5; return { q: `${n} ÷ 5`, a: n / 5, how: [`÷ 5 = × 2 puis ÷ 10`, `${n} × 2 = ${n * 2}`, `${n * 2} ÷ 10 = ${B(n / 5)}`] }; }
      if (k === 4) { const n = rnd(11, 99) * 4; return { q: `${n} ÷ 4`, a: n / 4, how: [`÷ 4 = la moitié de la moitié`, `${n} → ${n / 2} → ${B(n / 4)}`] }; }
      if (k === 25) { const n = rnd(2, 39) * 25; return { q: `${n} ÷ 25`, a: n / 25, how: [`÷ 25 = ÷ 100 puis × 4`, `${n} ÷ 100 = ${fmt(n / 100)}`, `${fmt(n / 100)} × 4 = ${B(n / 25)}`] }; }
      const n = rnd(2, 49) * 50; return { q: `${n} ÷ 50`, a: n / 50, how: [`÷ 50 = ÷ 100 puis × 2`, `${n} ÷ 100 = ${fmt(n / 100)}`, `${fmt(n / 100)} × 2 = ${B(n / 50)}`] };
    },
    pct() {
      if (Math.random() < 0.18) { // l'astuce de l'échange
        const p = pick([4, 8, 12, 16, 18, 24, 36]), base = pick([25, 50]);
        return { q: `${p} % de ${base}`, a: p * base / 100, how: [`Astuce : ${p} % de ${base} = ${base} % de ${p} (on peut échanger les deux nombres)`, `${base} % de ${p} = ${base === 50 ? 'la moitié' : 'le quart'} de ${p} = ${B(p * base / 100)}`] };
      }
      const p = pick([10, 50, 25, 20, 5, 1, 15, 75, 30, 2]);
      const step = { 10: 10, 50: 2, 25: 4, 20: 5, 5: 20, 1: 100, 15: 20, 75: 4, 30: 10, 2: 50 }[p];
      const base = step * rnd(2, Math.max(3, Math.floor(1000 / step / (p === 1 || p === 2 || p === 5 ? 1 : 2))));
      const v = p * base / 100;
      const how = {
        10: [`10 % = ÷ 10 : ${base} ÷ 10 = ${B(v)}`],
        50: [`50 % = la moitié : ${base} ÷ 2 = ${B(v)}`],
        25: [`25 % = le quart (la moitié de la moitié) : ${base} → ${fmt(base / 2)} → ${B(v)}`],
        20: [`20 % = 2 × 10 % : 10 % de ${base} = ${fmt(base / 10)}, × 2 = ${B(v)}`],
        5: [`5 % = la moitié de 10 % : 10 % de ${base} = ${fmt(base / 10)}, ÷ 2 = ${B(v)}`],
        1: [`1 % = ÷ 100 : ${base} ÷ 100 = ${B(v)}`],
        2: [`2 % = 2 × 1 % : 1 % de ${base} = ${fmt(base / 100)}, × 2 = ${B(v)}`],
        15: [`15 % = 10 % + 5 % : ${fmt(base / 10)} + ${fmt(base / 20)} = ${B(v)}`],
        75: [`75 % = 3 × 25 % (ou le total moins le quart) : ${base} − ${fmt(base / 4)} = ${B(v)}`],
        30: [`30 % = 3 × 10 % : 10 % de ${base} = ${fmt(base / 10)}, × 3 = ${B(v)}`]
      }[p];
      return { q: `${p} % de ${base}`, a: v, how };
    },
    pctchange() {
      const p = pick([10, 20, 25, 50, 5, 30, 40, 15]);
      const base = pick([20, 40, 60, 80, 100, 120, 140, 160, 200, 240, 300, 400, 500, 600, 800]);
      const up = Math.random() < 0.4, x = p * base / 100, v = up ? base + x : base - x;
      return {
        q: `${base} € ${up ? 'augmenté' : 'réduit'} de ${p} %`, a: v,
        how: [`${p} % de ${base} = ${fmt(x)}`, `${base} ${up ? '+' : '−'} ${fmt(x)} = ${B(v)} €`, `(Autre méthode : × ${fmt(up ? 1 + p / 100 : 1 - p / 100)}, le coefficient multiplicateur.)`]
      };
    },
    sq5() { const d = rnd(1, 9), n = d * 10 + 5; return { q: `${n}²`, a: n * n, how: [`Les carrés qui finissent par 5 : on multiplie le chiffre des dizaines par son suivant : ${d} × ${d + 1} = ${d * (d + 1)}`, `puis on écrit 25 derrière : ${B(n * n)}`] }; },
    sq() {
      const n = rnd(11, 25), t = n > 20 ? 20 : 10, u = n - t;
      return { q: `${n}²`, a: n * n, how: [`(${t} + ${u})² = ${t}² + 2 × ${t} × ${u} + ${u}²`, `= ${t * t} + ${2 * t * u} + ${u * u} = ${B(n * n)}`, `Les carrés de 11 à 25 valent la peine d'être appris par cœur.`] };
    },
    diffsq() {
      const a = pick([20, 30, 40, 50, 60]), d = rnd(1, 4);
      return { q: `${a + d} × ${a - d}`, a: (a + d) * (a - d), how: [`Les deux nombres sont à égale distance (${d}) de ${a}`, `(${a} + ${d}) × (${a} − ${d}) = ${a}² − ${d}² = ${a * a} − ${d * d} = ${B((a + d) * (a - d))}`] };
    },
    frac() {
      const [n, d] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 10], [3, 10], [1, 8], [3, 8]]);
      const base = d * rnd(2, 25), v = base / d * n;
      return { q: `${n}/${d} de ${base}`, a: v, how: [`On divise par ${d} : ${base} ÷ ${d} = ${base / d}`, n > 1 ? `puis on multiplie par ${n} : ${base / d} × ${n} = ${B(v)}` : `Réponse : ${B(v)}`] };
    },
    dec() {
      const k = pick(['x05', 'd05', 'x025', 'x15', 'x01', 'add']);
      if (k === 'x05') { const n = rnd(3, 99) * 2 + (Math.random() < 0.3 ? 1 : 0); return { q: `${n} × 0,5`, a: n / 2, how: [`× 0,5 = la moitié : ${n} ÷ 2 = ${B(n / 2)}`] }; }
      if (k === 'd05') { const n = rnd(3, 60); return { q: `${n} ÷ 0,5`, a: n * 2, how: [`÷ 0,5 = × 2 (combien de demis dans ${n} ?) : ${B(n * 2)}`] }; }
      if (k === 'x025') { const n = rnd(2, 40) * 4; return { q: `${n} × 0,25`, a: n / 4, how: [`× 0,25 = le quart : ${n} ÷ 4 = ${B(n / 4)}`] }; }
      if (k === 'x15') { const n = rnd(2, 40) * 2; return { q: `${n} × 1,5`, a: n * 1.5, how: [`× 1,5 = le nombre plus sa moitié : ${n} + ${n / 2} = ${B(n * 1.5)}`] }; }
      if (k === 'x01') { const n = rnd(12, 999); return { q: `${n} × 0,1`, a: n / 10, how: [`× 0,1 = ÷ 10 : ${B(n / 10)}`] }; }
      const dd = () => { let v; do { v = rnd(11, 99); } while (v % 10 === 0); return v / 10; }; const a = dd(), b = dd();
      return { q: `${fmt(a)} + ${fmt(b)}`, a: round(a + b), how: [`Les unités : ${Math.floor(a)} + ${Math.floor(b)} = ${Math.floor(a) + Math.floor(b)}`, `les dixièmes : ${fmt(round(a % 1))} + ${fmt(round(b % 1))} = ${fmt(round(a % 1 + b % 1))}`, `Total : ${B(a + b)}`] };
    },
    mul2x2() {
      const x = rnd(12, 49), y = rnd(12, 39), t = Math.floor(y / 10) * 10, u = y % 10;
      const how = [`On découpe ${y} = ${t} + ${u}`, `${x} × ${t} = ${x * t}`];
      if (u) how.push(`${x} × ${u} = ${x * u}`, `${x * t} + ${x * u} = ${B(x * y)}`);
      else how[1] += ` = ${B(x * y)}`;
      return { q: `${x} × ${y}`, a: x * y, how };
    }
  };
  const LABELS = {
    add10: 'Amis de 10', add2: 'Additions à 2 chiffres', add3: 'Additions à 3 chiffres', sub2: 'Soustractions', comp100: 'Compléments à 100', sub3: 'Soustractions à 3 chiffres',
    tables: 'Tables de multiplication', div: 'Divisions', double: 'Doubles et moitiés', mul5: '× 5', mul25: '× 25', mul9: '× 9', mul11: '× 11', mul2x1: '2 chiffres × 1 chiffre',
    near: 'Près d\'un nombre rond', divtrick: '÷ 4, ÷ 5, ÷ 25, ÷ 50', pct: 'Pourcentages', pctchange: 'Hausses et baisses', sq5: 'Carrés finissant par 5', sq: 'Carrés de 11 à 25',
    diffsq: 'Produits symétriques', frac: 'Fractions', dec: 'Décimaux', mul2x2: '2 chiffres × 2 chiffres'
  };
  function generate(spec) {
    const gens = spec.gens || [spec.gen];
    const g = pick(gens);
    const p = GEN[g](spec);
    p.a = round(p.a); p.gen = g;
    return p;
  }

  // ======================= RECORDS =======================
  const KEY = 'apprendre-plus-calcul';
  const loadRec = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const saveRec = r => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* rien */ } };

  // ======================= AFFICHAGE =======================
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const secs = ms => (ms / 1000).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' s';

  // ---------- Exemple commenté ----------
  function createExample(b) {
    const wrap = h(`<div class="mm-block mm-example">
      <h4>${b.title || '💡 Exemple : ' + (LABELS[b.gen] || '')}</h4>
      <div class="mm-ex-q"></div>
      <ol class="mm-steps"></ol>
      <div class="mm-actions"><button class="btn small primary" data-a="show">👁 Voir la méthode</button><button class="btn small" data-a="new">🎲 Autre exemple</button></div></div>`);
    const q = wrap.querySelector('.mm-ex-q'), steps = wrap.querySelector('.mm-steps'), show = wrap.querySelector('[data-a="show"]');
    function draw() {
      const p = generate(b);
      q.innerHTML = `${p.q} = <span class="mm-qmark">?</span>`;
      steps.innerHTML = p.how.map(s => `<li>${s}</li>`).join('');
      steps.hidden = true; show.hidden = false;
      wrap.dataset.answer = p.a;
    }
    show.onclick = () => { steps.hidden = false; show.hidden = true; q.querySelector('.mm-qmark').textContent = fmt(+wrap.dataset.answer); };
    wrap.querySelector('[data-a="new"]').onclick = draw;
    draw();
    return wrap;
  }

  // ---------- Série chronométrée / sprint ----------
  let active = null; // la partie qui reçoit le clavier
  document.addEventListener('keydown', e => {
    if (!active || !document.body.contains(active.wrap)) { active = null; return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const k = e.key;
    if (/^[0-9]$/.test(k)) active.press(k);
    else if (k === ',' || k === '.') active.press(',');
    else if (k === '-') active.press('-');
    else if (k === 'Backspace') active.press('⌫');
    else if (k === 'Enter') active.press('OK');
    else return;
    e.preventDefault();
  });

  function createDrill(b, onDone) {
    const sprint = b.mode === 'sprint';
    const total = b.count || 10, duration = (b.time || 60) * 1000, target = b.target || (sprint ? 15 : Math.ceil(total * 0.8));
    const recKey = b.id || (sprint ? 'sprint:' : 'serie:') + (b.gens || [b.gen]).join('+') + ':' + total;
    const wrap = h(`<div class="mm-block mm-drill">
      <div class="mm-head"><h4>${b.title || (sprint ? '⚡ Sprint' : '⏱ Série')}</h4><span class="mm-best"></span></div>
      ${b.prompt ? `<p class="mm-caption">${b.prompt}</p>` : ''}
      <div class="mm-screen"></div></div>`);
    const screen = wrap.querySelector('.mm-screen'), bestEl = wrap.querySelector('.mm-best');
    let st = null, timer = null;

    function showBest() {
      const r = loadRec()[recKey];
      bestEl.textContent = r ? (sprint ? `🏆 Record : ${r.score}` : `🏆 Record : ${r.score}/${total} en ${secs(r.time)}`) : '';
    }
    function intro() {
      clearInterval(timer); active = null;
      screen.innerHTML = `<div class="mm-intro">
        <p>${sprint ? `Réponds au plus grand nombre de calculs en <strong>${b.time || 60} secondes</strong>. Objectif : <strong>${target}</strong> bonnes réponses.` : `<strong>${total} calculs</strong>, le plus vite possible. Objectif : au moins <strong>${target}</strong> bonnes réponses.`}</p>
        <p class="mm-caption">Tape ta réponse avec le pavé (ou le clavier) : elle est validée toute seule dès qu'elle est juste. « OK » valide une réponse fausse, « Passer » saute le calcul.</p>
        <button class="btn primary" data-a="start">▶ Commencer</button></div>`;
      screen.querySelector('[data-a="start"]').onclick = start;
    }
    function start() {
      st = { n: 0, ok: 0, errors: [], t0: performance.now(), input: '', p: null, lock: false };
      screen.innerHTML = `<div class="mm-game">
        <div class="mm-bar"><span class="mm-progress"></span><span class="mm-clock"></span></div>
        <div class="mm-gauge"><i></i></div>
        <div class="mm-q"></div>
        <div class="mm-input"><span></span></div>
        <div class="mm-feedback"></div>
        <div class="mm-pad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map(k => `<button data-k="${k}">${k}</button>`).join('')}
          <button data-k="-" class="mm-minor">−</button><button data-k="skip" class="mm-minor">Passer</button><button data-k="OK" class="mm-ok">OK</button></div></div>`;
      screen.querySelectorAll('.mm-pad button').forEach(btn => btn.addEventListener('pointerdown', e => { e.preventDefault(); press(btn.dataset.k); }));
      active = { wrap, press };
      timer = setInterval(tick, 100);
      nextQ();
    }
    function tick() {
      const el = performance.now() - st.t0;
      const clock = screen.querySelector('.mm-clock'), gauge = screen.querySelector('.mm-gauge i');
      if (!clock) return;
      if (sprint) {
        const left = Math.max(0, duration - el);
        clock.textContent = '⏱ ' + Math.ceil(left / 1000) + ' s';
        gauge.style.width = (left / duration * 100) + '%';
        gauge.classList.toggle('low', left < 10000);
        if (left <= 0) finish();
      } else {
        clock.textContent = '⏱ ' + secs(el);
        gauge.style.width = (st.n / total * 100) + '%';
      }
    }
    function nextQ() {
      if (!sprint && st.n >= total) return finish();
      st.p = generate(b); st.input = ''; st.lock = false;
      screen.querySelector('.mm-q').innerHTML = st.p.q + ' = ?';
      screen.querySelector('.mm-progress').textContent = sprint ? `✅ ${st.ok}` : `Calcul ${st.n + 1}/${total} · ✅ ${st.ok}`;
      screen.querySelector('.mm-feedback').innerHTML = '';
      drawInput();
    }
    function drawInput() { const s = screen.querySelector('.mm-input span'); s.textContent = st.input || ' '; s.parentElement.className = 'mm-input'; }
    const value = () => parseFloat(st.input.replace(',', '.'));
    function answer(good) {
      st.lock = true; st.n++;
      const inp = screen.querySelector('.mm-input');
      if (good) {
        st.ok++; inp.classList.add('good');
        setTimeout(nextQ, 180);
      } else {
        st.errors.push(st.p);
        inp.classList.add('bad');
        screen.querySelector('.mm-feedback').innerHTML = `${st.p.q} = <strong>${fmt(st.p.a)}</strong>`;
        setTimeout(nextQ, 1300);
      }
    }
    function press(k) {
      if (!st || st.lock || st.done) return;
      if (k === 'skip') return answer(false);
      if (k === 'OK') { if (st.input) answer(Math.abs(value() - st.p.a) < 1e-9); return; }
      if (k === '⌫') st.input = st.input.slice(0, -1);
      else if (k === '-') st.input = st.input.startsWith('-') ? st.input.slice(1) : '-' + st.input;
      else if (k === ',') { if (!st.input.includes(',')) st.input = (st.input || '0') + ','; }
      else if (st.input.replace(/[-,]/g, '').length < 7) st.input += k;
      drawInput();
      if (st.input && !st.input.endsWith(',') && Math.abs(value() - st.p.a) < 1e-9) answer(true);
    }
    function finish() {
      if (st.done) return;
      st.done = true; clearInterval(timer); active = null;
      const time = Math.min(performance.now() - st.t0, sprint ? duration : Infinity);
      const recs = loadRec(), old = recs[recKey];
      let record = false;
      if (sprint) { if (!old || st.ok > old.score) { recs[recKey] = { score: st.ok }; record = !!old || st.ok > 0; } }
      else if (!old || st.ok > old.score || (st.ok === old.score && time < old.time)) { recs[recKey] = { score: st.ok, time }; record = !!old; }
      saveRec(recs); showBest();
      const success = st.ok >= target;
      if (success && onDone) onDone();
      const answered = sprint ? st.n : total;
      screen.innerHTML = `<div class="mm-result">
        <div class="mm-score ${success ? 'ok' : ''}">${st.ok}${sprint ? '' : '/' + total}</div>
        <p>${sprint ? `bonne${st.ok > 1 ? 's' : ''} réponse${st.ok > 1 ? 's' : ''} en ${b.time || 60} s (${answered} calcul${answered > 1 ? 's' : ''} tenté${answered > 1 ? 's' : ''})` : `bonnes réponses en <strong>${secs(time)}</strong> (${secs(time / total)} par calcul)`}</p>
        <p class="${success ? 'mm-win' : 'mm-lose'}">${record ? '🏆 Nouveau record ! ' : ''}${success ? '🎉 Objectif atteint !' : `💪 Objectif : ${target}. Encore un essai ?`}</p>
        ${st.errors.length ? `<details class="mm-errors"><summary>Revoir mes erreurs (${st.errors.length})</summary>${st.errors.map(p => `<div class="mm-err"><div class="mm-err-q">${p.q} = <strong>${fmt(p.a)}</strong></div><ol class="mm-steps">${p.how.map(s => `<li>${s}</li>`).join('')}</ol></div>`).join('')}</details>` : ''}
        <div class="mm-actions"><button class="btn primary" data-a="again">↺ Rejouer</button></div></div>`;
      screen.querySelector('[data-a="again"]').onclick = start;
    }
    showBest(); intro();
    return wrap;
  }

  window.Mental = { GEN, LABELS, generate, fmt, createExample, createDrill };
})();

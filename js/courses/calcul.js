/* Parcours : Calcul mental — des additions aux pourcentages */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'calcul',
  title: 'Calcul mental',
  icon: '🧮',
  color: '#ffb703',
  tagline: 'Calculer vite et de tête : les astuces des pros, et des séries chronométrées pour battre tes records.',
  description: 'Un parcours en 4 niveaux : additions et soustractions, tables de multiplication, astuces pour × 5, × 9, × 11 ou × 25, divisions, pourcentages, carrés, fractions et estimations. Chaque astuce est expliquée pas à pas, puis tu t\'entraînes en séries chronométrées avec un pavé numérique, idéal sur téléphone.',
  banner: { icon: '⚡', title: 'Le sprint de 60 secondes', text: 'Un mélange de calculs, une minute chrono : combien peux-tu en réussir ?', href: '#/calcul/defi' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'Additions, soustractions et tables de multiplication.' },
    { id: 'intermediaire', icon: '✖️', title: 'Intermédiaire', description: 'Les astuces de multiplication, les divisions et les pourcentages.' },
    { id: 'avance', icon: '📈', title: 'Avancé', description: 'Hausses et baisses, carrés, fractions et décimaux.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Multiplications à 2 chiffres, estimations et défis chronométrés.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'bases', level: 'debutant', duration: '10 min',
      title: 'Les bases du calcul mental',
      summary: 'Décomposer, arrondir, et connaître ses « amis de 10 ».',
      blocks: [
        { type: 'text', html: `
          <p>Le calcul mental n'est pas un don : c'est un ensemble de <strong>techniques</strong> qui s'apprennent. Les personnes qui calculent vite ne font pas les mêmes calculs que sur papier : elles <strong>transforment</strong> le calcul en un calcul plus simple.</p>
          <h3>Les trois idées clés</h3>
          <ol>
            <li><strong>Décomposer</strong> : 47 + 38, c'est 47 + 30 + 8. On traite un morceau à la fois.</li>
            <li><strong>Arrondir puis corriger</strong> : 47 + 39, c'est 47 + 40 − 1. Les nombres ronds sont faciles.</li>
            <li><strong>Travailler de gauche à droite</strong> : contrairement à l'addition posée, on commence par les grands nombres (centaines, dizaines). On a ainsi très vite une bonne idée du résultat.</li>
          </ol>
          <h3>Les amis de 10</h3>
          <p>Tout repose sur les paires qui font 10 : <strong>1+9, 2+8, 3+7, 4+6, 5+5</strong>. Elles doivent devenir instantanées. Exemple : 8 + 7 = 8 + 2 + 5 = 15 (on « complète » à 10 d'abord).</p>` },
        { type: 'mathdrill', gen: 'add10', count: 15, title: '⏱ Les amis de 10', prompt: 'Échauffement : trouve le nombre manquant le plus vite possible.' },
        { type: 'quiz', questions: [
          { q: '47 + 39, c\'est comme…', options: ['47 + 40 − 1', '47 + 40 + 1', '47 + 30 − 9'], answer: 0 },
          { q: 'Dans quel sens calcule-t-on de tête ?', options: ['De gauche à droite (les grands nombres d\'abord)', 'De droite à gauche, comme à l\'écrit', 'Peu importe'], answer: 0 },
          { q: '6 + ? = 10', options: ['3', '4', '6'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'additions', level: 'debutant', duration: '15 min',
      title: 'Les additions',
      summary: 'Additionner des nombres à 2 et 3 chiffres sans poser l\'opération.',
      blocks: [
        { type: 'text', html: `
          <p>Pour additionner deux nombres, garde le premier entier et ajoute le second <strong>morceau par morceau</strong> : d'abord les dizaines, puis les unités.</p>
          <p>Quand le second nombre se termine par 7, 8 ou 9, il est souvent plus rapide d'<strong>arrondir</strong> : 56 + 28 = 56 + 30 − 2 = 84.</p>` },
        { type: 'mathexample', gen: 'add2' },
        { type: 'mathdrill', gen: 'add2', count: 10, title: '⏱ Série : additions à 2 chiffres' },
        { type: 'mathexample', gen: 'add3' },
        { type: 'mathdrill', gen: 'add3', count: 8, title: '⏱ Série : additions à 3 chiffres', prompt: 'Centaines, dizaines, unités : un morceau à la fois.' }
      ]
    },
    {
      id: 'soustractions', level: 'debutant', duration: '15 min',
      title: 'Les soustractions',
      summary: 'Retirer par morceaux, compléter, et les compléments à 100.',
      blocks: [
        { type: 'text', html: `
          <p>Trois méthodes, à choisir selon les nombres :</p>
          <ul>
            <li><strong>Retirer par morceaux</strong> : 83 − 47 = 83 − 40 − 7 = 43 − 7 = 36.</li>
            <li><strong>Compter l'écart</strong>, comme un commerçant qui rend la monnaie : de 47 à 50, il y a 3 ; de 50 à 83, il y a 33 ; total 36. Idéal quand les deux nombres sont proches.</li>
            <li><strong>Arrondir</strong> : 412 − 198 = 412 − 200 + 2 = 214.</li>
          </ul>
          <h3>Les compléments à 100</h3>
          <p>Combien faut-il ajouter à 37 pour faire 100 ? Astuce : <strong>les dizaines vont à 9, les unités vont à 10</strong>. 3 → 6 et 7 → 3 : la réponse est 63. Très utile pour rendre la monnaie !</p>` },
        { type: 'mathexample', gen: 'comp100' },
        { type: 'mathdrill', gen: 'comp100', count: 10, title: '⏱ Série : compléments à 100' },
        { type: 'mathdrill', gen: 'sub2', count: 10, title: '⏱ Série : soustractions' },
        { type: 'mathexample', gen: 'sub3' },
        { type: 'mathdrill', gen: 'sub3', count: 8, title: '⏱ Série : soustractions à 3 chiffres', prompt: 'Arrondis le second nombre à la centaine, puis corrige.' }
      ]
    },
    {
      id: 'tables', level: 'debutant', duration: '20 min',
      title: 'Les tables de multiplication',
      summary: 'Les astuces pour ne plus jamais hésiter, et un sprint pour les automatiser.',
      blocks: [
        { type: 'text', html: `
          <p>Les tables sont la fondation de tout le reste. Bonne nouvelle : il y a moins à apprendre qu'on le croit.</p>
          <ul>
            <li><strong>L'ordre ne compte pas</strong> : 7 × 8 = 8 × 7. Ça divise le travail par deux.</li>
            <li><strong>× 2</strong> = double, <strong>× 4</strong> = double du double, <strong>× 8</strong> = double du double du double.</li>
            <li><strong>× 5</strong> = la moitié de × 10 : 7 × 5 = 70 ÷ 2 = 35.</li>
            <li><strong>× 9</strong> = × 10 moins une fois : 7 × 9 = 70 − 7 = 63. Les chiffres du résultat font toujours 9 (6 + 3).</li>
            <li>Il ne reste alors que quelques résultats « durs » à retenir par cœur : <strong>6 × 7 = 42, 6 × 8 = 48, 7 × 7 = 49, 7 × 8 = 56</strong> (5, 6, 7, 8 : « 56 = 7 × 8 »).</li>
          </ul>` },
        { type: 'mathexample', gen: 'tables' },
        { type: 'mathdrill', gen: 'tables', tables: [6, 7, 8, 9], count: 15, title: '⏱ Série : les tables difficiles (6 à 9)' },
        { type: 'mathdrill', gen: 'tables', mode: 'sprint', time: 60, target: 20, title: '⚡ Sprint : toutes les tables', prompt: 'Objectif : 20 bonnes réponses en une minute. Les pros en font plus de 40 !' },
        { type: 'mathdrill', gen: 'div', count: 12, title: '⏱ Série : les tables à l\'envers (divisions)' }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'astuces-multiplication', level: 'intermediaire', duration: '25 min',
      title: 'Les astuces de multiplication',
      summary: '× 5, × 9, × 11 et × 25 en un clin d\'œil.',
      blocks: [
        { type: 'table', headers: ['Multiplier par…', 'C\'est comme…', 'Exemple'], rows: [
          ['5', '× 10 puis ÷ 2', '48 × 5 = 480 ÷ 2 = 240'],
          ['25', '÷ 4 puis × 100', '36 × 25 = 9 × 100 = 900'],
          ['50', '÷ 2 puis × 100', '18 × 50 = 9 × 100 = 900'],
          ['9', '× 10 moins une fois', '23 × 9 = 230 − 23 = 207'],
          ['11', 'écarter les chiffres et mettre leur somme au milieu', '34 × 11 = 3 (3+4) 4 = 374'],
          ['99', '× 100 moins une fois', '12 × 99 = 1 200 − 12 = 1 188']
        ] },
        { type: 'mathexample', gen: 'mul5' },
        { type: 'mathexample', gen: 'mul11', title: '💡 Exemple : × 11 (attention à la retenue quand la somme dépasse 9 : 78 × 11 = 858)' },
        { type: 'mathexample', gen: 'mul25' },
        { type: 'mathdrill', gens: ['mul5', 'mul9', 'mul11', 'mul25'], count: 12, title: '⏱ Série : les quatre astuces mélangées' },
        { type: 'text', html: `<h3>Doubler et diviser par deux</h3><p>Une astuce générale : on peut <strong>doubler un nombre et diviser l'autre par deux</strong> sans changer le résultat. 16 × 35 = 8 × 70 = 4 × 140 = 560. Très pratique avec les nombres pairs !</p>` },
        { type: 'mathdrill', gen: 'double', count: 10, title: '⏱ Série : doubles et moitiés' }
      ]
    },
    {
      id: 'multiplier', level: 'intermediaire', duration: '20 min',
      title: 'Multiplier un nombre à 2 chiffres',
      summary: 'La distributivité : découper un nombre en dizaines et unités.',
      blocks: [
        { type: 'text', html: `
          <p>Pour calculer 47 × 6, on découpe 47 en 40 + 7 : <strong>40 × 6 = 240</strong>, <strong>7 × 6 = 42</strong>, total <strong>282</strong>. C'est la <strong>distributivité</strong> : chaque morceau est multiplié séparément, puis on additionne.</p>
          <p>Quand un nombre est tout près d'un nombre rond, on l'utilise : 98 × 7 = 100 × 7 − 2 × 7 = 700 − 14 = 686. Ou 49 × 6 = 50 × 6 − 6 = 294.</p>` },
        { type: 'mathexample', gen: 'mul2x1' },
        { type: 'mathdrill', gen: 'mul2x1', count: 10, title: '⏱ Série : 2 chiffres × 1 chiffre' },
        { type: 'mathexample', gen: 'near' },
        { type: 'mathdrill', gen: 'near', count: 10, title: '⏱ Série : près d\'un nombre rond' }
      ]
    },
    {
      id: 'divisions', level: 'intermediaire', duration: '20 min',
      title: 'Les divisions et la divisibilité',
      summary: 'Diviser par 4, 5, 25 ou 50 facilement, et reconnaître les nombres divisibles.',
      blocks: [
        { type: 'text', html: `
          <ul>
            <li><strong>÷ 2</strong> : la moitié. <strong>÷ 4</strong> : la moitié de la moitié. <strong>÷ 8</strong> : trois fois la moitié.</li>
            <li><strong>÷ 5</strong> = × 2 puis ÷ 10 : 135 ÷ 5 = 270 ÷ 10 = 27.</li>
            <li><strong>÷ 25</strong> = ÷ 100 puis × 4 : 350 ÷ 25 = 3,5 × 4 = 14.</li>
            <li><strong>÷ 50</strong> = ÷ 100 puis × 2.</li>
          </ul>` },
        { type: 'table', headers: ['Un nombre est divisible par…', 'si…', 'Exemple'], rows: [
          ['2', 'il se termine par 0, 2, 4, 6 ou 8', '358'],
          ['3', 'la somme de ses chiffres est divisible par 3', '471 : 4 + 7 + 1 = 12'],
          ['4', 'ses deux derniers chiffres forment un nombre divisible par 4', '1 316 : 16'],
          ['5', 'il se termine par 0 ou 5', '845'],
          ['9', 'la somme de ses chiffres est divisible par 9', '738 : 7 + 3 + 8 = 18'],
          ['10', 'il se termine par 0', '1 270']
        ] },
        { type: 'mathexample', gen: 'divtrick' },
        { type: 'mathdrill', gen: 'divtrick', count: 10, title: '⏱ Série : ÷ 4, ÷ 5, ÷ 25 et ÷ 50' },
        { type: 'quiz', questions: [
          { q: '492 est-il divisible par 3 ?', options: ['Oui (4 + 9 + 2 = 15)', 'Non'], answer: 0 },
          { q: '1 234 est-il divisible par 4 ?', options: ['Oui', 'Non (34 n\'est pas divisible par 4)'], answer: 1 },
          { q: '5 832 est-il divisible par 9 ?', options: ['Oui (5 + 8 + 3 + 2 = 18)', 'Non'], answer: 0 },
          { q: 'Diviser par 5, c\'est comme…', options: ['× 2 puis ÷ 10', '÷ 10 puis ÷ 2', '× 5 puis ÷ 100'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'pourcentages', level: 'intermediaire', duration: '25 min',
      title: 'Les pourcentages',
      summary: 'Calculer 10 %, 25 %, 15 %… de tête, et l\'astuce de l\'échange.',
      blocks: [
        { type: 'text', html: `
          <p>« 20 % de 80 » veut dire « 20 pour 100 de 80 », soit 80 × 20 ÷ 100 = 16. Mais de tête, on part toujours de pourcentages simples :</p>` },
        { type: 'table', headers: ['Pourcentage', 'Méthode', 'Exemple avec 240'], rows: [
          ['50 %', 'la moitié', '120'],
          ['25 %', 'la moitié de la moitié', '60'],
          ['10 %', '÷ 10 (on décale la virgule)', '24'],
          ['5 %', 'la moitié de 10 %', '12'],
          ['1 %', '÷ 100', '2,4'],
          ['20 %, 30 %…', '2 × 10 %, 3 × 10 %…', '48, 72'],
          ['15 %', '10 % + 5 %', '24 + 12 = 36'],
          ['75 %', 'le total moins 25 %', '240 − 60 = 180']
        ] },
        { type: 'callout', variant: 'key', title: 'L\'astuce de l\'échange', html: '<p><strong>x % de y = y % de x</strong>. Exemple : 8 % de 50, c\'est difficile… mais 50 % de 8, c\'est 4 ! Les deux sont égaux.</p>' },
        { type: 'mathexample', gen: 'pct' },
        { type: 'mathdrill', gen: 'pct', count: 12, title: '⏱ Série : pourcentages', prompt: 'Les réponses peuvent être décimales : utilise la virgule du pavé.' }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'hausses-baisses', level: 'avance', duration: '20 min',
      title: 'Hausses, baisses et soldes',
      summary: 'Prix soldés, augmentations, coefficients multiplicateurs et pièges.',
      blocks: [
        { type: 'text', html: `
          <p>Un prix de 80 € réduit de 25 % : 25 % de 80 = 20, donc 80 − 20 = <strong>60 €</strong>.</p>
          <h3>Le coefficient multiplicateur</h3>
          <p>Baisser de 25 %, c'est garder 75 % : 80 × 0,75 = 60. Augmenter de 20 %, c'est multiplier par 1,2. C'est la méthode la plus rapide pour enchaîner plusieurs évolutions.</p>` },
        { type: 'callout', variant: 'warn', title: 'Le piège des évolutions successives', html: '<ul><li>Une baisse de 20 % suivie d\'une autre baisse de 20 % ne fait <strong>pas</strong> −40 % : 0,8 × 0,8 = 0,64, soit <strong>−36 %</strong>.</li><li>Une hausse de 50 % suivie d\'une baisse de 50 % ne ramène pas au prix de départ : 100 → 150 → 75 !</li><li>Après une baisse de 20 %, il faut une hausse de <strong>25 %</strong> pour revenir au prix initial (80 × 1,25 = 100).</li></ul>' },
        { type: 'mathexample', gen: 'pctchange' },
        { type: 'mathdrill', gen: 'pctchange', count: 10, title: '⏱ Série : prix après hausse ou baisse' },
        { type: 'quiz', questions: [
          { q: 'Baisser un prix de 30 %, c\'est le multiplier par…', options: ['0,7', '0,3', '1,3'], answer: 0 },
          { q: 'Deux baisses successives de 10 % font…', options: ['−19 %', '−20 %', '−21 %'], answer: 0 },
          { q: 'Un article à 100 € augmente de 10 % puis baisse de 10 %. Il coûte…', options: ['99 €', '100 €', '101 €'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'carres', level: 'avance', duration: '20 min',
      title: 'Les carrés et les identités remarquables',
      summary: 'Les carrés finissant par 5, les carrés de 11 à 25, et 23 × 17 en 3 secondes.',
      blocks: [
        { type: 'text', html: `
          <h3>Les carrés qui finissent par 5</h3>
          <p>Multiplie le chiffre des dizaines par son suivant, puis écris <strong>25</strong> derrière : 35² → 3 × 4 = 12 → <strong>1 225</strong>. 75² → 7 × 8 = 56 → <strong>5 625</strong>.</p>` },
        { type: 'mathdrill', gen: 'sq5', count: 8, title: '⏱ Série : carrés finissant par 5' },
        { type: 'text', html: `
          <h3>Les carrés de 11 à 25</h3>
          <p>À apprendre par cœur, ils servent partout : 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625. Pour les retrouver : (a + b)² = a² + 2ab + b². Exemple : 23² = 400 + 120 + 9 = 529.</p>
          <h3>Les produits « symétriques »</h3>
          <p>Quand deux nombres sont à égale distance d'un nombre rond : <strong>(a + b)(a − b) = a² − b²</strong>. 23 × 17 = 20² − 3² = 400 − 9 = <strong>391</strong>.</p>` },
        { type: 'mathexample', gen: 'diffsq' },
        { type: 'mathdrill', gens: ['sq', 'diffsq'], count: 10, title: '⏱ Série : carrés et produits symétriques' }
      ]
    },
    {
      id: 'fractions-decimaux', level: 'avance', duration: '20 min',
      title: 'Fractions et nombres décimaux',
      summary: 'Les équivalences à connaître : 0,25 = 1/4, 0,125 = 1/8…',
      blocks: [
        { type: 'table', headers: ['Fraction', 'Décimal', 'Pourcentage'], rows: [
          ['1/2', '0,5', '50 %'], ['1/3', '≈ 0,333', '≈ 33,3 %'], ['1/4', '0,25', '25 %'], ['3/4', '0,75', '75 %'],
          ['1/5', '0,2', '20 %'], ['1/8', '0,125', '12,5 %'], ['1/10', '0,1', '10 %']
        ] },
        { type: 'text', html: `
          <ul>
            <li><strong>3/4 de 60</strong> : on divise par 4 (15), puis on multiplie par 3 (45).</li>
            <li><strong>× 0,5</strong> = ÷ 2, et <strong>÷ 0,5</strong> = × 2 (combien de demis dans 7 ? 14).</li>
            <li><strong>× 0,25</strong> = ÷ 4, <strong>× 1,5</strong> = le nombre plus sa moitié.</li>
            <li>Pour additionner des décimaux, sépare les unités et les dixièmes : 3,7 + 4,8 = 7 + 1,5 = 8,5.</li>
          </ul>` },
        { type: 'mathexample', gen: 'frac' },
        { type: 'mathdrill', gen: 'frac', count: 10, title: '⏱ Série : fractions d\'un nombre' },
        { type: 'mathdrill', gen: 'dec', count: 10, title: '⏱ Série : nombres décimaux', prompt: 'Utilise la virgule du pavé pour les réponses décimales.' }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'deux-chiffres', level: 'expert', duration: '25 min',
      title: 'Multiplier deux nombres à 2 chiffres',
      summary: 'Le vrai défi du calcul mental : découper, retenir, additionner.',
      blocks: [
        { type: 'text', html: `
          <p>Pour 34 × 27, garde le premier nombre entier et découpe le second : 34 × 20 = 680, puis 34 × 7 = 238, total <strong>918</strong>.</p>
          <ul>
            <li>Choisis de découper le nombre qui donne les calculs les plus simples (souvent celui qui a le plus petit chiffre des unités).</li>
            <li>Garde le résultat intermédiaire en tête en le <strong>répétant</strong> à voix basse pendant le second calcul.</li>
            <li>Cherche toujours un raccourci d'abord : nombre rond tout proche (29 × 34 = 30 × 34 − 34), doubler/diviser par deux (16 × 45 = 8 × 90), produit symétrique (32 × 28 = 900 − 4).</li>
          </ul>` },
        { type: 'mathexample', gen: 'mul2x2' },
        { type: 'mathdrill', gen: 'mul2x2', count: 6, title: '⏱ Série : 2 chiffres × 2 chiffres', prompt: 'Prends ton temps : la justesse compte plus que la vitesse.' }
      ]
    },
    {
      id: 'estimer', level: 'expert', duration: '15 min',
      title: 'Estimer et vérifier',
      summary: 'Les ordres de grandeur, pour repérer une erreur en un coup d\'œil.',
      blocks: [
        { type: 'text', html: `
          <p>Souvent, on n'a pas besoin du résultat exact mais d'un <strong>ordre de grandeur</strong> : arrondis chaque nombre à un seul chiffre significatif.</p>
          <ul>
            <li>48 × 21 ≈ 50 × 20 = 1 000 (exact : 1 008).</li>
            <li>Un caddie de 7 articles autour de 4 € ≈ 28 €.</li>
            <li>612 ÷ 29 ≈ 600 ÷ 30 = 20.</li>
          </ul>
          <h3>Vérifier un résultat</h3>
          <ul>
            <li><strong>Le chiffre des unités</strong> : 37 × 43 se termine forcément par 1 (7 × 3 = 21).</li>
            <li><strong>La parité</strong> : pair × n'importe quoi = pair.</li>
            <li><strong>La preuve par 9</strong> : on remplace chaque nombre par la somme de ses chiffres (répétée jusqu'à un seul chiffre). Le calcul doit « marcher » aussi sur ces petits nombres. Elle détecte beaucoup d'erreurs, mais pas toutes (par exemple deux chiffres inversés).</li>
          </ul>` },
        { type: 'quiz', questions: [
          { q: 'Quelle est la meilleure estimation de 398 × 51 ?', options: ['≈ 20 000', '≈ 2 000', '≈ 200 000'], answer: 0 },
          { q: 'Par quel chiffre se termine 26 × 34 ?', options: ['4', '6', '8'], answer: 0 },
          { q: 'Quelqu\'un annonce 47 × 52 = 2 345. C\'est…', options: ['Forcément faux : le résultat doit être pair', 'Juste', 'Impossible à dire'], answer: 0 },
          { q: '3 articles à 19,90 € coûtent environ…', options: ['60 €', '50 €', '70 €'], answer: 0 },
          { q: '1 197 ÷ 3 ≈ ?', options: ['400', '40', '4 000'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'defi', level: 'expert', duration: 'Libre',
      title: 'Les défis chronométrés',
      summary: 'Des sprints et un marathon qui mélangent toutes les techniques.',
      blocks: [
        { type: 'text', html: `
          <p>Pour progresser, rien ne vaut la <strong>régularité</strong> : 5 minutes par jour suffisent. Fais un sprint chaque jour et essaie de battre ton record : il est enregistré sur ton appareil.</p>
          <p>Le célèbre <strong>Mental Calculation World Cup</strong> réunit les meilleurs calculateurs du monde : ils multiplient des nombres à 8 chiffres de tête et calculent des racines carrées de nombres à 6 chiffres… Tout commence par les techniques de ce parcours !</p>` },
        { type: 'mathdrill', mode: 'sprint', time: 60, target: 12, gens: ['add2', 'sub2', 'tables', 'mul5', 'mul11', 'comp100', 'double'], title: '⚡ Sprint : le mélange classique', prompt: 'Additions, soustractions, tables et astuces : objectif 12 en une minute.' },
        { type: 'mathdrill', mode: 'sprint', time: 60, target: 8, gens: ['pct', 'pctchange', 'frac', 'divtrick', 'sq5', 'near', 'mul25'], title: '⚡ Sprint : niveau expert', prompt: 'Pourcentages, fractions, carrés et nombres ronds : objectif 8 en une minute.' },
        { type: 'mathdrill', count: 20, gens: ['add2', 'add3', 'sub2', 'sub3', 'tables', 'mul9', 'mul11', 'mul25', 'mul2x1', 'divtrick', 'pct', 'frac', 'sq5', 'diffsq'], title: '🏃 Marathon : 20 calculs variés', prompt: 'Un peu de tout : 16 bonnes réponses pour valider, et ton meilleur temps est enregistré.' }
      ]
    }
  ]
});

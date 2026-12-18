/* Parcours : Rubik's Cube — de la première résolution à la méthode CFOP */
window.COURSES = window.COURSES || [];
(function () {
  // ---- Algorithmes de référence (orientation : jaune en haut, vert devant) ----
  const PLL = [
    { name: 'Ua', alg: "R U' R U R U R U' R' U' R2", note: 'Permutation de 3 arêtes. Cherche le côté entièrement résolu (le « bloc ») et place-le derrière.', group: 'Arêtes' },
    { name: 'Ub', alg: "R2 U R U R' U' R' U' R' U R'", note: 'Le miroir de Ua : 3 arêtes tournent dans l\'autre sens. Côté résolu derrière.', group: 'Arêtes' },
    { name: 'H', alg: 'M2 U M2 U2 M2 U M2', note: 'Les arêtes opposées s\'échangent : les quatre côtés ont des « phares » avec, au milieu, l\'arête de la couleur opposée.', group: 'Arêtes' },
    { name: 'Z', alg: "M' U M2 U M2 U M' U2 M2", note: 'Deux paires d\'arêtes voisines s\'échangent : les quatre côtés ont des phares, avec au milieu une arête de couleur voisine (pas opposée, contrairement au H).', group: 'Arêtes' },
    { name: 'Aa', alg: "x R' U R' D2 R U' R' D2 R2 x'", note: 'Permutation de 3 coins. Repère les « phares » (deux coins de même couleur sur un côté) et place-les derrière.', group: 'Coins' },
    { name: 'Ab', alg: "x R2 D2 R U R' D2 R U' R x'", note: 'Miroir de Aa. Phares à droite.', group: 'Coins' },
    { name: 'E', alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x", note: 'Les coins s\'échangent deux à deux en diagonale : aucun côté n\'a de phares.', group: 'Coins' },
    { name: 'T', alg: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'Un des plus utiles : échange deux coins et deux arêtes. Phares à gauche ; à droite, deux « barres » (coin + arête de même couleur) devant et derrière.', group: 'Adjacents' },
    { name: 'F', alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", note: 'Ressemble au T. Un côté entièrement résolu à gauche.', group: 'Adjacents' },
    { name: 'Ja', alg: "R' U L' U2 R U' R' U2 R L", note: 'Un côté entier est déjà résolu : place-le devant. Les autres côtés montrent des barres.', group: 'Adjacents' },
    { name: 'Jb', alg: "R U R' F' R U R' U' R' F R2 U' R'", note: 'Le cousin du T : un côté entier est résolu, place-le à gauche.', group: 'Adjacents' },
    { name: 'Ra', alg: "R U' R' U' R U R D R' U' R D' R' U2 R'", note: 'Phares à gauche et une barre (coin + arête de même couleur) devant.', group: 'Adjacents' },
    { name: 'Rb', alg: "R2 F R U R U' R' F' R U2 R' U2 R", note: 'Miroir de Ra : phares à gauche et une barre derrière.', group: 'Adjacents' },
    { name: 'Ga', alg: "R2 U R' U R' U' R U' R2 U' D R' U R D'", note: 'Les G sont les plus difficiles à reconnaître : cherche les phares et une paire coin-arête formée.', group: 'G' },
    { name: 'Gb', alg: "R' U' R U D' R2 U R' U R U' R U' R2 D", note: 'Phares et paire coin-arête formée à côté.', group: 'G' },
    { name: 'Gc', alg: "R2 U' R U' R U R' U R2 U D' R U' R' D", note: 'Miroir de Ga.', group: 'G' },
    { name: 'Gd', alg: "R U R' U' D R2 U' R U' R' U R' U R2 D'", note: 'Miroir de Gb.', group: 'G' },
    { name: 'V', alg: "R' U R' U' y R' F' R2 U' R' U R' F R F", note: 'Échange de deux coins en diagonale et de deux arêtes : un bloc 2x2 en diagonale.', group: 'Diagonaux' },
    { name: 'Y', alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", note: 'Échange de deux coins en diagonale : utilisé aussi dans la PLL en deux étapes.', group: 'Diagonaux' },
    { name: 'Na', alg: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'", note: 'Rare (1/72). Deux « escaliers » de couleurs.', group: 'Diagonaux' },
    { name: 'Nb', alg: "R' U R U' R' F' U' F R U R' F R' F' R U' R", note: 'Miroir de Na.', group: 'Diagonaux' }
  ];

  const EOLL = [
    { name: 'Point', alg: "F R U R' U' F' f R U R' U' f'", note: 'Aucune arête jaune sur le dessus.' },
    { name: 'Ligne', alg: "F R U R' U' F'", note: 'Deux arêtes jaunes alignées : place la ligne horizontalement.' },
    { name: 'Petit L', alg: "f R U R' U' f'", note: 'Deux arêtes voisines : place le L derrière à gauche (à 9 h et 12 h).' }
  ];
  const OCLL = [
    { name: 'Sune', alg: "R U R' U R U2 R'", note: 'Un seul coin jaune dessus, devant à gauche ; le jaune du coin avant-droit regarde devant. Forme d\'un « poisson ».' },
    { name: 'Anti-Sune', alg: "R U2 R' U' R U' R'", note: 'Un seul coin jaune dessus, derrière à droite ; le jaune du coin avant-gauche regarde devant.' },
    { name: 'H (double phares)', alg: "R U R' U R U' R' U R U2 R'", note: 'Aucun coin jaune dessus ; deux paires de jaunes face à face sur les côtés.' },
    { name: 'Pi', alg: "R U2 R2 U' R2 U' R2 U2 R", note: 'Aucun coin jaune dessus ; une paire à gauche, et deux jaunes « séparés » sur les côtés.' },
    { name: 'Phares (U)', alg: "R2 D' R U2 R' D R U2 R", note: 'Deux coins jaunes dessus, côte à côte devant ; les deux autres regardent derrière (les « phares »).' },
    { name: 'T (Caméléon)', alg: "r U R' U' r' F R F'", note: 'Deux coins jaunes dessus, côte à côte à droite ; les deux autres regardent devant et derrière.' },
    { name: 'L (Nœud papillon)', alg: "F' r U R' U' r' F R", note: 'Deux coins jaunes dessus, en diagonale.' }
  ];

  window.COURSES.push({
    id: 'rubiks',
    title: 'Rubik\'s Cube',
    icon: '🧊',
    color: '#a77bff',
    tagline: 'Résous ton premier cube, puis apprends la méthode CFOP des speedcubers.',
    description: 'Un parcours en 4 niveaux avec un cube 3D interactif : méthode débutant pas à pas, CFOP, les 21 PLL, le look-ahead et l\'entraînement chronométré.',
    banner: { icon: '⏱️', title: 'Chronomètre et simulateur', text: 'Mélanges officiels, moyennes de 5 et de 12, et un cube virtuel pour tester tous les algorithmes.', href: '#/rubiks/chrono-simulateur' },
    levels: [
      { id: 'debutant', icon: '🌱', title: 'Débutant : la méthode couche par couche', description: 'Comprendre le cube et le résoudre en 7 étapes avec seulement quelques algorithmes.' },
      { id: 'intermediaire', icon: '⚡', title: 'Intermédiaire : vers la CFOP', description: 'Chronomètre, prise en main, croix efficace, F2L intuitif et dernière couche en 4 algorithmes.' },
      { id: 'avance', icon: '🧠', title: 'Avancé', description: 'Les 21 PLL, l\'OLL complète et le look-ahead pour enchaîner sans pauses.' },
      { id: 'expert', icon: '🏆', title: 'Expert', description: 'Autres méthodes, compétitions officielles et plan d\'entraînement vers le top.' }
    ],
    lessons: [
      /* ======================= DÉBUTANT ======================= */
      {
        id: 'decouvrir', level: 'debutant', duration: '10 min',
        title: 'Découvrir le cube',
        summary: 'Centres, arêtes et coins : comprendre comment le cube est construit.',
        blocks: [
          { type: 'text', html: `
            <p>Le Rubik's Cube 3x3 compte <strong>26 pièces visibles</strong>, de trois types :</p>
            <ul>
              <li><strong>6 centres</strong> (1 couleur) : ils ne bougent jamais les uns par rapport aux autres. <strong>Le centre définit la couleur de sa face.</strong></li>
              <li><strong>12 arêtes</strong> (2 couleurs) : entre deux centres.</li>
              <li><strong>8 coins</strong> (3 couleurs) : aux angles.</li>
            </ul>
            <p>Conséquence importante : on ne résout pas « des faces », on <strong>place des pièces</strong>. Une arête blanc-vert a une seule place possible : entre le centre blanc et le centre vert.</p>
            <h3>Les couleurs opposées</h3>
            <p>Sur un cube standard : <strong>blanc ↔ jaune</strong>, <strong>vert ↔ bleu</strong>, <strong>rouge ↔ orange</strong>. Dans ce cours, on tient le cube avec le <strong>jaune en haut</strong>, le <strong>blanc en bas</strong> et le <strong>vert devant</strong> (l'orange est alors à droite).</p>` },
          { type: 'cube', setup: '', net: true, title: 'Le cube résolu', caption: 'Fais glisser le cube pour le tourner. Le patron en dessous montre les 6 faces à plat : haut (jaune), gauche, avant, droite, arrière, bas (blanc).' },
          { type: 'callout', variant: 'tip', title: 'Combien de combinaisons ?', html: '<p>Environ <strong>43 trillions</strong> (43 × 10<sup>18</sup>) de positions possibles. Pourtant, n\'importe quelle position peut être résolue en <strong>20 mouvements maximum</strong> (le « nombre de Dieu », démontré en 2010).</p>' },
          { type: 'quiz', questions: [
            { q: 'Quelles pièces ne bougent jamais les unes par rapport aux autres ?', options: ['Les coins', 'Les centres', 'Les arêtes'], answer: 1 },
            { q: 'Combien de couleurs a une arête ?', options: ['1', '2', '3'], answer: 1 },
            { q: 'Quelle couleur est opposée au blanc ?', options: ['Le jaune', 'Le bleu', 'L\'orange'], answer: 0 },
            { q: 'Où doit aller l\'arête blanc-rouge ?', options: ['N\'importe où sur la face blanche', 'Entre le centre blanc et le centre rouge', 'Dans un coin'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'notation', level: 'debutant', duration: '15 min',
        title: 'La notation des mouvements',
        summary: 'Lire et exécuter R, U, F, L, D, B et leurs variantes.',
        blocks: [
          { type: 'text', html: `
            <p>Chaque lettre désigne une face, qu'on tourne d'un quart de tour <strong>dans le sens des aiguilles d'une montre, en regardant cette face en face</strong>.</p>` },
          { type: 'table', headers: ['Lettre', 'Face', 'Lettre', 'Face'], rows: [
            ['<code>R</code>', 'Right : droite', '<code>L</code>', 'Left : gauche'],
            ['<code>U</code>', 'Up : haut', '<code>D</code>', 'Down : bas'],
            ['<code>F</code>', 'Front : avant', '<code>B</code>', 'Back : arrière']
          ] },
          { type: 'text', html: `
            <ul>
              <li>Une apostrophe signifie le <strong>sens inverse</strong> : <code>R'</code> (« R prime »).</li>
              <li>Un 2 signifie un <strong>demi-tour</strong> : <code>U2</code>.</li>
              <li>En minuscule, on tourne <strong>deux couches</strong> à la fois : <code>r</code>, <code>f</code>…</li>
              <li><code>M</code> est la tranche du milieu (entre L et R), dans le sens de L.</li>
              <li><code>x</code>, <code>y</code>, <code>z</code> font pivoter <strong>tout le cube</strong> (comme R, U et F).</li>
            </ul>` },
          { type: 'cubealg', alg: "R U R' U'", setup: '', title: 'Le « sexy move » : R U R\' U\'', caption: 'L\'enchaînement le plus célèbre du cube. Clique sur « Lecture » ou avance mouvement par mouvement. Astuce : <code>R</code> fait monter la face avant à droite.' },
          { type: 'cubeplay', title: 'Exercice 1', solution: 'R', goal: 'solved', prompt: 'Le cube a subi un <code>R\'</code>. Remets-le en place.' },
          { type: 'cubeplay', title: 'Exercice 2', solution: "U' F", goal: 'solved', prompt: 'Résous le cube en deux mouvements : <code>U\'</code> puis <code>F</code>.' },
          { type: 'cubeplay', title: 'Exercice 3', solution: "R U R' U'", goal: 'solved', prompt: 'Exécute l\'algorithme <code>R U R\' U\'</code> pour résoudre le cube.' },
          { type: 'quiz', questions: [
            { q: 'Que signifie U\' ?', options: ['Tourner la face du haut dans le sens horaire', 'Tourner la face du haut dans le sens anti-horaire', 'Tourner la face du haut d\'un demi-tour'], answer: 1 },
            { q: 'Que signifie F2 ?', options: ['Deux faces avant', 'Un demi-tour de la face avant', 'Deux couches avant'], answer: 1 },
            { q: 'Pour R, dans quel sens tourne la face de droite ?', options: ['La face avant monte vers le haut', 'La face avant descend vers le bas'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'croix-blanche', level: 'debutant', duration: '15 min',
        title: 'Étape 1 : la croix blanche',
        summary: 'Placer les 4 arêtes blanches autour du centre blanc, avec la technique de la marguerite.',
        blocks: [
          { type: 'text', html: `
            <p>Objectif : une <strong>croix blanche</strong> sur la face du bas, dont chaque arête est aussi alignée avec le centre de sa face latérale.</p>
            <h3>La technique de la marguerite</h3>
            <ol>
              <li>Tiens le cube <strong>jaune en haut</strong>.</li>
              <li>Amène les 4 arêtes blanches autour du centre jaune, blanc vers le haut : c'est la « marguerite ». Si une arête que tu veux monter prend la place d'une autre, tourne d'abord <code>U</code> pour libérer la place.</li>
              <li>Tourne <code>U</code> jusqu'à ce que la 2e couleur d'une arête de la marguerite soit au-dessus de son centre.</li>
              <li>Fais un demi-tour de cette face (<code>F2</code> si elle est devant) : l'arête descend en bas, à sa place.</li>
              <li>Recommence pour les 4 arêtes.</li>
            </ol>` },
          { type: 'cubeplay', title: 'Descendre une arête', solution: 'F2', goal: 'cross', prompt: 'Une arête de la marguerite est déjà au-dessus de son centre (vert). Fais-la descendre pour compléter la croix.' },
          { type: 'cubeplay', title: 'Aligner puis descendre', solution: "U' F2", goal: 'cross', prompt: 'L\'arête blanc-vert est dans la marguerite, mais pas au-dessus du centre vert. Tourne U pour l\'aligner, puis descends-la.', hint: 'Commence par U\', puis F2.' },
          { type: 'callout', variant: 'tip', title: 'Vérifie ta croix', html: '<p>Une croix blanche n\'est correcte que si chaque arête est aussi de la bonne couleur sur la face latérale. Si deux arêtes sont échangées, refais la marguerite pour ces deux-là.</p>' },
          { type: 'quiz', questions: [
            { q: 'Dans la marguerite, les arêtes blanches entourent…', options: ['Le centre blanc', 'Le centre jaune', 'Le centre vert'], answer: 1 },
            { q: 'Quand faut-il descendre une arête de la marguerite ?', options: ['Tout de suite', 'Quand sa 2e couleur est au-dessus du centre de même couleur', 'À la fin'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'coins-blancs', level: 'debutant', duration: '15 min',
        title: 'Étape 2 : les coins blancs',
        summary: 'Terminer la face blanche (première couronne) avec R U R\' U\'.',
        blocks: [
          { type: 'text', html: `
            <ol>
              <li>Trouve un coin blanc sur la couche du haut.</li>
              <li>Tourne <code>U</code> pour le placer <strong>juste au-dessus de sa place</strong> : en haut à droite devant, entre les deux centres de ses autres couleurs.</li>
              <li>Répète <code>R U R' U'</code> jusqu'à ce que le coin soit bien placé (1, 3 ou 5 fois).</li>
            </ol>
            <p>Si un coin blanc est déjà en bas mais mal placé ou mal tourné, fais une fois <code>R U R' U'</code> pour le remonter.</p>` },
          { type: 'cubealg', alg: "R U R' U' R U R' U' R U R' U'", title: 'Le coin se met en place', caption: 'Ici, il faut répéter trois fois le « sexy move ». Observe le coin en haut à droite devant.' },
          { type: 'cubeplay', title: 'Premier coin', solution: "R U R'", goal: 'layer1', prompt: 'Le coin est au-dessus de sa place. Insère-le : le plus court ici est <code>R U R\'</code> (le début de R U R\' U\').' },
          { type: 'cubeplay', title: 'Répéter le sexy move', solution: "R U R' U' R U R' U' R U R' U'", goal: 'layer1', prompt: 'Le coin est au-dessus de sa place. Répète <code>R U R\' U\'</code> jusqu\'à ce que la face blanche soit complète.' },
          { type: 'quiz', questions: [
            { q: 'Où placer le coin avant de faire R U R\' U\' ?', options: ['En bas à gauche', 'Juste au-dessus de sa place, en haut à droite devant', 'N\'importe où'], answer: 1 },
            { q: 'Combien de fois au maximum faut-il répéter R U R\' U\' ?', options: ['2 fois', '5 fois', '10 fois'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'deuxieme-couronne', level: 'debutant', duration: '20 min',
        title: 'Étape 3 : la deuxième couronne',
        summary: 'Insérer les 4 arêtes du milieu, vers la droite ou vers la gauche.',
        blocks: [
          { type: 'text', html: `
            <ol>
              <li>Cherche une arête <strong>sans jaune</strong> sur la couche du haut.</li>
              <li>Tourne <code>U</code> pour que sa couleur de face (devant) soit au-dessus du centre de même couleur : elle forme un « T » inversé.</li>
              <li>Regarde la couleur du dessus de l'arête : si c'est la couleur du centre de <strong>droite</strong>, insère à droite ; si c'est celle de <strong>gauche</strong>, insère à gauche.</li>
            </ol>` },
          { type: 'table', headers: ['Insertion', 'Algorithme'], rows: [
            ['Vers la droite', '<code>U R U\' R\' U\' F\' U F</code>'],
            ['Vers la gauche', '<code>U\' L\' U L U F U\' F\'</code>']
          ] },
          { type: 'cubealg', alg: "U R U' R' U' F' U F", title: 'Insertion à droite', caption: 'L\'arête vert-orange part de la couche du haut et rejoint sa place entre le vert et l\'orange.' },
          { type: 'cubeplay', title: 'Insère à droite', solution: "U R U' R' U' F' U F", goal: 'f2l', prompt: 'L\'arête devant doit aller à droite. Utilise l\'algorithme d\'insertion à droite.' },
          { type: 'cubeplay', title: 'Insère à gauche', solution: "U' L' U L U F U' F'", goal: 'f2l', prompt: 'Cette fois, l\'arête doit aller à gauche.' },
          { type: 'callout', variant: 'warn', title: 'Arête coincée au milieu ?', html: '<p>Si une arête est déjà dans la couronne du milieu mais mal placée ou retournée, fais l\'algorithme d\'insertion avec n\'importe quelle arête « jaune » pour l\'éjecter vers le haut, puis insère-la correctement.</p>' },
          { type: 'quiz', questions: [
            { q: 'Quelles arêtes vont dans la deuxième couronne ?', options: ['Celles qui contiennent du jaune', 'Celles sans jaune ni blanc', 'Les arêtes blanches'], answer: 1 },
            { q: 'La couleur du dessus de l\'arête est celle du centre de gauche. Tu insères…', options: ['À droite', 'À gauche'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'croix-jaune', level: 'debutant', duration: '10 min',
        title: 'Étape 4 : la croix jaune',
        summary: 'Former une croix jaune sur le dessus avec F R U R\' U\' F\'.',
        blocks: [
          { type: 'text', html: `
            <p>Regarde la face jaune (ignore les coins). Tu vois l'un de ces trois motifs :</p>
            <ul>
              <li><strong>Un point</strong> : fais l'algorithme, puis tu obtiens un L.</li>
              <li><strong>Un L</strong> : tiens le L derrière à gauche (comme 9 h et 12 h sur une horloge), fais l'algorithme : tu obtiens une ligne.</li>
              <li><strong>Une ligne</strong> : tiens-la horizontalement, fais l'algorithme : la croix apparaît.</li>
            </ul>
            <p>Algorithme : <code>F R U R' U' F'</code> (c'est le sexy move « encadré » par F et F').</p>` },
          { type: 'cubealg', alg: "F R U R' U' F'", view: 'top', mask: 'eo', title: 'De la ligne à la croix', caption: 'Vue de dessus : seuls les jaunes des arêtes sont colorés.' },
          { type: 'cubeplay', title: 'Fais la croix jaune', solution: "F R U R' U' F'", goal: 'ycross', prompt: 'La ligne jaune est horizontale : applique <code>F R U R\' U\' F\'</code>.' },
          { type: 'quiz', questions: [
            { q: 'Comment tenir le L avant l\'algorithme ?', options: ['Devant à droite', 'Derrière à gauche', 'Peu importe'], answer: 1 },
            { q: 'Combien de fois au maximum faut-il faire l\'algorithme pour obtenir la croix ?', options: ['1', '3', '6'], answer: 1, explain: 'Point → L → ligne → croix : 3 fois au maximum.' }
          ] }
        ]
      },
      {
        id: 'aretes-jaunes', level: 'debutant', duration: '10 min',
        title: 'Étape 5 : placer les arêtes jaunes',
        summary: 'Aligner les arêtes de la croix jaune avec les centres, grâce au « Sune ».',
        blocks: [
          { type: 'text', html: `
            <ol>
              <li>Tourne <code>U</code> jusqu'à ce qu'au moins deux arêtes soient alignées avec leurs centres.</li>
              <li>Si les deux arêtes correctes sont <strong>voisines</strong> : tiens-les derrière et à droite.</li>
              <li>Si elles sont <strong>opposées</strong> : fais l'algorithme une fois de n'importe où, puis recommence.</li>
            </ol>
            <p>Algorithme (le « Sune ») : <code>R U R' U R U2 R'</code>, suivi d'un <code>U</code>.</p>` },
          { type: 'cubealg', alg: "R U R' U R U2 R' U", view: 'top', title: 'Le Sune échange deux arêtes', caption: 'Les arêtes avant et gauche s\'échangent.' },
          { type: 'cubeplay', title: 'Place les arêtes', solution: "R U R' U R U2 R' U", goal: 'lledges', prompt: 'Les arêtes de droite et de derrière sont bien placées. Applique <code>R U R\' U R U2 R\' U</code>.' },
          { type: 'quiz', questions: [
            { q: 'Où tenir les deux arêtes déjà bien placées (si elles sont voisines) ?', options: ['Devant et à gauche', 'Derrière et à droite', 'En bas'], answer: 1 },
            { q: 'Comment s\'appelle l\'algorithme R U R\' U R U2 R\' ?', options: ['Sune', 'Sexy move', 'T-perm'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'coins-jaunes', level: 'debutant', duration: '10 min',
        title: 'Étape 6 : placer les coins jaunes',
        summary: 'Mettre chaque coin jaune à sa place (même s\'il est mal tourné).',
        blocks: [
          { type: 'text', html: `
            <ol>
              <li>Cherche un coin <strong>bien placé</strong> : ses trois couleurs correspondent aux trois centres qui l'entourent (même s'il est tourné).</li>
              <li>Tiens ce coin <strong>devant à droite</strong>, puis fais l'algorithme. Répète jusqu'à ce que les 4 coins soient bien placés.</li>
              <li>Si aucun coin n'est bien placé, fais l'algorithme une fois depuis n'importe quelle position.</li>
            </ol>
            <p>Algorithme : <code>U R U' L' U R' U' L</code>. Il fait tourner les trois autres coins.</p>` },
          { type: 'cubealg', alg: "U R U' L' U R' U' L", view: 'top', title: 'Rotation de trois coins', caption: 'Le coin devant à droite ne bouge pas, les trois autres tournent.' },
          { type: 'cubeplay', title: 'Place les coins', solution: "U R U' L' U R' U' L", goal: 'solved', prompt: 'Le coin devant à droite est bien placé. Fais tourner les trois autres.' },
          { type: 'quiz', questions: [
            { q: 'Un coin « bien placé » doit-il avoir le jaune vers le haut ?', options: ['Oui', 'Non, il doit juste être entre les bons centres'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'orienter-coins', level: 'debutant', duration: '15 min',
        title: 'Étape 7 : orienter les coins (fin !)',
        summary: 'Tourner les derniers coins avec R\' D\' R D… et terminer le cube.',
        blocks: [
          { type: 'text', html: `
            <ol>
              <li>Tiens un coin mal orienté <strong>devant à droite</strong>, en haut.</li>
              <li>Répète <code>R' D' R D</code> jusqu'à ce que son jaune soit en haut (2 ou 4 fois).</li>
              <li><strong>Ne tourne pas le cube !</strong> Tourne seulement la face du haut <code>U</code> pour amener le coin suivant devant à droite, et recommence.</li>
              <li>Quand tous les coins sont jaunes, tourne <code>U</code> pour finir.</li>
            </ol>` },
          { type: 'callout', variant: 'warn', title: 'Pas de panique !', html: '<p>Pendant cette étape, le bas du cube semble complètement détruit. C\'est normal : il se répare tout seul quand le dernier coin est orienté. L\'erreur classique est de tourner tout le cube au lieu de la face U.</p>' },
          { type: 'cubeplay', title: 'Termine le cube', solution: "R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'", goal: 'solved', prompt: 'Deux coins sont mal tournés. Fais <code>R\' D\' R D</code> deux fois, puis <code>U</code>, puis <code>R\' D\' R D</code> quatre fois, et termine par <code>U\'</code>.', hint: '(R\' D\' R D) ×2, U, (R\' D\' R D) ×4, U\'' },
          { type: 'callout', variant: 'tip', title: '🎉 Félicitations', html: '<p>Tu connais maintenant une méthode complète ! Avec de l\'entraînement, elle permet de résoudre le cube en 1 à 2 minutes. La suite du parcours te fera passer sous la minute, puis bien plus bas.</p>' },
          { type: 'quiz', questions: [
            { q: 'Pendant l\'orientation des coins, que faut-il tourner entre deux coins ?', options: ['Tout le cube', 'Seulement la face du haut (U)', 'La face du bas (D)'], answer: 1 },
            { q: 'Le bas du cube semble détruit pendant l\'étape. Que faire ?', options: ['Recommencer depuis le début', 'Continuer : il se répare à la fin', 'Faire R U R\' U\''], answer: 1 }
          ] }
        ]
      },

      /* ======================= INTERMÉDIAIRE ======================= */
      {
        id: 'chrono-simulateur', level: 'intermediaire', duration: 'Libre',
        title: 'Chronomètre et simulateur',
        summary: 'Mesure tes progrès avec des mélanges officiels et teste tes algorithmes.',
        blocks: [
          { type: 'text', html: `<p>Le chronomètre génère un <strong>mélange aléatoire</strong> (comme en compétition). Applique-le sur ton cube (jaune en haut, vert devant — en compétition on mélange blanc en haut, vert devant), puis chronomètre-toi.</p>
            <p><strong>Moyenne de 5 (ao5)</strong> : on retire le meilleur et le pire temps des 5 derniers et on fait la moyenne des 3 restants. C'est le format des compétitions officielles.</p>` },
          { type: 'cubetimer' },
          { type: 'cubesim' }
        ]
      },
      {
        id: 'materiel-fingertricks', level: 'intermediaire', duration: '10 min',
        title: 'Le matériel et les finger tricks',
        summary: 'Choisir un bon cube et tourner avec les doigts plutôt qu\'avec les poignets.',
        blocks: [
          { type: 'text', html: `
            <h3>Un bon cube change tout</h3>
            <ul>
              <li>Un <strong>speedcube</strong> moderne (marques spécialisées, à partir d'une dizaine d'euros) tourne bien plus facilement qu'un cube de supermarché.</li>
              <li>Les cubes <strong>magnétiques</strong> sont plus stables et plus précis : recommandés dès que possible.</li>
              <li>Le <strong>lubrifiant</strong> à base de silicone et le réglage des tensions améliorent encore la sensation.</li>
            </ul>
            <h3>La prise en main</h3>
            <p>Tiens le cube avec les pouces devant et les autres doigts derrière. Les mouvements se font principalement avec <strong>les doigts</strong> :</p>
            <ul>
              <li><code>U</code> : index droit qui pousse le coin arrière-droit vers la gauche.</li>
              <li><code>U'</code> : index gauche qui pousse vers la droite.</li>
              <li><code>R</code> / <code>R'</code> : poignet droit (le seul mouvement fréquent fait au poignet).</li>
              <li><code>F</code> : pouce droit qui pousse vers le haut, ou index droit en le « tirant ».</li>
              <li><code>D</code> : annulaire gauche qui tire ; <code>D'</code> : annulaire droit.</li>
            </ul>
            <p>Le but : <strong>ne jamais relâcher le cube</strong> et ne jamais changer de prise pendant un algorithme (« regrip »).</p>` },
          { type: 'callout', variant: 'tip', title: 'Exercice', html: '<p>Enchaîne <code>R U R\' U\'</code> 100 fois sans t\'arrêter en cherchant la fluidité, pas la vitesse. C\'est la base de tous les algorithmes rapides.</p>' },
          { type: 'quiz', questions: [
            { q: 'Quel mouvement se fait principalement au poignet ?', options: ['U', 'R', 'D'], answer: 1 },
            { q: 'Qu\'est-ce qu\'un « regrip » ?', options: ['Un changement de prise pendant la résolution', 'Un type de cube', 'Un algorithme'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'cfop', level: 'intermediaire', duration: '10 min',
        title: 'La méthode CFOP : vue d\'ensemble',
        summary: 'La méthode utilisée par la majorité des speedcubers du monde.',
        blocks: [
          { type: 'table', headers: ['Étape', 'Nom', 'Ce qu\'on fait', 'Algorithmes'], rows: [
            ['C', 'Cross', 'Croix blanche en dessous, directement (sans marguerite)', 'Intuitif'],
            ['F', 'F2L (First 2 Layers)', 'On insère ensemble chaque coin blanc et son arête du milieu : 4 paires', 'Intuitif (41 cas connus)'],
            ['O', 'OLL (Orientation of the Last Layer)', 'Toute la face jaune en une fois', '57 algos (ou 10 en 2 étapes)'],
            ['P', 'PLL (Permutation of the Last Layer)', 'Placer toutes les pièces jaunes en une fois', '21 algos (ou 6 en 2 étapes)']
          ] },
          { type: 'text', html: `
            <h3>Pourquoi c'est plus rapide ?</h3>
            <ul>
              <li>La méthode débutant utilise environ <strong>110-150 mouvements</strong> ; la CFOP environ <strong>55-60</strong>.</li>
              <li>Les étapes 2 et 3 du débutant (coins + 2e couronne) fusionnent en une seule : le <strong>F2L</strong>.</li>
              <li>La dernière couche se fait en 2 algorithmes au lieu de 4 étapes.</li>
            </ul>
            <h3>L'ordre d'apprentissage conseillé</h3>
            <ol>
              <li>Croix en dessous.</li>
              <li>F2L intuitif.</li>
              <li>OLL et PLL en deux étapes (« 4LLL », 16 algorithmes).</li>
              <li>PLL complète (21), puis OLL complète (57).</li>
            </ol>` },
          { type: 'quiz', questions: [
            { q: 'Que signifie le « F » de CFOP ?', options: ['Face', 'First 2 Layers', 'Final'], answer: 1 },
            { q: 'Combien d\'algorithmes compte la PLL complète ?', options: ['7', '21', '57'], answer: 1 },
            { q: 'Quelle est la meilleure étape à apprendre en premier après la méthode débutant ?', options: ['L\'OLL complète', 'La croix en dessous et le F2L', 'Le Roux'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'croix-efficace', level: 'intermediaire', duration: '15 min',
        title: 'Une croix efficace',
        summary: 'Faire la croix directement en dessous, en 8 mouvements maximum.',
        blocks: [
          { type: 'text', html: `
            <ul>
              <li>Toute croix peut être faite en <strong>8 mouvements maximum</strong> (la moyenne est d'environ 6).</li>
              <li>Fais-la <strong>directement en bas</strong> : tu verras ainsi le F2L sans retourner le cube.</li>
              <li>Pendant les <strong>15 secondes d'inspection</strong> de compétition, planifie toute la croix avant de commencer.</li>
              <li>Résous les arêtes <strong>les unes par rapport aux autres</strong> : deux arêtes voisines doivent être dans le bon ordre, puis on aligne tout avec un seul <code>D</code>.</li>
            </ul>` },
          { type: 'cubeplay', title: 'Le mouvement de préparation', solution: "D R D'", goal: 'cross', prompt: 'Trois arêtes sont en place ; la dernière est dans la couronne du milieu. Si tu l\'insères directement, tu la mets à côté de sa place. Astuce : décale d\'abord la croix avec <code>D</code>, insère l\'arête, puis remets la croix avec <code>D\'</code>.', hint: 'D, puis R, puis D\'.' },
          { type: 'cubeplay', title: 'Deux arêtes à insérer', solution: "D R D' L'", goal: 'cross', prompt: 'Deux arêtes sont hors de la croix. Termine-la en quatre mouvements seulement : la première insertion utilise le même principe que l\'exercice précédent.', hint: 'D R D\' pour la première, puis un seul mouvement de la face gauche.' },
          { type: 'callout', variant: 'tip', title: 'Entraînement', html: '<p>Mélange ton cube, inspecte 15 secondes en planifiant la croix, puis exécute-la <strong>les yeux fermés</strong>. Quand tu y arrives régulièrement, tu pourras commencer à chercher la première paire du F2L pendant l\'inspection.</p>' },
          { type: 'quiz', questions: [
            { q: 'Combien de mouvements faut-il au maximum pour faire une croix ?', options: ['8', '12', '20'], answer: 0 },
            { q: 'Pourquoi faire la croix en dessous ?', options: ['C\'est obligatoire', 'Pour voir le F2L sans retourner le cube', 'Pour aller plus lentement'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'f2l-intuitif', level: 'intermediaire', duration: '25 min',
        title: 'Le F2L intuitif',
        summary: 'Former des paires coin-arête et les insérer ensemble.',
        blocks: [
          { type: 'text', html: `
            <p>Au lieu d'insérer le coin blanc puis l'arête du milieu séparément, on les <strong>assemble en paire</strong> sur la couche du haut, puis on insère la paire en un seul geste.</p>
            <h3>Les deux insertions de base</h3>
            <p>Quand la paire est formée et bien orientée, elle s'insère en 3 ou 4 mouvements. Tous les autres cas consistent à <strong>se ramener</strong> à ces situations.</p>` },
          { type: 'cubealg', alg: "U R U' R'", title: 'Paire formée, insertion à droite', caption: 'La paire (coin + arête) est sur le dessus ; <code>U</code> la place, <code>R U\' R\'</code> l\'insère.' },
          { type: 'cubealg', alg: "R U R'", title: 'Insertion directe', caption: 'Le coin et l\'arête sont séparés mais se rejoignent pendant l\'insertion.' },
          { type: 'cubealg', alg: "U' F' U F", title: 'Paire formée, insertion devant', caption: 'Le miroir de la première : la paire entre par la face avant.' },
          { type: 'cubealg', alg: "R U2 R' U' R U R'", title: 'Coin blanc vers le haut', caption: 'Cas fréquent : on cache la paire, on la reforme, puis on l\'insère.' },
          { type: 'cubeplay', title: 'Insère la paire', solution: "U R U' R'", goal: 'f2l', prompt: 'La paire vert-orange est formée sur le dessus. Insère-la dans l\'emplacement avant-droit.' },
          { type: 'cubeplay', title: 'Coin blanc en haut', solution: "R U2 R' U' R U R'", goal: 'f2l', prompt: 'Le coin a son blanc vers le haut. Résous la paire.', hint: 'R U2 R\' U\' R U R\'' },
          { type: 'callout', variant: 'key', title: 'Les principes du F2L', html: '<ul><li>Garde les emplacements vides pour manipuler les pièces.</li><li>Ne détruis jamais la croix ni les paires déjà insérées : tout mouvement qui les déplace doit être annulé ensuite.</li><li>Cherche à faire la plupart des paires avec <code>R</code>, <code>U</code> et <code>F</code> (ou avec une rotation <code>y</code>).</li></ul>' },
          { type: 'quiz', questions: [
            { q: 'Que réunit-on dans une paire F2L ?', options: ['Deux coins', 'Un coin blanc et une arête du milieu', 'Deux arêtes'], answer: 1 },
            { q: 'Combien de paires faut-il insérer ?', options: ['2', '4', '8'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'oll-2-look', level: 'intermediaire', duration: '25 min',
        title: 'OLL en deux étapes',
        summary: 'Toute la face jaune en 10 algorithmes : croix jaune, puis coins.',
        blocks: [
          { type: 'text', html: `<p><strong>1re étape : orienter les arêtes</strong> (3 cas). Tu connais déjà <code>F R U R' U' F'</code> ; on ajoute une version avec <code>f</code> (deux couches) qui transforme le L directement en croix.</p>` },
          { type: 'algtable', mask: 'eo', algs: EOLL },
          { type: 'text', html: `<p><strong>2e étape : orienter les coins</strong> (7 cas). Clique sur un cas pour voir l'algorithme animé. Astuce : compte les coins jaunes sur le dessus (0, 1 ou 2).</p>` },
          { type: 'algtable', mask: 'oll', algs: OCLL },
          { type: 'cubeplay', title: 'Le Sune', solution: "R U R' U R U2 R'", goal: 'oll', prompt: 'Reconnais le cas et oriente les coins.', mask: 'oll' },
          { type: 'quiz', questions: [
            { q: 'Combien d\'algorithmes compte l\'OLL en deux étapes ?', options: ['3', '10', '57'], answer: 1 },
            { q: 'Un seul coin jaune sur le dessus : quel est le cas ?', options: ['Sune ou Anti-Sune', 'Pi ou H', 'Phares'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'pll-2-look', level: 'intermediaire', duration: '20 min',
        title: 'PLL en deux étapes',
        summary: 'Placer les pièces jaunes : d\'abord les coins, puis les arêtes (6 algorithmes).',
        blocks: [
          { type: 'text', html: `
            <p><strong>1re étape : les coins.</strong> Cherche des « phares » : deux coins de la même couleur sur un même côté.</p>
            <ul>
              <li>Des phares sur un côté → <strong>Aa</strong> (phares derrière).</li>
              <li>Aucun phare → <strong>Y</strong> (échange en diagonale).</li>
            </ul>
            <p><strong>2e étape : les arêtes</strong> → <strong>Ua</strong>, <strong>Ub</strong>, <strong>H</strong> ou <strong>Z</strong>.</p>` },
          { type: 'algtable', algs: PLL.filter(p => ['Aa', 'Y', 'Ua', 'Ub', 'H', 'Z'].includes(p.name)) },
          { type: 'cubeplay', title: 'Une PLL U', solution: "R U' R U R U R U' R' U' R2", goal: 'solved', prompt: 'Les coins sont placés, il reste trois arêtes à faire tourner : Ua.', moves: ['U', "U'", 'R', "R'", 'R2'] },
          { type: 'quiz', questions: [
            { q: 'Que sont des « phares » ?', options: ['Deux coins de même couleur sur un même côté', 'Deux arêtes jaunes', 'Les centres'], answer: 0 },
            { q: 'Les coins sont placés et deux paires d\'arêtes opposées s\'échangent. Quel cas ?', options: ['Ua', 'H', 'T'], answer: 1 }
          ] }
        ]
      },

      /* ======================= AVANCÉ ======================= */
      {
        id: 'pll-complete', level: 'avance', duration: '1 h+',
        title: 'Les 21 PLL',
        summary: 'Toutes les permutations de la dernière couche, avec leurs astuces de reconnaissance.',
        blocks: [
          { type: 'text', html: `
            <p>Avec la PLL complète, la dernière étape se fait en <strong>un seul algorithme</strong>. Apprends-les par groupes, en commençant par ceux de la PLL en 2 étapes, puis T, Jb, Ja, F, Ra, Rb, puis les G (les plus difficiles), enfin N et E.</p>
            <p><strong>Reconnaissance</strong> : regarde seulement deux faces (devant et droite). Cherche les phares, les barres (coin + arête de même couleur) et les blocs.</p>` },
          { type: 'algtable', algs: PLL },
          { type: 'callout', variant: 'tip', title: 'Méthode d\'apprentissage', html: '<ul><li>2 ou 3 nouveaux algorithmes par jour maximum.</li><li>Répète chaque algorithme 20 fois lentement, puis intègre-le dans des résolutions chronométrées.</li><li>Entraîne la <strong>reconnaissance</strong> séparément : mélange la dernière couche et nomme le cas avant de le résoudre.</li></ul>' },
          { type: 'quiz', questions: [
            { q: 'Quelle PLL est la plus rare (probabilité 1/72) ?', options: ['T', 'Na / Nb', 'Ua'], answer: 1 },
            { q: 'Quel groupe est réputé le plus difficile à reconnaître ?', options: ['Les U', 'Les G', 'Les A'], answer: 1 },
            { q: 'Combien de faces faut-il regarder pour reconnaître une PLL ?', options: ['1', '2', '4'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'oll-complete', level: 'avance', duration: '20 min',
        title: 'Vers l\'OLL complète',
        summary: '57 cas pour orienter la dernière couche en un seul algorithme.',
        blocks: [
          { type: 'text', html: `
            <p>L'OLL complète compte <strong>57 cas</strong>. Elle fait gagner environ 1 à 2 secondes par résolution par rapport à l'OLL en deux étapes. C'est un gros travail : la plupart des cubeurs l'apprennent progressivement, entre le sub-20 et le sub-12.</p>
            <h3>Les familles de cas</h3>
            <ul>
              <li><strong>Croix déjà faite (7 cas)</strong> : ce sont les 7 cas de coins que tu connais déjà.</li>
              <li><strong>Points (8 cas)</strong> : aucune arête orientée. Les plus difficiles.</li>
              <li><strong>Formes en L, P, T, C, W, S, poissons, chevaliers, éclairs, lignes…</strong> : chaque famille a des algorithmes de structure proche.</li>
            </ul>
            <h3>Ordre conseillé</h3>
            <ol>
              <li>Les cas « faciles » qui ressemblent à des algos connus (T, P, poissons).</li>
              <li>Les cas les plus fréquents.</li>
              <li>Les points et les cas rares en dernier : en attendant, résous-les en deux étapes.</li>
            </ol>` },
          { type: 'callout', variant: 'key', title: 'Et après ?', html: '<p>Les meilleurs utilisent des sous-ensembles avancés : <strong>COLL</strong> (orienter et placer les coins quand la croix est faite), <strong>ZBLL</strong> (toute la dernière couche en un algorithme quand les arêtes sont orientées, 472 cas), <strong>Winter Variation</strong>… À réserver aux joueurs déjà sous les 10-12 secondes.</p>' },
          { type: 'quiz', questions: [
            { q: 'Combien de cas compte l\'OLL complète ?', options: ['21', '57', '472'], answer: 1 },
            { q: 'Quels cas sont généralement appris en dernier ?', options: ['Les cas avec croix', 'Les points', 'Les Sune'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'look-ahead', level: 'avance', duration: '15 min',
        title: 'Le look-ahead et l\'efficacité',
        summary: 'La compétence qui sépare les cubeurs à 20 secondes de ceux à 10.',
        blocks: [
          { type: 'text', html: `
            <h3>Qu'est-ce que le look-ahead ?</h3>
            <p>C'est la capacité à <strong>repérer la paire suivante pendant que tu résous la paire actuelle</strong>. Sans look-ahead, on enchaîne « résoudre, s'arrêter, chercher, résoudre ». Avec, la résolution devient fluide.</p>
            <h3>Comment le travailler</h3>
            <ul>
              <li><strong>Tourne lentement</strong> : résous sans aucune pause, quitte à aller très lentement. La vitesse viendra.</li>
              <li><strong>Résolutions au métronome</strong> : un mouvement par battement.</li>
              <li>Pendant une insertion, <strong>ne regarde pas</strong> la paire que tu insères (tes mains savent faire) : cherche la suivante.</li>
              <li>Pendant l'inspection, planifie la croix <strong>et</strong> repère la première paire.</li>
            </ul>
            <h3>Gagner en efficacité</h3>
            <ul>
              <li>Évite les rotations <code>y</code> inutiles : apprends à insérer dans les emplacements arrière.</li>
              <li>Utilise les emplacements vides pour former des paires plus courtes.</li>
              <li>Apprends quelques cas F2L avancés (paire dans le mauvais emplacement, coin en bas…).</li>
              <li><strong>Neutralité de couleur</strong> : savoir commencer par n'importe quelle couleur permet de choisir la croix la plus facile. À envisager après le sub-20.</li>
            </ul>` },
          { type: 'callout', variant: 'tip', title: 'Un chiffre à connaître', html: '<p>Les meilleurs tournent à 10-15 mouvements par seconde (TPS), mais surtout presque <strong>sans aucune pause</strong>. Un cubeur à 4 TPS sans pause bat souvent un cubeur à 8 TPS qui s\'arrête entre chaque paire.</p>' },
          { type: 'quiz', questions: [
            { q: 'Le look-ahead consiste à…', options: ['Tourner le plus vite possible', 'Chercher la paire suivante pendant qu\'on résout la paire actuelle', 'Apprendre plus d\'algorithmes'], answer: 1 },
            { q: 'Pour l\'entraîner, il faut d\'abord…', options: ['Tourner lentement sans pause', 'Tourner le plus vite possible', 'Fermer les yeux'], answer: 0 }
          ] }
        ]
      },

      /* ======================= EXPERT ======================= */
      {
        id: 'autres-methodes', level: 'expert', duration: '15 min',
        title: 'Les autres méthodes',
        summary: 'Roux, ZZ, Petrus : des alternatives à la CFOP utilisées au plus haut niveau.',
        blocks: [
          { type: 'table', headers: ['Méthode', 'Principe', 'Points forts', 'Points faibles'], rows: [
            ['CFOP', 'Croix, 4 paires, OLL, PLL', 'Très documentée, rapide, intuitive au début', 'Beaucoup d\'algorithmes (78), rotations'],
            ['Roux', 'Deux blocs 1x2x3, coins de la dernière couche (CMLL), puis arêtes avec M et U', 'Très peu de mouvements (~48), peu d\'algorithmes', 'Les mouvements M demandent un bon entraînement'],
            ['ZZ', 'Orienter toutes les arêtes d\'abord (EOLine), puis F2L sans F ni B', 'F2L en R, U, L uniquement, dernière couche facilitée', 'L\'inspection est exigeante'],
            ['Petrus', 'Bloc 2x2x2, puis 2x2x3, orientation des arêtes, F2L, dernière couche', 'Efficace en mouvements', 'Moins utilisée, moins de ressources']
          ] },
          { type: 'text', html: `<p>La CFOP reste la méthode la plus répandue chez les meilleurs, mais la <strong>Roux</strong> compte aussi des recordmen. L'important n'est pas la méthode mais <strong>la qualité de l'entraînement</strong>.</p>` },
          { type: 'quiz', questions: [
            { q: 'Quelle méthode utilise beaucoup les mouvements M ?', options: ['CFOP', 'Roux', 'Petrus'], answer: 1 },
            { q: 'Dans la ZZ, que fait-on en premier ?', options: ['Orienter toutes les arêtes', 'La croix', 'Les coins'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'competitions', level: 'expert', duration: '10 min',
        title: 'Les compétitions officielles',
        summary: 'Le fonctionnement des compétitions de la WCA.',
        blocks: [
          { type: 'text', html: `
            <p>La <strong>WCA</strong> (World Cube Association) organise des compétitions officielles partout dans le monde. Chacun peut s'inscrire, quel que soit son niveau.</p>
            <h3>Les règles principales</h3>
            <ul>
              <li><strong>15 secondes d'inspection</strong> avant chaque résolution (au-delà : +2 s ; au-delà de 17 s : DNF).</li>
              <li>Le chronomètre se lance et s'arrête en posant les mains à plat sur un tapis (StackMat).</li>
              <li>Format habituel : <strong>moyenne de 5</strong> (on retire le meilleur et le pire temps).</li>
              <li>Pénalité de <strong>+2 s</strong> si une face est décalée de plus de 45° à la fin ; <strong>DNF</strong> si le cube n'est pas résolu.</li>
              <li>Le mélange est généré par ordinateur, toujours blanc en haut et vert devant.</li>
            </ul>
            <h3>Les autres épreuves</h3>
            <p>2x2 à 7x7, 3x3 à une main, à l'aveugle (3x3, 4x4, 5x5, multi-cubes), en un minimum de mouvements (FMC), Pyraminx, Megaminx, Skewb, Square-1, Clock.</p>
            <h3>Le niveau mondial</h3>
            <p>Les records du monde 3x3 tournent autour de <strong>3 secondes</strong> en single et de <strong>4 secondes</strong> en moyenne. Consulte le site de la WCA pour les records actuels.</p>` },
          { type: 'quiz', questions: [
            { q: 'Combien de temps d\'inspection a-t-on en compétition ?', options: ['5 secondes', '15 secondes', '1 minute'], answer: 1 },
            { q: 'Dans une moyenne de 5, on retire…', options: ['Les deux pires temps', 'Le meilleur et le pire temps', 'Rien'], answer: 1 },
            { q: 'Que signifie DNF ?', options: ['Did Not Finish (non résolu)', 'Deux faces non finies', 'Disqualifié'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'progresser', level: 'expert', duration: '15 min',
        title: 'Plan de progression vers le top',
        summary: 'Quoi travailler à chaque palier, du sub-2 minutes au sub-10 secondes.',
        blocks: [
          { type: 'table', headers: ['Palier', 'Ce qu\'il faut maîtriser', 'Priorité d\'entraînement'], rows: [
            ['Sub-2 min', 'Méthode débutant', 'Connaître les étapes par cœur, sans aide'],
            ['Sub-1 min', 'Croix en dessous, F2L intuitif, 4LLL', 'Remplacer les étapes débutant par le F2L'],
            ['Sub-30 s', 'F2L fluide, bonnes finger tricks', 'Look-ahead, tourner sans pauses'],
            ['Sub-20 s', 'PLL complète, début d\'OLL complète', 'Efficacité du F2L, croix planifiée en inspection'],
            ['Sub-15 s', 'OLL complète, F2L avancé', 'Look-ahead, première paire en inspection'],
            ['Sub-10 s', 'Sous-ensembles avancés (COLL, ZBLL partiel…), neutralité de couleur', 'Volume énorme de résolutions, analyse vidéo']
          ] },
          { type: 'text', html: `
            <h3>Une séance type (30 à 60 min)</h3>
            <ol>
              <li><strong>Échauffement</strong> : 5 minutes de résolutions lentes, sans pause.</li>
              <li><strong>Travail ciblé</strong> : un point faible (nouveaux algorithmes, croix les yeux fermés, cas F2L).</li>
              <li><strong>Résolutions chronométrées</strong> : séries de 12 ou 50 en notant tes moyennes.</li>
            </ol>
            <h3>Analyser ses résolutions</h3>
            <p>Filme-toi et compte le temps passé sur chaque étape. La plupart des cubeurs découvrent qu'ils perdent le plus de temps en <strong>pauses pendant le F2L</strong>, pas dans les algorithmes.</p>` },
          { type: 'callout', variant: 'key', title: 'La règle d\'or', html: '<p>La régularité bat l\'intensité : 20 minutes par jour font plus progresser que 3 heures le dimanche. Garde l\'historique de tes temps avec le chronomètre du cours pour voir tes progrès.</p>' },
          { type: 'cubetimer' },
          { type: 'quiz', questions: [
            { q: 'Où la plupart des cubeurs perdent-ils le plus de temps ?', options: ['Dans les algorithmes OLL', 'En pauses pendant le F2L', 'Pendant la croix'], answer: 1 },
            { q: 'Quelle est la meilleure façon de progresser ?', options: ['Une longue séance par semaine', 'Un entraînement régulier et court', 'Apprendre 50 algorithmes d\'un coup'], answer: 1 }
          ] }
        ]
      }
    ]
  });

  // Exposé pour les vérifications automatiques
  window.CUBE_ALGS = { PLL, EOLL, OCLL };
})();

/* Parcours : Échecs — des règles de base au niveau expert */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'echecs',
  title: 'Échecs',
  icon: '♟️',
  color: '#3fcf8e',
  tagline: 'Des règles du jeu jusqu\'aux finales techniques et à la stratégie de haut niveau.',
  description: 'Un parcours complet en 4 niveaux : règles, tactiques, stratégie et méthodes d\'entraînement des joueurs forts.',
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'Les règles du jeu, le mouvement des pièces et les premiers mats.' },
    { id: 'intermediaire', icon: '⚔️', title: 'Intermédiaire', description: 'Bien commencer une partie, les motifs tactiques et les finales de pions.' },
    { id: 'avance', icon: '🧠', title: 'Avancé', description: 'Structures de pions, activité des pièces, finales de tours et calcul.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Répertoire d\'ouvertures, plans stratégiques et entraînement des joueurs titrés.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'echiquier-pieces', level: 'debutant', duration: '10 min',
      title: 'L\'échiquier et les pièces',
      summary: 'Découvre le plateau, les coordonnées et la valeur des pièces.',
      blocks: [
        { type: 'text', html: `
          <h3>Le plateau</h3>
          <p>L'échiquier compte <strong>64 cases</strong>, alternativement claires et foncées. Il se place toujours de façon à avoir <strong>une case claire en bas à droite</strong> (« blanc à droite »).</p>
          <ul>
            <li>Les <strong>colonnes</strong> sont nommées de <code>a</code> à <code>h</code> (de gauche à droite pour les Blancs).</li>
            <li>Les <strong>rangées</strong> sont numérotées de <code>1</code> à <code>8</code> (en partant du camp blanc).</li>
            <li>Chaque case a donc un nom unique : <code>e4</code>, <code>g1</code>, <code>a8</code>…</li>
            <li>Les <strong>diagonales</strong> sont les lignes obliques de cases de même couleur.</li>
          </ul>
          <h3>La position de départ</h3>
          <p>Chaque camp possède 16 pièces : 1 roi, 1 dame, 2 tours, 2 fous, 2 cavaliers et 8 pions. Astuce : <strong>la dame se place sur une case de sa couleur</strong> (dame blanche en d1, dame noire en d8). Les Blancs jouent toujours le premier coup.</p>` },
        { type: 'board', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', title: 'Position initiale', caption: 'Tours dans les coins, puis cavaliers, fous, et au centre la dame (sur sa couleur) et le roi. Les pions forment une ligne devant.' },
        { type: 'text', html: `<h3>La valeur des pièces</h3><p>Pour savoir si un échange est favorable, on utilise une valeur approximative (en « points ») :</p>` },
        { type: 'table', headers: ['Pièce', 'Symbole', 'Valeur', 'Remarque'], rows: [
          ['Pion', '♟', '1', 'Peut devenir une dame en atteignant le bout de l\'échiquier'],
          ['Cavalier', '♞', '3', 'Seule pièce qui saute par-dessus les autres'],
          ['Fou', '♝', '3', 'Un peu plus fort que le cavalier dans les positions ouvertes'],
          ['Tour', '♜', '5', 'Très forte sur les colonnes ouvertes et en finale'],
          ['Dame', '♛', '9', 'La pièce la plus puissante'],
          ['Roi', '♚', '∞', 'On ne le capture jamais : le but est de le mater']
        ] },
        { type: 'callout', variant: 'tip', title: 'À retenir', html: '<p>Ces valeurs sont des repères, pas des lois : une pièce active vaut souvent plus qu\'une pièce passive de même valeur.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle case doit se trouver en bas à droite de chaque joueur ?', options: ['Une case foncée', 'Une case claire', 'Peu importe'], answer: 1, explain: '« Blanc à droite » : la case h1 est claire.' },
          { q: 'Où se place la dame blanche au départ ?', options: ['e1', 'd1', 'd8'], answer: 1, explain: 'La dame se place sur sa couleur : la dame blanche sur d1 (case claire).' },
          { q: 'Combien vaut une tour, environ ?', options: ['3 points', '5 points', '9 points'], answer: 1 },
          { q: 'Échanger ton fou contre une tour adverse, c\'est…', options: ['Gagner environ 2 points (« la qualité »)', 'Perdre du matériel', 'Un échange égal'], answer: 0, explain: 'Gagner une tour contre un fou ou un cavalier s\'appelle « gagner la qualité ».' }
        ] }
      ]
    },
    {
      id: 'deplacements', level: 'debutant', duration: '15 min',
      title: 'Comment se déplacent les pièces',
      summary: 'Le mouvement et la prise de chaque pièce, avec un premier exercice.',
      blocks: [
        { type: 'text', html: `
          <ul>
            <li><strong>Le roi</strong> se déplace d'une seule case dans toutes les directions. Il ne peut jamais aller sur une case attaquée.</li>
            <li><strong>La dame</strong> se déplace d'autant de cases qu'elle veut, en ligne droite ou en diagonale.</li>
            <li><strong>La tour</strong> se déplace en ligne droite (colonnes et rangées).</li>
            <li><strong>Le fou</strong> se déplace en diagonale. Il reste donc toujours sur des cases de la même couleur.</li>
            <li><strong>Le cavalier</strong> se déplace en « L » : deux cases dans une direction puis une case sur le côté. Il saute par-dessus les pièces et change de couleur de case à chaque coup.</li>
            <li><strong>Le pion</strong> avance d'une case tout droit (ou de deux cases depuis sa case de départ), mais <strong>prend en diagonale</strong>, d'une case vers l'avant. Il ne recule jamais.</li>
          </ul>
          <p>Toutes les pièces <strong>prennent</strong> comme elles se déplacent (sauf le pion) : elles s'installent sur la case de la pièce adverse, qui est retirée du jeu. Seul le cavalier peut sauter ; les autres pièces sont bloquées par ce qui se trouve sur leur chemin.</p>` },
        { type: 'board', fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', dots: ['b3', 'b5', 'c2', 'c6', 'e2', 'e6', 'f3', 'f5'], title: 'Le cavalier', caption: 'Depuis d4, le cavalier contrôle jusqu\'à 8 cases. Au bord, il en contrôle beaucoup moins : « cavalier au bord, cavalier mort ».' },
        { type: 'board', fen: '8/8/8/8/3B4/8/8/8 w - - 0 1', dots: ['a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'], title: 'Le fou', caption: 'Au centre, le fou contrôle deux grandes diagonales. Il ne quittera jamais les cases foncées.' },
        { type: 'puzzle', title: 'Gagne la dame', fen: '4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1', solution: ['c3d5'], prompt: 'La dame noire est attaquée par une de tes pièces et n\'est pas protégée. Prends-la !', hint: 'Le cavalier saute en « L ».', solutionText: 'Cxd5 : le cavalier de c3 prend la dame.' },
        { type: 'callout', variant: 'key', title: 'Notation des coups', html: '<p>On note une pièce par son initiale (R = roi, D = dame, T = tour, F = fou, C = cavalier, rien pour le pion), puis sa case d\'arrivée : <span class="notation">Cf3</span>, <span class="notation">e4</span>. Une prise se note « x » (<span class="notation">Cxd5</span>), un échec « + » et un mat « # ».</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle pièce peut sauter par-dessus les autres ?', options: ['Le fou', 'Le cavalier', 'La dame'], answer: 1 },
          { q: 'Comment le pion prend-il ?', options: ['Tout droit devant lui', 'En diagonale vers l\'avant, d\'une case', 'Comme le roi'], answer: 1 },
          { q: 'Un fou sur une case claire pourra-t-il aller un jour sur une case foncée ?', options: ['Oui', 'Non, jamais'], answer: 1, explain: 'Le fou se déplace uniquement en diagonale, il garde toujours la même couleur de case.' },
          { q: 'Que signifie la notation « Txe7+ » ?', options: ['Une tour prend en e7 et fait échec', 'Un pion avance en e7', 'Le roi roque'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'regles-speciales', level: 'debutant', duration: '12 min',
      title: 'Les règles spéciales',
      summary: 'Le roque, la prise en passant et la promotion.',
      blocks: [
        { type: 'text', html: `
          <h3>Le roque</h3>
          <p>C'est le seul coup où l'on déplace deux pièces : le roi se déplace de <strong>deux cases</strong> vers une tour, et la tour vient se placer juste de l'autre côté du roi.</p>
          <ul>
            <li><strong>Petit roque</strong> (côté roi) : roi en g1, tour en f1. Notation <span class="notation">O-O</span>.</li>
            <li><strong>Grand roque</strong> (côté dame) : roi en c1, tour en d1. Notation <span class="notation">O-O-O</span>.</li>
          </ul>
          <p>Conditions : ni le roi ni la tour n'ont déjà bougé, aucune pièce entre eux, le roi n'est <strong>pas en échec</strong>, et il ne traverse ni n'arrive sur une case attaquée.</p>` },
        { type: 'puzzle', title: 'Roque !', fen: 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', solution: ['e1g1'], alternatives: ['e1c1'], prompt: 'Mets ton roi à l\'abri en roquant (petit ou grand roque). Pour roquer, déplace le roi de deux cases.', hint: 'Clique sur le roi en e1, puis sur g1 ou c1.', success: 'Parfait, ton roi est en sécurité et ta tour entre en jeu.' },
        { type: 'text', html: `
          <h3>La prise en passant</h3>
          <p>Si un pion adverse avance de <strong>deux cases</strong> et arrive juste à côté de ton pion (sur ta 5e rangée), tu peux le prendre <strong>comme s'il n'avait avancé que d'une case</strong>. Ce droit n'existe qu'au coup immédiatement suivant.</p>` },
        { type: 'puzzle', title: 'En passant', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', solution: ['e5d6'], prompt: 'Le pion noir vient de jouer d7-d5, en sautant par-dessus la case contrôlée par ton pion. Prends-le en passant !', hint: 'Ton pion e5 va en d6 (la case que le pion noir a « traversée »).', solutionText: 'exd6 e.p.' },
        { type: 'text', html: `
          <h3>La promotion</h3>
          <p>Un pion qui atteint la dernière rangée <strong>doit</strong> être transformé en dame, tour, fou ou cavalier (presque toujours en dame). On peut donc avoir plusieurs dames !</p>` },
        { type: 'puzzle', title: 'Nouvelle dame', fen: '8/P6k/8/8/8/8/8/4K3 w - - 0 1', solution: ['a7a8q'], prompt: 'Ton pion est à un pas de la promotion. Avance-le !', hint: 'Pousse le pion en a8.', success: 'Le pion devient une dame (la promotion en dame est automatique ici).' },
        { type: 'quiz', questions: [
          { q: 'Peut-on roquer pour sortir d\'un échec ?', options: ['Oui', 'Non'], answer: 1, explain: 'Le roque est interdit quand le roi est en échec.' },
          { q: 'Après un petit roque des Blancs, où sont le roi et la tour ?', options: ['Roi g1, tour f1', 'Roi c1, tour d1', 'Roi h1, tour g1'], answer: 0 },
          { q: 'Quand peut-on prendre en passant ?', options: ['À n\'importe quel moment', 'Uniquement au coup qui suit l\'avance de deux cases du pion adverse', 'Uniquement avec une pièce'], answer: 1 },
          { q: 'Un pion peut-il se promouvoir en roi ?', options: ['Oui', 'Non'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'echec-mat-pat', level: 'debutant', duration: '12 min',
      title: 'Échec, mat, pat et parties nulles',
      summary: 'Comment on gagne, comment on fait nulle, et le piège du « coup du berger ».',
      blocks: [
        { type: 'text', html: `
          <h3>L'échec</h3>
          <p>Un roi attaqué est « en échec ». Il faut obligatoirement y remédier au coup suivant, de trois façons possibles :</p>
          <ol><li><strong>Fuir</strong> : déplacer le roi sur une case sûre.</li><li><strong>Parer</strong> : interposer une pièce entre le roi et l'attaquant.</li><li><strong>Prendre</strong> la pièce qui donne échec.</li></ol>
          <h3>Le mat</h3>
          <p>Si aucune de ces trois solutions n'existe, le roi est <strong>échec et mat</strong> : la partie est terminée et l'attaquant gagne.</p>
          <h3>Le pat</h3>
          <p>Si le joueur dont c'est le tour <strong>n'est pas en échec</strong> mais n'a <strong>aucun coup légal</strong>, c'est le <strong>pat</strong> : la partie est <strong>nulle</strong>. Attention quand tu as un gros avantage, le pat est le piège classique des débutants !</p>` },
        { type: 'board', fen: 'k7/8/1Q6/8/8/8/8/4K3 b - - 0 1', highlight: ['a8'], title: 'Pat !', caption: 'Les Noirs doivent jouer, leur roi n\'est pas en échec mais toutes ses cases (a7, b7, b8) sont contrôlées par la dame : partie nulle.' },
        { type: 'text', html: `
          <h3>Les autres parties nulles</h3>
          <ul>
            <li><strong>Accord mutuel</strong> entre les joueurs.</li>
            <li><strong>Triple répétition</strong> de la même position.</li>
            <li><strong>Règle des 50 coups</strong> : 50 coups de chaque camp sans prise ni coup de pion.</li>
            <li><strong>Matériel insuffisant</strong> : par exemple roi contre roi, ou roi + fou contre roi.</li>
          </ul>` },
        { type: 'puzzle', title: 'Le coup du berger', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', solution: ['h5f7'], prompt: 'Après 1.e4 e5 2.Fc4 Cc6 3.Dh5 Cf6?? les Noirs ont oublié de défendre f7. Mate en un coup !', hint: 'La case f7 n\'est défendue que par le roi, et elle est attaquée deux fois.', solutionText: 'Dxf7# : la dame, protégée par le fou c4, mate.', success: 'Échec et mat ! Pour se défendre, les Noirs devaient jouer 3...De7 ou 3...g6.' },
        { type: 'quiz', questions: [
          { q: 'Quelles sont les trois façons de répondre à un échec ?', options: ['Fuir, parer, prendre', 'Roquer, fuir, abandonner', 'Prendre, promouvoir, parer'], answer: 0 },
          { q: 'Un joueur n\'est pas en échec mais n\'a aucun coup légal. Résultat ?', options: ['Il perd', 'Partie nulle (pat)', 'Il passe son tour'], answer: 1 },
          { q: 'Roi + fou contre roi seul :', options: ['Gain facile', 'Nulle par matériel insuffisant', 'Gain avec de la technique'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'mats-elementaires', level: 'debutant', duration: '20 min',
      title: 'Les mats élémentaires',
      summary: 'Mater avec la dame, avec la tour, et le mat du couloir.',
      blocks: [
        { type: 'text', html: `
          <p>Pour transformer un avantage en victoire, il faut savoir mater avec peu de matériel. Le principe général : <strong>repousser le roi adverse vers un bord</strong>, puis le mater avec l'aide de son propre roi.</p>
          <h3>Roi + dame contre roi</h3>
          <ul>
            <li>Place ta dame à un « saut de cavalier » du roi adverse pour réduire sa zone : il est enfermé dans une boîte de plus en plus petite.</li>
            <li>Quand il est au bord, <strong>amène ton roi</strong> et donne le mat. Attention au pat : laisse toujours au moins une case au roi adverse tant que ton roi n'est pas arrivé.</li>
          </ul>` },
        { type: 'puzzle', title: 'Mat avec la dame', fen: 'k7/8/1K6/8/8/8/8/7Q w - - 0 1', solution: ['h1h8'], alternatives: ['h1b7'], prompt: 'Le roi noir est coincé dans le coin et ton roi est bien placé. Mate en un coup.', hint: 'Il y a deux mats possibles : sur la 8e rangée ou juste devant le roi noir.', solutionText: 'Dh8# (ou Db7#, protégée par le roi).' },
        { type: 'text', html: `
          <h3>Roi + tour contre roi</h3>
          <p>La tour seule ne peut pas mater : il faut coopérer avec le roi. Technique de « la boîte » : la tour coupe le roi adverse sur une rangée/colonne, ton roi s'approche en <strong>opposition</strong> (face au roi adverse, une case entre les deux), puis la tour donne l'échec sur le bord.</p>` },
        { type: 'board', fen: '4k3/R7/4K3/8/8/8/8/8 w - - 0 1', highlight: ['e8', 'e6'], title: 'Juste avant le mat', caption: 'Les rois sont face à face (opposition). La tour joue Ta8# : le roi noir ne peut pas avancer à cause du roi blanc.' },
        { type: 'puzzle', title: 'Le mat du couloir', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', solution: ['d1d8'], prompt: 'Le roi noir est enfermé derrière ses propres pions. Exploite la faiblesse de sa dernière rangée !', hint: 'Une tour sur la 8e rangée…', solutionText: 'Td8# : le mat du couloir.', success: 'C\'est le « mat du couloir », l\'un des motifs les plus fréquents. Pense à donner une case de fuite à ton roi (h3 ou g3) !' },
        { type: 'quiz', questions: [
          { q: 'Pour mater avec roi + dame, il faut :', options: ['Donner échec à chaque coup', 'Repousser le roi au bord puis amener son roi', 'Échanger la dame'], answer: 1 },
          { q: 'Le risque principal quand on a une dame contre un roi seul est…', options: ['De perdre au temps', 'De faire pat', 'De promouvoir'], answer: 1 },
          { q: 'Comment éviter le mat du couloir ?', options: ['En créant une case de fuite (« luft ») avec un pion', 'En roquant deux fois', 'En avançant son roi au centre'], answer: 0 }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'principes-ouverture', level: 'intermediaire', duration: '15 min',
      title: 'Les principes d\'ouverture',
      summary: 'Les 6 règles d\'or pour bien commencer chaque partie.',
      blocks: [
        { type: 'text', html: `
          <p>Inutile d'apprendre des dizaines de coups par cœur au début : respecter quelques principes suffit à obtenir une bonne position.</p>
          <ol>
            <li><strong>Occupe et contrôle le centre</strong> (cases e4, d4, e5, d5) avec tes pions et tes pièces.</li>
            <li><strong>Développe tes pièces</strong> : cavaliers et fous sortent rapidement, de préférence vers le centre.</li>
            <li><strong>Roque tôt</strong> pour mettre ton roi à l'abri et connecter tes tours.</li>
            <li><strong>Ne sors pas ta dame trop tôt</strong> : elle se ferait chasser en faisant perdre du temps.</li>
            <li><strong>Ne joue pas deux fois la même pièce</strong> sans raison dans l'ouverture.</li>
            <li><strong>Ne multiplie pas les coups de pions</strong> sur les ailes : chaque coup de pion crée des faiblesses définitives.</li>
          </ol>` },
        { type: 'board', fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', highlight: ['e4', 'e5', 'f3', 'c6', 'c4', 'c5'], title: 'La partie Italienne', caption: '1.e4 e5 2.Cf3 Cc6 3.Fc4 Fc5 : les deux camps occupent le centre, développent leurs pièces et s\'apprêtent à roquer. Un modèle de bonne ouverture.' },
        { type: 'callout', variant: 'tip', title: 'La question à se poser à chaque coup', html: '<p>« Est-ce que ce coup développe une pièce, contrôle le centre ou met mon roi à l\'abri ? » Si la réponse est non, cherche autre chose.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelles sont les cases centrales ?', options: ['a1, h1, a8, h8', 'd4, e4, d5, e5', 'c3, f3, c6, f6'], answer: 1 },
          { q: 'Pourquoi éviter de sortir sa dame trop tôt ?', options: ['Elle est interdite avant le 10e coup', 'Elle se fait attaquer par des pièces moins fortes et on perd du temps', 'Elle ne peut pas revenir'], answer: 1 },
          { q: 'Quelle pièce est généralement développée en premier ?', options: ['La tour', 'La dame', 'Les cavaliers et les fous'], answer: 2 }
        ] }
      ]
    },
    {
      id: 'tactiques-1', level: 'intermediaire', duration: '20 min',
      title: 'Tactiques I : fourchette, clouage, enfilade',
      summary: 'Les trois motifs tactiques les plus fréquents pour gagner du matériel.',
      blocks: [
        { type: 'text', html: `
          <p>« La tactique, c'est 99 % des échecs » disait le maître Richard Teichmann. À ton niveau, la majorité des parties se décident sur un motif tactique.</p>
          <h3>La fourchette (attaque double)</h3>
          <p>Une pièce attaque <strong>deux cibles à la fois</strong>. L'adversaire ne peut en sauver qu'une. Le cavalier est le roi des fourchettes, mais toutes les pièces (même les pions !) peuvent en faire.</p>` },
        { type: 'puzzle', title: 'Fourchette royale', fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', solution: ['d5c7'], prompt: 'Trouve le coup de cavalier qui attaque le roi ET la tour.', hint: 'Cherche la case à un saut de cavalier de e8 et de a8.', solutionText: 'Cc7+ suivi de Cxa8.', success: 'Cc7+ ! Le roi doit bouger et tu gagnes la tour a8.' },
        { type: 'text', html: `
          <h3>Le clouage</h3>
          <p>Une pièce ne peut pas (ou ne doit pas) bouger car elle protège une pièce plus importante derrière elle. Si c'est le roi qui est derrière, le clouage est <strong>absolu</strong> : la pièce clouée n'a légalement pas le droit de bouger.</p>` },
        { type: 'board', fen: '4k3/8/2n5/1B6/8/8/8/4K3 w - - 0 1', highlight: ['b5', 'c6', 'e8'], title: 'Clouage absolu', caption: 'Le cavalier c6 est cloué par le fou b5 : il ne peut pas bouger sans exposer son roi. On peut alors l\'attaquer avec un pion (d5) pour le gagner.' },
        { type: 'text', html: `
          <h3>L'enfilade</h3>
          <p>C'est un clouage « à l'envers » : on attaque une pièce importante (souvent le roi) qui doit se déplacer, et on capture la pièce qui était derrière elle.</p>` },
        { type: 'puzzle', title: 'Enfilade', fen: '8/8/8/3k3q/8/8/8/R3K3 w - - 0 1', solution: ['a1a5'], prompt: 'Le roi et la dame noirs sont alignés sur la 5e rangée. Exploite-le !', hint: 'Donne échec sur la rangée avec la tour.', solutionText: 'Ta5+ suivi de Txh5.', success: 'Ta5+ : le roi doit s\'écarter et tu captures la dame en h5.' },
        { type: 'quiz', questions: [
          { q: 'Une fourchette, c\'est…', options: ['Attaquer deux pièces en même temps', 'Échanger deux pièces', 'Bloquer un pion'], answer: 0 },
          { q: 'Quand une pièce est clouée sur son roi, elle…', options: ['Peut bouger librement', 'Ne peut pas bouger légalement (sauf le long de la ligne du clouage)', 'Est capturée'], answer: 1 },
          { q: 'Dans une enfilade, la pièce la plus précieuse est…', options: ['Derrière', 'Devant', 'Hors de la ligne'], answer: 1, explain: 'Elle est devant, doit bouger, et la pièce derrière tombe.' }
        ] }
      ]
    },
    {
      id: 'tactiques-2', level: 'intermediaire', duration: '20 min',
      title: 'Tactiques II : découverte, déviation, attraction',
      summary: 'Les combinaisons qui font les plus belles parties.',
      blocks: [
        { type: 'text', html: `
          <h3>L'attaque à la découverte</h3>
          <p>Une pièce se déplace et <strong>démasque</strong> l'attaque d'une autre pièce placée derrière elle. Si la pièce démasquée donne échec, c'est un <strong>échec à la découverte</strong> : la pièce qui bouge peut alors attaquer ce qu'elle veut, l'adversaire étant occupé à parer l'échec.</p>
          <p>Si la pièce qui bouge donne <em>aussi</em> échec, c'est un <strong>échec double</strong> : la seule défense est de déplacer le roi. C'est l'un des coups les plus puissants du jeu.</p>` },
        { type: 'puzzle', title: 'Échec à la découverte', fen: '4k3/8/8/7q/4B3/8/8/K3R3 w - - 0 1', solution: ['e4f3'], alternatives: ['e4g6'], prompt: 'Ta tour e1 est cachée derrière ton fou. Déplace le fou en donnant échec à la découverte ET en attaquant la dame.', hint: 'Le fou doit aller sur une case qui touche h5 en diagonale.', solutionText: 'Ff3+ (ou Fg6+) puis le fou prend la dame.', success: 'Les Noirs doivent parer l\'échec de la tour et ne peuvent pas sauver leur dame !' },
        { type: 'text', html: `
          <h3>La déviation</h3>
          <p>On force une pièce adverse à quitter une case ou une ligne qu'elle défend. Souvent par un sacrifice : « si tu prends, tu ne défends plus ».</p>
          <h3>L'attraction</h3>
          <p>On force une pièce (souvent le roi) à venir sur une case où elle subira une tactique : une fourchette, un mat…</p>
          <h3>L'élimination du défenseur</h3>
          <p>On capture ou on échange la pièce qui protège une case clé ou une autre pièce.</p>
          <h3>Le moulin, le rayon X, la surcharge…</h3>
          <p>Une pièce <strong>surchargée</strong> a trop de tâches défensives : on en exploite une. Le <strong>rayon X</strong> est une attaque ou une défense « à travers » une pièce.</p>` },
        { type: 'callout', variant: 'key', title: 'Méthode : échecs, prises, menaces', html: '<p>À chaque coup, examine d\'abord <strong>tous les échecs</strong>, puis <strong>toutes les prises</strong>, puis <strong>toutes les menaces</strong> — pour toi comme pour ton adversaire. C\'est la routine qui permet de trouver les combinaisons et d\'éviter les gaffes.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle est la seule défense contre un échec double ?', options: ['Prendre une des pièces', 'Interposer une pièce', 'Déplacer le roi'], answer: 2 },
          { q: 'Une pièce « surchargée », c\'est…', options: ['Une pièce qui défend plusieurs choses à la fois', 'Une pièce clouée', 'Une pièce promue'], answer: 0 },
          { q: 'Par quoi commencer quand on cherche une combinaison ?', options: ['Les coups de pions', 'Les échecs, puis les prises, puis les menaces', 'Les coups de roi'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'ouvertures', level: 'intermediaire', duration: '20 min',
      title: 'Panorama des grandes ouvertures',
      summary: 'Connaître les ouvertures principales et leur esprit.',
      blocks: [
        { type: 'text', html: `<p>Plutôt que mémoriser des variantes, comprends <strong>l'idée</strong> de chaque ouverture : la structure de pions qu'elle crée et les plans typiques qui en découlent.</p>` },
        { type: 'table', headers: ['Ouverture', 'Coups', 'Esprit'], rows: [
          ['Partie Italienne', '1.e4 e5 2.Cf3 Cc6 3.Fc4', 'Développement rapide, pression sur f7. Idéale pour débuter.'],
          ['Partie Espagnole', '1.e4 e5 2.Cf3 Cc6 3.Fb5', 'Pression durable sur e5. Une des ouvertures les plus riches.'],
          ['Défense Sicilienne', '1.e4 c5', 'Déséquilibrée et combative : la réponse la plus populaire à 1.e4.'],
          ['Défense Française', '1.e4 e6 2.d4 d5', 'Solide, contre-attaque au centre avec ...c5. Le fou c8 est souvent passif.'],
          ['Défense Caro-Kann', '1.e4 c6 2.d4 d5', 'Très solide, structure saine, finales favorables.'],
          ['Gambit Dame', '1.d4 d5 2.c4', 'Les Blancs proposent un pion pour dominer le centre.'],
          ['Défenses Indiennes', '1.d4 Cf6', 'Les Noirs contrôlent le centre à distance (Est-Indienne, Nimzo-Indienne…).'],
          ['Système de Londres', '1.d4 puis Ff4, e3, c3', 'Système simple à apprendre, le même schéma contre presque tout.'],
          ['Ouverture Anglaise', '1.c4', 'Approche flexible, souvent par transposition vers des structures de 1.d4.']
        ] },
        { type: 'board', fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2', highlight: ['e4', 'c5'], title: 'La Sicilienne', caption: 'Avec 1...c5, les Noirs contrôlent d4 sans copier les Blancs : la position devient asymétrique et riche en possibilités pour les deux camps.' },
        { type: 'callout', variant: 'key', title: 'Pour aller plus loin', html: '<p>Retrouve toutes ces ouvertures (et bien d\'autres) avec leurs variantes, leurs pièges et un mode entraînement dans la <a href="#/echecs/ouvertures"><strong>📖 Bibliothèque des ouvertures</strong></a>.</p>' },
        { type: 'callout', variant: 'tip', title: 'Conseil', html: '<p>Choisis <strong>une ouverture avec les Blancs</strong>, <strong>une réponse à 1.e4</strong> et <strong>une réponse à 1.d4</strong>. Joue-les souvent et analyse tes parties : c\'est ainsi que se construit un répertoire.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle ouverture commence par 1.e4 c5 ?', options: ['La Française', 'La Sicilienne', 'La Caro-Kann'], answer: 1 },
          { q: 'Dans le Gambit Dame, les Blancs offrent…', options: ['Leur dame', 'Le pion c4', 'Le roque'], answer: 1 },
          { q: 'Quel est le meilleur moyen d\'apprendre une ouverture ?', options: ['Mémoriser 20 coups de théorie', 'Comprendre les plans et jouer/analyser des parties', 'Changer d\'ouverture à chaque partie'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'finales-pions', level: 'intermediaire', duration: '20 min',
      title: 'Les finales de pions',
      summary: 'L\'opposition, la règle du carré et le roi actif.',
      blocks: [
        { type: 'text', html: `
          <p>Les finales de roi et pions sont la base de toutes les finales : chaque échange de pièces peut y mener, il faut donc savoir les évaluer.</p>
          <h3>1. Le roi devient une pièce d'attaque</h3>
          <p>En finale, il n'y a plus de danger de mat : <strong>centralise et active ton roi</strong> immédiatement.</p>
          <h3>2. La règle du carré</h3>
          <p>Pour savoir si un roi peut rattraper un pion passé, trace un carré entre le pion et sa case de promotion. Si le roi peut <strong>entrer dans le carré</strong> (en tenant compte du trait), il rattrape le pion.</p>` },
        { type: 'board', fen: '8/8/8/3k4/7P/8/8/K7 b - - 0 1', highlight: ['e4', 'e5', 'e6', 'e7', 'e8', 'f4', 'f8', 'g4', 'g8', 'h8'], title: 'La règle du carré', caption: 'Le carré du pion h4 va de e4 à h8. Les Noirs jouent : Re5 entre dans le carré et le pion sera rattrapé. Si c\'étaient aux Blancs de jouer, h5 ferait sortir le roi du carré et le pion irait à dame.' },
        { type: 'text', html: `
          <h3>3. L'opposition</h3>
          <p>Deux rois sont en <strong>opposition</strong> quand ils se font face avec une seule case entre eux. Le joueur qui n'a <strong>pas le trait</strong> « a l'opposition » : l'autre roi doit céder le passage. C'est la clé pour savoir si un pion peut être promu.</p>` },
        { type: 'board', fen: '8/8/4k3/8/4K3/8/8/8 w - - 0 1', highlight: ['e4', 'e6'], title: 'Opposition directe', caption: 'Trait aux Blancs : ce sont les Noirs qui ont l\'opposition. Le roi blanc doit s\'écarter et ne peut pas avancer en e5.' },
        { type: 'callout', variant: 'key', title: 'Règle d\'or : roi + pion contre roi', html: '<ul><li>Si ton roi est <strong>devant son pion</strong> et a l\'opposition, tu gagnes généralement.</li><li>Pour le défenseur, garder son roi devant le pion (et reprendre l\'opposition) mène souvent à la nulle.</li><li>Le pion-tour (colonne a ou h) est presque toujours nul si le roi défenseur atteint le coin.</li></ul>' },
        { type: 'quiz', questions: [
          { q: 'En finale, le roi doit…', options: ['Rester caché derrière ses pions', 'Se centraliser et devenir actif', 'Aller dans le coin'], answer: 1 },
          { q: 'Deux rois en e4 et e6, trait aux Blancs. Qui a l\'opposition ?', options: ['Les Blancs', 'Les Noirs'], answer: 1, explain: 'C\'est le camp qui n\'a pas le trait qui a l\'opposition.' },
          { q: 'La règle du carré sert à savoir…', options: ['Si un roi peut rattraper un pion passé', 'Combien de coups dure une partie', 'Si on peut roquer'], answer: 0 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'structures-pions', level: 'avance', duration: '25 min',
      title: 'Les structures de pions',
      summary: 'Faiblesses, forces et plans qui découlent de la structure.',
      blocks: [
        { type: 'text', html: `
          <p>Philidor disait : « Les pions sont l'âme des échecs ». Les pions bougent lentement et ne reculent jamais : <strong>la structure de pions détermine les plans</strong> des deux camps.</p>` },
        { type: 'table', headers: ['Structure', 'Définition', 'Comment la traiter'], rows: [
          ['Pion isolé', 'Aucun pion ami sur les colonnes voisines', 'Faible en finale (case devant lui = avant-poste adverse), mais donne de l\'activité en milieu de partie. Avec : attaque. Contre : bloque-le et échange les pièces.'],
          ['Pions doublés', 'Deux pions sur la même colonne', 'Souvent faibles et peu mobiles, mais ouvrent une colonne pour les tours.'],
          ['Pion arriéré', 'Ne peut plus être soutenu par un pion voisin et ne peut pas avancer sans risque', 'Cible fixe : attaque-le de face sur une colonne semi-ouverte.'],
          ['Pion passé', 'Aucun pion adverse ne peut l\'arrêter sur sa route', 'Un atout majeur, surtout en finale. « Les pions passés doivent être poussés. »'],
          ['Chaîne de pions', 'Pions en diagonale qui se protègent', 'Attaque la base de la chaîne (le pion le plus en arrière).'],
          ['Majorité', 'Plus de pions que l\'adversaire sur une aile', 'Avance-la pour créer un pion passé.']
        ] },
        { type: 'board', fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 10', highlight: ['d4'], title: 'Le pion dame isolé', caption: 'Structure très fréquente. Le pion d4 contrôle e5 et c5 et donne de l\'espace aux Blancs, qui doivent attaquer. Les Noirs veulent bloquer la case d5 (idéalement avec un cavalier) et échanger les pièces pour viser la faiblesse en finale.' },
        { type: 'callout', variant: 'tip', title: 'Réflexe de joueur fort', html: '<p>Avant de chercher un coup, regarde les pions : quelles sont les faiblesses de chaque camp ? quelles colonnes sont ouvertes ? de quel côté dois-je jouer ? Le plan découle presque toujours de la structure.</p>' },
        { type: 'quiz', questions: [
          { q: 'Où faut-il attaquer une chaîne de pions ?', options: ['À sa tête (le pion le plus avancé)', 'À sa base', 'Nulle part, elle est invulnérable'], answer: 1 },
          { q: 'Contre un pion isolé, la stratégie classique est…', options: ['Bloquer la case devant lui et échanger les pièces', 'Attaquer le roi à tout prix', 'Le laisser avancer'], answer: 0 },
          { q: 'Un pion passé est un pion…', options: ['Déjà promu', 'Qu\'aucun pion adverse ne peut arrêter', 'Qui a pris en passant'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'activite-pieces', level: 'avance', duration: '20 min',
      title: 'Activité des pièces et cases fortes',
      summary: 'Avant-postes, bon et mauvais fou, colonnes ouvertes, 7e rangée.',
      blocks: [
        { type: 'text', html: `
          <h3>Les avant-postes</h3>
          <p>Une case forte (ou avant-poste) est une case dans le camp adverse, <strong>protégée par un de tes pions</strong> et qui <strong>ne peut plus être attaquée par un pion adverse</strong>. Un cavalier installé sur un avant-poste central peut valoir plus qu'une tour.</p>
          <h3>Bon fou et mauvais fou</h3>
          <p>Un fou est « mauvais » quand ses propres pions sont bloqués sur des cases de sa couleur : il n'a pas d'avenir. Règle pratique : <strong>place tes pions sur la couleur opposée à celle de ton fou</strong>, ou échange ton mauvais fou.</p>
          <h3>La paire de fous</h3>
          <p>Avoir les deux fous contre fou + cavalier ou deux cavaliers est un avantage reconnu, surtout dans les positions ouvertes.</p>
          <h3>Les tours</h3>
          <ul>
            <li>Place-les sur les <strong>colonnes ouvertes</strong> (sans pions) ou semi-ouvertes.</li>
            <li>Une tour sur la <strong>7e rangée</strong> attaque les pions et enferme le roi adverse. Deux tours sur la 7e (« les cochons ») sont souvent décisives.</li>
            <li>Doubler les tours multiplie la pression sur une colonne.</li>
          </ul>
          <h3>La pire pièce</h3>
          <p>Conseil d'entraîneur : quand tu ne sais pas quoi jouer, <strong>améliore ta pièce la plus mal placée</strong>.</p>` },
        { type: 'board', fen: 'r4rk1/pp3ppp/3p4/2pNp3/2P1P3/8/PP3PPP/R4RK1 w - - 0 1', highlight: ['d5'], title: 'Cavalier sur un avant-poste', caption: 'Le cavalier d5 est protégé par les pions c4 et e4, et aucun pion noir ne peut plus le chasser : c\'est une pièce dominante.' },
        { type: 'quiz', questions: [
          { q: 'Un avant-poste est une case…', options: ['Qu\'aucun pion adverse ne peut attaquer', 'Sur le bord de l\'échiquier', 'Occupée par le roi'], answer: 0 },
          { q: 'Un « mauvais fou » a…', options: ['Ses pions sur des cases de sa couleur', 'Ses pions sur l\'autre couleur', 'Déjà été échangé'], answer: 0 },
          { q: 'Que faire quand on n\'a pas de plan clair ?', options: ['Pousser un pion au hasard', 'Améliorer sa pièce la plus mal placée', 'Proposer nulle'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'finales-tours', level: 'avance', duration: '25 min',
      title: 'Les finales de tours',
      summary: 'Les positions de Lucena et de Philidor, à connaître absolument.',
      blocks: [
        { type: 'text', html: `
          <p>Les finales de tours sont les plus fréquentes de toutes (environ une partie sur dix). Deux positions théoriques sont indispensables : <strong>Lucena</strong> (comment gagner) et <strong>Philidor</strong> (comment faire nulle).</p>
          <h3>Position de Lucena : « construire le pont »</h3>
          <p>Le pion est sur la 7e rangée, le roi de l'attaquant est sur la case de promotion, le roi défenseur est coupé. La méthode : la tour se place sur la <strong>4e rangée</strong>, le roi sort, et quand les échecs arrivent, la tour s'interpose : c'est le « pont ».</p>` },
        { type: 'board', fen: '3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1', highlight: ['d8', 'd7'], title: 'Lucena', caption: 'La tour f1 coupe le roi noir. Plan gagnant : 1.Tf4! (la tour monte en 4e rangée) Tc1 2.Re7 Te1+ 3.Rd6 Td1+ 4.Re6 Te1+ 5.Rd5 Td1+ 6.Td4 : le « pont » est construit et le pion va à dame.' },
        { type: 'text', html: `
          <h3>Position de Philidor : la défense par la 6e rangée</h3>
          <p>Le défenseur a son roi devant le pion. Sa tour se place sur sa <strong>3e rangée</strong> (la 6e pour les Noirs) pour empêcher le roi adverse d'avancer. Dès que le pion avance sur cette rangée, la tour part à l'autre bout et donne des <strong>échecs par derrière</strong> : le roi adverse n'a plus d'abri.</p>` },
        { type: 'board', fen: '4k3/8/r7/3PK3/8/8/8/7R b - - 0 1', highlight: ['a6', 'e8'], title: 'Philidor', caption: 'La tour noire garde la 6e rangée. Le roi blanc ne peut pas monter en 6e rangée. Si les Blancs poussent d6, la tour file en a1 et donne des échecs par derrière : nulle.' },
        { type: 'callout', variant: 'key', title: 'Principes généraux', html: '<ul><li><strong>Activité avant tout</strong> : une tour active vaut souvent un pion.</li><li><strong>Règle de Tarrasch</strong> : les tours se placent derrière les pions passés (les siens comme ceux de l\'adversaire).</li><li>Coupe le roi adverse loin du pion.</li></ul>' },
        { type: 'quiz', questions: [
          { q: 'La position de Lucena est une technique pour…', options: ['Gagner', 'Faire nulle'], answer: 0 },
          { q: 'Dans la défense de Philidor, quand la tour donne-t-elle des échecs par derrière ?', options: ['Immédiatement', 'Dès que le pion avance sur la 3e rangée du défenseur', 'Jamais'], answer: 1 },
          { q: 'D\'après la règle de Tarrasch, où placer ses tours ?', options: ['Devant les pions passés', 'Derrière les pions passés', 'Sur le bord'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'calcul', level: 'avance', duration: '20 min',
      title: 'Calcul et visualisation',
      summary: 'Coups candidats, calcul de variantes forcées et vérification anti-gaffe.',
      blocks: [
        { type: 'text', html: `
          <h3>La méthode des coups candidats</h3>
          <ol>
            <li>Liste <strong>2 ou 3 coups candidats</strong> (en commençant par les coups forçants : échecs, prises, menaces).</li>
            <li>Calcule chaque variante <strong>une seule fois</strong>, jusqu'à une position calme que tu peux évaluer.</li>
            <li>Compare les évaluations et choisis.</li>
            <li><strong>Vérification anti-gaffe</strong> : avant de jouer, demande-toi « quelle est la meilleure réponse de mon adversaire ? »</li>
          </ol>
          <h3>Visualiser</h3>
          <p>Pour progresser en calcul : résous des exercices <strong>sans bouger les pièces</strong>, entraîne-toi aux parties à l'aveugle sur de courtes séquences, et cherche à noter la position finale de ta variante.</p>` },
        { type: 'puzzle', title: 'Mat en 2', fen: '4r1k1/3q1ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1', solution: ['e2e8', 'd7e8', 'e1e8'], prompt: 'Les Blancs jouent et matent en deux coups. Calcule la variante forcée avant de jouer !', hint: 'Le défenseur de la dernière rangée peut être dévié…', solutionText: '1.Dxe8+ Dxe8 2.Txe8#', success: 'Sacrifice de dame, déviation, puis mat du couloir. Bravo !' },
        { type: 'callout', variant: 'warn', title: 'Piège classique', html: '<p>Arrêter son calcul juste avant le coup intermédiaire adverse (« zwischenzug »). Dans chaque variante, vérifie si l\'adversaire a un échec ou une prise avant de recapturer.</p>' },
        { type: 'quiz', questions: [
          { q: 'Par quels coups commencer l\'analyse des candidats ?', options: ['Les coups calmes', 'Les coups forçants (échecs, prises, menaces)', 'Les coups de roi'], answer: 1 },
          { q: 'Un « zwischenzug » est…', options: ['Un coup intermédiaire inattendu', 'Une ouverture allemande', 'Une finale de tours'], answer: 0 },
          { q: 'La vérification anti-gaffe consiste à…', options: ['Jouer vite', 'Chercher la meilleure réponse adverse avant de jouer', 'Recompter le matériel'], answer: 1 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'repertoire', level: 'expert', duration: '20 min',
      title: 'Construire un répertoire d\'ouvertures',
      summary: 'Choisir, préparer et entretenir ses ouvertures comme un joueur titré.',
      blocks: [
        { type: 'text', html: `
          <h3>1. Choisir selon son style</h3>
          <p>Tu aimes l'attaque et les complications ? Sicilienne, gambits, Est-Indienne. Tu préfères les positions saines ? Caro-Kann, Gambit Dame refusé, Système de Londres. Le meilleur répertoire est celui dont tu <strong>comprends les positions de milieu de partie</strong>.</p>
          <h3>2. Organiser sa préparation</h3>
          <ul>
            <li>Construis un <strong>arbre de variantes</strong> (dans un logiciel ou une étude Lichess) avec, pour chaque ligne, les idées clés en commentaires.</li>
            <li>Étudie des <strong>parties modèles</strong> de joueurs forts dans tes ouvertures : c'est là qu'on apprend les plans.</li>
            <li>Utilise l'<strong>explorateur d'ouvertures</strong> (Lichess, bases de données de maîtres) pour voir ce qui se joue réellement à ton niveau.</li>
            <li>Mémorise avec de la <strong>répétition espacée</strong> (outils de type Chessable, cartes de révision).</li>
          </ul>
          <h3>3. Entretenir</h3>
          <p>Après chaque partie, compare ce que tu as joué avec ton fichier : où es-tu sorti de ta préparation ? qu'a joué l'adversaire ? Mets à jour l'arbre. Les joueurs titrés font ce travail en continu, et préparent aussi des lignes spécifiques contre leurs adversaires.</p>` },
        { type: 'callout', variant: 'tip', title: 'Utiliser un moteur intelligemment', html: '<p>Le moteur (Stockfish) évalue les positions, mais il ne t\'explique pas les plans. Avant de le consulter, forme ta propre opinion. Méfie-toi des lignes « +0.3 » qui sont injouables humainement.</p>' },
        { type: 'quiz', questions: [
          { q: 'Le critère n°1 pour choisir une ouverture est…', options: ['Sa popularité chez les champions du monde', 'La compréhension des positions qui en découlent', 'Le nombre de pièges possibles'], answer: 1 },
          { q: 'Pourquoi étudier des parties modèles ?', options: ['Pour apprendre les plans typiques', 'Pour tricher', 'Pour éviter de calculer'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'strategie-avancee', level: 'expert', duration: '25 min',
      title: 'Stratégie avancée : prophylaxie et plans',
      summary: 'Déséquilibres, prophylaxie, principe des deux faiblesses et conversion d\'un avantage.',
      blocks: [
        { type: 'text', html: `
          <h3>Lire les déséquilibres</h3>
          <p>Chaque position contient des déséquilibres : matériel, structure de pions, pièces mineures (fou contre cavalier), espace, développement, contrôle de colonnes ou de cases, sécurité du roi, initiative. Le plan consiste à <strong>jouer avec tes déséquilibres favorables</strong> et à neutraliser ceux de l'adversaire.</p>
          <h3>La prophylaxie</h3>
          <p>Concept popularisé par Nimzowitsch et Karpov : avant de réaliser ton plan, demande-toi <strong>« que veut faire mon adversaire ? »</strong> et empêche-le. Un coup prophylactique (comme un coup de roi « inutile » en apparence) peut briser toute la stratégie adverse.</p>
          <h3>Le principe des deux faiblesses</h3>
          <p>Une seule faiblesse peut souvent être défendue. Les forts joueurs <strong>créent une deuxième faiblesse</strong> sur l'autre aile, puis alternent les attaques : la défense finit par céder.</p>
          <h3>Convertir un avantage</h3>
          <ul>
            <li>« Ne te presse pas » : améliore toutes tes pièces avant de passer à l'action.</li>
            <li>Avec un avantage matériel, <strong>échange les pièces, pas les pions</strong>.</li>
            <li>Élimine le contre-jeu adverse avant tout.</li>
          </ul>
          <h3>Attaquer le roi</h3>
          <p>Avec des roques opposés, la course aux pions-leviers est souvent décisive : avance tes pions vers le roi adverse pour ouvrir des colonnes. Avec des roques du même côté, une attaque demande généralement plus de pièces et un centre stable.</p>` },
        { type: 'callout', variant: 'key', title: 'La règle d\'or du centre', html: '<p>Une attaque sur une aile se repousse par une contre-attaque au centre. Avant d\'attaquer sur l\'aile, assure-toi que ton centre est solide (fermé ou contrôlé).</p>' },
        { type: 'quiz', questions: [
          { q: 'La prophylaxie consiste à…', options: ['Attaquer le plus vite possible', 'Empêcher les plans de l\'adversaire', 'Échanger toutes les pièces'], answer: 1 },
          { q: 'Avec un avantage matériel, il faut en général échanger…', options: ['Les pions', 'Les pièces'], answer: 1 },
          { q: 'Le principe des deux faiblesses dit qu\'il faut…', options: ['Créer une seconde faiblesse sur l\'autre aile', 'Ne jamais avoir de faiblesse', 'Échanger son roi'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'entrainement', level: 'expert', duration: '15 min',
      title: 'S\'entraîner pour atteindre le top',
      summary: 'Plan d\'entraînement, analyse de ses parties, psychologie et gestion du temps.',
      blocks: [
        { type: 'text', html: `
          <h3>Un plan d'entraînement équilibré</h3>
          <p>Les joueurs qui progressent le plus suivent un plan régulier plutôt que de longues séances occasionnelles.</p>` },
        { type: 'table', headers: ['Activité', 'Part du temps', 'Pourquoi'], rows: [
          ['Tactique (exercices)', '25-30 %', 'La reconnaissance de motifs décide la majorité des parties.'],
          ['Jouer des parties lentes', '20-25 %', 'Cadences 15+10 ou plus : on y réfléchit vraiment. Le blitz seul fait peu progresser.'],
          ['Analyser ses parties', '20 %', 'Sans moteur d\'abord, puis avec. C\'est là qu\'on découvre ses vraies faiblesses.'],
          ['Finales', '15 %', 'Technique durable qui ne se démode jamais.'],
          ['Ouvertures / parties modèles', '10-15 %', 'Comprendre les plans de son répertoire.']
        ] },
        { type: 'text', html: `
          <h3>Analyser une partie comme un pro</h3>
          <ol>
            <li>Juste après la partie, note tes pensées pendant le jeu (ce que tu craignais, ce que tu as calculé).</li>
            <li>Analyse seul, sans moteur, les moments critiques.</li>
            <li>Vérifie avec le moteur et identifie <strong>la cause</strong> de chaque erreur : tactique manquée, mauvaise évaluation, manque de temps, ouverture…</li>
            <li>Tiens un carnet de tes erreurs récurrentes.</li>
          </ol>
          <h3>Gestion du temps et psychologie</h3>
          <ul>
            <li>Investis du temps aux <strong>moments critiques</strong> (changement de structure, échanges, premières décisions hors théorie) et joue vite les coups évidents.</li>
            <li>Évite le zeitnot : garde une réserve pour la fin de partie.</li>
            <li>Après une erreur, ne panique pas : réévalue la position comme si elle était nouvelle.</li>
            <li>Joue la position, pas l'adversaire ni son classement.</li>
          </ul>` },
        { type: 'table', headers: ['Classement Elo (FIDE)', 'Niveau approximatif'], rows: [
          ['< 1200', 'Débutant : connaît les règles, gaffes fréquentes'],
          ['1200-1600', 'Joueur de club : principes et tactiques de base'],
          ['1600-2000', 'Bon joueur de club : stratégie et finales en progrès'],
          ['2000-2300', 'Joueur fort / candidat maître'],
          ['2300-2500', 'Maître FIDE (FM), Maître International (IM)'],
          ['2500+', 'Grand Maître (GM), élite mondiale au-delà de 2700']
        ] },
        { type: 'callout', variant: 'tip', title: 'Ressources recommandées', html: '<ul><li><strong>Lichess</strong> (gratuit) : exercices, études, explorateur d\'ouvertures, analyse.</li><li><strong>Chess.com</strong> : leçons, parties, communauté.</li><li>Livres classiques : « Mon système » (Nimzowitsch), « Manuel des finales » (Dvoretsky, niveau avancé), « Comment bien jouer aux échecs » (Silman).</li><li>Rejoins un <strong>club</strong> et joue des tournois officiels : rien ne remplace les parties à cadence lente contre des humains.</li></ul>' },
        { type: 'quiz', questions: [
          { q: 'Quelle activité est la plus efficace pour découvrir ses faiblesses ?', options: ['Jouer du bullet', 'Analyser ses propres parties', 'Regarder des streams'], answer: 1 },
          { q: 'Quand faut-il investir le plus de temps de réflexion ?', options: ['Sur chaque coup, également', 'Aux moments critiques de la partie', 'Uniquement dans l\'ouverture'], answer: 1 },
          { q: 'À partir de quel classement environ devient-on Grand Maître ?', options: ['1800', '2200', '2500'], answer: 2 }
        ] }
      ]
    }
  ]
});

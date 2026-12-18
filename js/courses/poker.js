/* Parcours : Poker (Texas Hold'em No Limit) — des règles à la stratégie avancée */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'poker',
  title: 'Poker',
  icon: '🃏',
  color: '#34d399',
  tagline: 'Apprends le Texas Hold\'em : les règles, les probabilités et la stratégie des bons joueurs.',
  description: 'Un parcours en 4 niveaux sur le Texas Hold\'em No Limit : combinaisons, déroulement d\'un coup, mains de départ, outs, cotes du pot, équité, lecture des mains, bluff, tournois et théorie. Avec un calculateur d\'équité et des exercices.',
  banner: { icon: '🧮', title: 'Calculateur d\'équité', text: 'Quelles sont tes chances de gagner ? Entre deux mains et un tableau, le calcul est instantané.', href: '#/poker/equite' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant : les règles', description: 'Le déroulement d\'un coup, les combinaisons, les enchères, qui gagne, les positions et les mains de départ.' },
    { id: 'intermediaire', icon: '♠️', title: 'Intermédiaire : les fondamentaux', description: 'Ranges d\'ouverture, outs, cotes du pot, jeu après le flop, taille des mises et équité.' },
    { id: 'avance', icon: '🧠', title: 'Avancé : penser comme un pro', description: 'Lecture des mains, bluff et semi-bluff, 3-bet et stratégie de tournoi.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Théorie des jeux (GTO), exploitation, gestion de bankroll, mental… et jeu responsable.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'decouvrir', level: 'debutant', duration: '10 min',
      title: 'Découvrir le Texas Hold\'em',
      summary: 'Le but du jeu et le déroulement d\'un coup, du pré-flop à l\'abattage.',
      blocks: [
        { type: 'text', html: `
          <p>Le <strong>Texas Hold'em</strong> est la variante de poker la plus jouée au monde. Chaque joueur reçoit <strong>2 cartes privées</strong>, et <strong>5 cartes communes</strong> sont dévoilées au milieu de la table (le « tableau »). Le but : former la <strong>meilleure combinaison de 5 cartes</strong> parmi ces 7, ou faire coucher tous les adversaires.</p>
          <p>On ne gagne pas des « manches » mais des <strong>jetons</strong> : chaque coup, les joueurs misent dans un <strong>pot</strong> commun, et le gagnant du coup remporte le pot.</p>
          <h3>Le déroulement d'un coup</h3>
          <ol>
            <li><strong>Les blindes</strong> : les deux joueurs à gauche du bouton (le donneur) posent une mise obligatoire, la <strong>petite blinde</strong> et la <strong>grosse blinde</strong>. Sans elles, personne n'aurait de raison de miser.</li>
            <li><strong>Le pré-flop</strong> : chacun reçoit 2 cartes, puis premier tour d'enchères.</li>
            <li><strong>Le flop</strong> : 3 cartes communes sont retournées, deuxième tour d'enchères.</li>
            <li><strong>Le turn</strong> : une 4e carte commune, troisième tour d'enchères.</li>
            <li><strong>La river</strong> : la 5e et dernière carte, dernier tour d'enchères.</li>
            <li><strong>L'abattage</strong> (showdown) : s'il reste plusieurs joueurs, ils montrent leurs cartes et la meilleure combinaison gagne.</li>
          </ol>` },
        { type: 'cards', evaluate: true, title: 'Exemple de coup complet', rows: [
          { label: 'Ta main', cards: 'Ah Kh' },
          { label: 'Adversaire', cards: 'Qs Qd' },
          { label: 'Tableau', cards: 'Kd 7h 2c Qh 9h', board: true }
        ], caption: 'Au flop (Roi, 7, 2), ta paire de Rois mène. Au turn, la Dame donne un brelan à l\'adversaire… mais la river (9♥) te donne une couleur à l\'As : tu gagnes le pot !' },
        { type: 'callout', variant: 'key', title: 'L\'essentiel', html: '<p>Un coup se termine dès qu\'il ne reste qu\'un joueur (les autres se sont couchés) : il gagne le pot sans montrer ses cartes. C\'est pour cela que le <strong>bluff</strong> existe : on peut gagner avec la plus mauvaise main.</p>' },
        { type: 'quiz', questions: [
          { q: 'Combien de cartes privées reçoit chaque joueur ?', options: ['2', '4', '5'], answer: 0 },
          { q: 'Combien de cartes sont retournées au flop ?', options: ['1', '3', '5'], answer: 1 },
          { q: 'Dans quel ordre arrivent les cartes communes ?', options: ['Flop, river, turn', 'Flop, turn, river', 'Turn, flop, river'], answer: 1 },
          { q: 'Avec combien de cartes forme-t-on sa combinaison ?', options: ['Les 5 meilleures parmi 7', 'Ses 2 cartes seulement', 'Les 7 cartes'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'combinaisons', level: 'debutant', duration: '15 min',
      title: 'Les combinaisons',
      summary: 'De la carte haute à la quinte flush royale : le classement à connaître par cœur.',
      blocks: [
        { type: 'text', html: `<p>Il faut connaître ce classement <strong>parfaitement</strong>. Les cartes vont de la plus faible à la plus forte : 2, 3, 4, 5, 6, 7, 8, 9, 10, Valet (J), Dame (Q), Roi (K), As (A). L'As peut aussi servir de carte la plus basse dans la quinte A-2-3-4-5. Les 4 couleurs (♠ pique, ♥ cœur, ♦ carreau, ♣ trèfle) ont toutes la même valeur.</p>` },
        { type: 'ranking' },
        { type: 'callout', variant: 'tip', title: 'Les pièges classiques', html: '<ul><li>La <strong>couleur bat la quinte</strong> (elle est plus rare).</li><li>Le <strong>full bat la couleur</strong>.</li><li>Une quinte ne « fait pas le tour » : Q-K-A-2-3 n\'est pas une quinte.</li><li>Attention, ♥ et ♦ sont tous deux rouges, ♠ et ♣ tous deux noirs : pour une couleur, vérifie bien le symbole, pas seulement la teinte.</li></ul>' },
        { type: 'handnamedrill', prompt: 'Trouve la meilleure combinaison de 5 cartes parmi tes 2 cartes et les 5 du tableau.' },
        { type: 'quiz', questions: [
          { q: 'Quelle combinaison est la plus forte ?', options: ['Quinte', 'Couleur', 'Brelan'], answer: 1 },
          { q: 'Un full, c\'est…', options: ['Un brelan et une paire', 'Deux paires', 'Cinq cartes de même couleur'], answer: 0 },
          { q: 'A-2-3-4-5 est-elle une quinte ?', options: ['Oui', 'Non'], answer: 0, explain: 'Oui : c\'est la plus petite quinte, appelée « la roue ».' },
          { q: 'Qu\'est-ce qui bat un brelan ?', options: ['Une double paire', 'Une quinte', 'Une paire d\'As'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'encheres', level: 'debutant', duration: '15 min',
      title: 'Les enchères',
      summary: 'Parole, mise, suivre, relance, tapis : comment se déroule un tour d\'enchères.',
      blocks: [
        { type: 'text', html: `
          <p>À chaque tour d'enchères, les joueurs parlent <strong>chacun leur tour, dans le sens des aiguilles d'une montre</strong>. Les actions possibles :</p>` },
        { type: 'table', headers: ['Action', 'En anglais', 'Quand ?', 'Effet'], rows: [
          ['Parole', 'Check', 'Personne n\'a misé', 'Tu passes ton tour sans miser.'],
          ['Miser', 'Bet', 'Personne n\'a misé', 'Tu mets des jetons dans le pot.'],
          ['Suivre', 'Call', 'Quelqu\'un a misé', 'Tu égalises la mise.'],
          ['Relancer', 'Raise', 'Quelqu\'un a misé', 'Tu mises plus que lui : les autres doivent suivre ta mise.'],
          ['Se coucher', 'Fold', 'À tout moment', 'Tu abandonnes le coup et tes cartes (et les jetons déjà misés).'],
          ['Tapis', 'All-in', 'À tout moment', 'Tu mises tous tes jetons.']
        ] },
        { type: 'text', html: `
          <h3>Les règles importantes</h3>
          <ul>
            <li><strong>No Limit</strong> : tu peux miser autant que tu veux, jusqu'à tout ton tapis. Une relance doit être au moins égale à la mise ou relance précédente.</li>
            <li>Le tour d'enchères se termine quand <strong>tous les joueurs restants ont misé la même somme</strong>.</li>
            <li><strong>Au pré-flop</strong>, le premier à parler est le joueur à gauche de la grosse blinde. La grosse blinde parle en dernier (elle peut « checker » si personne n'a relancé).</li>
            <li><strong>Après le flop</strong>, le premier joueur encore en jeu à gauche du bouton parle en premier ; le bouton parle en dernier.</li>
            <li><strong>Tapis et pot secondaire</strong> : un joueur à tapis ne peut gagner que ce qu'il a misé face à chaque adversaire. Le surplus forme un pot « secondaire » entre les autres joueurs.</li>
          </ul>` },
        { type: 'callout', variant: 'info', title: 'Exemple', html: '<p>Blindes 1/2. Ana (première à parler) relance à 6. Ben suit 6. Chloé se couche. La grosse blinde (qui a déjà 2) complète de 4 pour suivre. Il y a 6 + 6 + 6 + 1 (petite blinde couchée) = <strong>19</strong> dans le pot, et 3 joueurs voient le flop.</p>' },
        { type: 'quiz', questions: [
          { q: 'Personne n\'a misé : que peux-tu faire sans mettre de jetons ?', options: ['Suivre', 'Checker (parole)', 'Relancer'], answer: 1 },
          { q: 'Au pré-flop, qui parle en dernier ?', options: ['Le bouton', 'La grosse blinde', 'La petite blinde'], answer: 1 },
          { q: 'Que signifie « No Limit » ?', options: ['On peut miser tout son tapis', 'Pas de limite de joueurs', 'Pas de blindes'], answer: 0 },
          { q: 'Que perd un joueur qui se couche ?', options: ['Rien', 'Les jetons déjà mis dans le pot', 'Tout son tapis'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'qui-gagne', level: 'debutant', duration: '15 min',
      title: 'Qui gagne ? Kickers et partages',
      summary: 'Départager deux mains : cartes utilisées, kicker, jouer le tableau, partage du pot.',
      blocks: [
        { type: 'text', html: `
          <p>À l'abattage, chaque joueur garde les <strong>5 meilleures cartes</strong> parmi ses 7. Il peut utiliser ses 2 cartes, une seule, ou aucune (on dit alors qu'il « joue le tableau »).</p>
          <p>Si deux joueurs ont le même type de combinaison, on compare les cartes <strong>dans l'ordre d'importance</strong> : d'abord la hauteur de la combinaison, puis les cartes restantes, appelées <strong>kickers</strong>.</p>` },
        { type: 'cards', evaluate: true, title: 'Le kicker décide', rows: [
          { label: 'Joueur 1', cards: 'Ah Kc' },
          { label: 'Joueur 2', cards: 'Ad Qs' },
          { label: 'Tableau', cards: 'As 9d 6c 4h 2s', board: true }
        ], caption: 'Les deux ont une paire d\'As. Le Roi du joueur 1 bat la Dame du joueur 2 : c\'est le kicker qui fait la différence.' },
        { type: 'cards', evaluate: true, title: 'Le kicker ne compte pas toujours', rows: [
          { label: 'Joueur 1', cards: 'Ah 3c' },
          { label: 'Joueur 2', cards: 'Ad 7s' },
          { label: 'Tableau', cards: 'As Kd Qc Jh 9s', board: true }
        ], caption: 'Paire d\'As pour les deux, et les 5 meilleures cartes sont A-A-K-Q-J pour chacun : le 3 et le 7 ne jouent pas. Égalité, le pot est partagé.' },
        { type: 'cards', evaluate: true, title: 'Jouer le tableau', rows: [
          { label: 'Joueur 1', cards: '9c 9d' },
          { label: 'Joueur 2', cards: '2h 3h' },
          { label: 'Tableau', cards: 'As Kd Qc Jh Ts', board: true }
        ], caption: 'Le tableau contient déjà la meilleure quinte possible (10-V-D-R-A). Aucun joueur ne peut faire mieux avec ses cartes : les deux « jouent le tableau » et se partagent le pot.' },
        { type: 'showdowndrill', prompt: 'Compare les deux mains et désigne le gagnant.' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un kicker ?', options: ['Une carte d\'accompagnement qui départage', 'Une carte du flop', 'Une mise obligatoire'], answer: 0 },
          { q: 'Deux joueurs ont une couleur : qui gagne ?', options: ['Celui qui a la plus haute carte dans sa couleur', 'Le premier à parler', 'Égalité systématique'], answer: 0 },
          { q: 'Peut-on gagner sans utiliser ses propres cartes ?', options: ['Non', 'Oui, en jouant le tableau (au mieux un partage)'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'positions', level: 'debutant', duration: '10 min',
      title: 'Les positions à la table',
      summary: 'Bouton, blindes, UTG, cutoff : pourquoi parler en dernier est un avantage énorme.',
      blocks: [
        { type: 'text', html: `
          <p>Sur une table à 6 joueurs (le format le plus courant en ligne), chaque place a un nom. Le bouton tourne d'une place à chaque coup, donc chacun passe par toutes les positions.</p>` },
        { type: 'table', headers: ['Position', 'Nom complet', 'Parole avant le flop', 'Parole après le flop'], rows: [
          ['SB', 'Petite blinde (small blind)', '5e', '1re'],
          ['BB', 'Grosse blinde (big blind)', '6e (dernière)', '2e'],
          ['UTG', 'Under the gun (« sous le pistolet »)', '1re', '3e'],
          ['HJ', 'Hijack', '2e', '4e'],
          ['CO', 'Cutoff', '3e', '5e'],
          ['BTN', 'Bouton (donneur)', '4e', '6e (dernière)']
        ] },
        { type: 'text', html: `
          <h3>Pourquoi la position compte autant</h3>
          <p>Le joueur qui parle <strong>en dernier</strong> (on dit qu'il est « en position ») voit ce que font les autres avant de décider. Il a plus d'informations, il contrôle la taille du pot, il bluffe plus facilement et il peut prendre une carte gratuite quand tout le monde checke.</p>
          <p>Conséquence directe : <strong>plus ta position est tardive, plus tu peux jouer de mains</strong>. Au bouton, on joue presque la moitié des mains ; en UTG, moins d'une sur cinq.</p>` },
        { type: 'callout', variant: 'key', title: 'À retenir', html: '<p>Les blindes sont les pires positions : elles ont déjà misé (obligatoirement) et parlent en premier après le flop. C\'est là que presque tous les joueurs perdent de l\'argent… l\'objectif est de perdre le moins possible.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle position parle en dernier après le flop ?', options: ['La grosse blinde', 'Le bouton', 'UTG'], answer: 1 },
          { q: 'Pourquoi joue-t-on plus de mains au bouton ?', options: ['Parce qu\'on parle en dernier après le flop', 'Parce qu\'on a plus de jetons', 'Parce que les cartes sont meilleures'], answer: 0 },
          { q: 'Qui parle en premier avant le flop ?', options: ['UTG', 'La petite blinde', 'Le bouton'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'mains-depart', level: 'debutant', duration: '15 min',
      title: 'Les mains de départ',
      summary: 'Paires, mains assorties et dépareillées : quelles mains valent la peine d\'être jouées.',
      blocks: [
        { type: 'text', html: `
          <p>Il existe 1 326 façons de recevoir 2 cartes, mais seulement <strong>169 mains différentes</strong> si on ignore les couleurs exactes. On les note ainsi :</p>
          <ul>
            <li><strong>AA, KK, 77…</strong> : les paires (13 mains, 6 combinaisons chacune).</li>
            <li><strong>AKs, 98s…</strong> : deux cartes de la même couleur, « s » pour <em>suited</em> (assorties ; 4 combinaisons).</li>
            <li><strong>AKo, 98o…</strong> : deux couleurs différentes, « o » pour <em>offsuit</em> (dépareillées ; 12 combinaisons).</li>
          </ul>` },
        { type: 'table', headers: ['Statistique', 'Probabilité'], rows: [
          ['Recevoir une paire d\'As', '1 fois sur 221 (0,45 %)'],
          ['Recevoir une paire (n\'importe laquelle)', '1 fois sur 17 (5,9 %)'],
          ['Recevoir deux cartes assorties', '23,5 %'],
          ['Avec une paire, toucher un brelan ou mieux au flop', 'environ 12 % (1 fois sur 8,5)'],
          ['Avec deux cartes assorties, finir avec une couleur à la river', 'environ 6 %']
        ] },
        { type: 'text', html: `
          <h3>Ce qui fait une bonne main de départ</h3>
          <ul>
            <li><strong>Les cartes hautes</strong> : avec AK, quand tu touches une paire, c'est souvent la meilleure.</li>
            <li><strong>Les paires</strong> : déjà « faites », et les petites paires peuvent toucher un brelan caché.</li>
            <li><strong>Assorties et connectées</strong> (98s, JTs) : elles touchent des quintes et des couleurs. Être assorti ajoute environ 2 à 3 % d'équité seulement : ne surestime pas ces mains.</li>
          </ul>
          <p>La grille ci-dessous montre les mains qu'on peut ouvrir au <strong>bouton</strong> (la position la plus favorable). Les autres positions sont vues au niveau intermédiaire.</p>` },
        { type: 'rangechart', positions: ['BTN'], title: 'Les mains jouables au bouton' },
        { type: 'callout', variant: 'warn', title: 'L\'erreur n°1 des débutants', html: '<p>Jouer trop de mains. Une main comme K7o ou Q5o « semble » correcte, mais elle perd de l\'argent sur le long terme dans la plupart des positions. Commence serré, avec de bonnes cartes.</p>' },
        { type: 'quiz', questions: [
          { q: 'Que signifie « AKs » ?', options: ['As-Roi de la même couleur', 'As-Roi de couleurs différentes', 'Paire d\'As et de Rois'], answer: 0 },
          { q: 'Combien y a-t-il de combinaisons de AKo ?', options: ['4', '6', '12'], answer: 2 },
          { q: 'Combien de mains de départ différentes existe-t-il ?', options: ['52', '169', '1 326'], answer: 1, explain: '169 « types » de mains (1 326 combinaisons de cartes exactes).' }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'ranges-ouverture', level: 'intermediaire', duration: '20 min',
      title: 'Les ranges d\'ouverture',
      summary: 'Quelles mains relancer selon ta position quand personne n\'a encore relancé.',
      blocks: [
        { type: 'text', html: `
          <p>Une <strong>range</strong> est l'ensemble des mains qu'un joueur joue dans une situation donnée. Les bons joueurs ne pensent pas « j'ai AJ » mais « avec quelles mains je relance d'ici ? ».</p>
          <p>La règle de base, quand tout le monde s'est couché avant toi : <strong>relance ou couche-toi, mais ne te contente pas de suivre la grosse blinde</strong> (le « limp »). Relancer te donne deux façons de gagner : tout le monde se couche, ou tu as la meilleure main.</p>` },
        { type: 'rangechart', title: 'Ranges d\'ouverture à 6 joueurs', start: 'UTG', caption: 'Ces ranges sont simplifiées mais proches de celles des bons joueurs en partie à 6. Plus il reste de joueurs à parler derrière toi, plus tu dois être sélectif.' },
        { type: 'text', html: `
          <h3>Comment les utiliser</h3>
          <ul>
            <li>Relance à environ <strong>2,5 fois la grosse blinde</strong> (un peu plus en partie live, où les joueurs suivent beaucoup).</li>
            <li>Si quelqu'un a déjà relancé, ces ranges ne s'appliquent plus : il faut une main bien plus forte pour continuer (voir la leçon sur le 3-bet).</li>
            <li>À une table de joueurs très passifs, tu peux ouvrir un peu plus large ; face à des joueurs agressifs, resserre.</li>
          </ul>` },
        { type: 'preflopdrill', prompt: 'Tout le monde s\'est couché avant toi. Relances-tu cette main depuis cette position ?' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'une range ?', options: ['L\'ensemble des mains jouées dans une situation', 'Le nombre de joueurs', 'La taille d\'une relance'], answer: 0 },
          { q: 'Quelle position a la range d\'ouverture la plus large ?', options: ['UTG', 'Le bouton', 'Le hijack'], answer: 1 },
          { q: 'Que faire quand tout le monde s\'est couché et que tu as une main jouable ?', options: ['Suivre la grosse blinde (limp)', 'Relancer', 'Checker'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'outs', level: 'intermediaire', duration: '20 min',
      title: 'Les outs et la règle du 2 et du 4',
      summary: 'Compter les cartes qui te font gagner et en déduire tes chances.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>out</strong> est une carte qui, si elle tombe, te donne (probablement) la meilleure main. Compter ses outs permet d'estimer ses chances très vite.</p>` },
        { type: 'table', headers: ['Tirage', 'Outs', 'Chances du flop à la river', 'Chances au turn → river'], rows: [
          ['Couleur + quinte par les deux bouts', '15', '54 %', '33 %'],
          ['Couleur + quinte par le ventre', '12', '45 %', '26 %'],
          ['Couleur (4 cartes de la même couleur)', '9', '35 %', '20 %'],
          ['Quinte par les deux bouts (ex. 8-9-10-V)', '8', '31,5 %', '17 %'],
          ['Deux cartes plus hautes que le tableau', '6', '24 %', '13 %'],
          ['Quinte par le ventre (ex. 8-9-V-D, il manque le 10)', '4', '16,5 %', '9 %'],
          ['Paire servie vers un brelan', '2', '8 %', '4 %']
        ] },
        { type: 'callout', variant: 'key', title: 'La règle du 2 et du 4', html: '<ul><li><strong>Au turn</strong> (une carte à venir) : outs × 2 ≈ tes chances en %.</li><li><strong>Au flop, si tu vas jusqu\'à la river</strong> (deux cartes à venir) : outs × 4 ≈ tes chances. Au-delà de 8 outs, retire un peu (outs × 4 − (outs − 8)).</li></ul><p>Exemple : tirage couleur au flop, 9 × 4 = 36 % (valeur exacte : 35 %).</p>' },
        { type: 'cards', evaluate: true, title: 'Un tirage couleur au flop', rows: [
          { label: 'Ta main', cards: 'Ah Th' },
          { label: 'Tableau', cards: 'Kh 7h 2c', board: true }
        ], caption: 'Il reste 13 − 4 = 9 cœurs dans le paquet : 9 outs. Les As (3 restants) pourraient aussi te donner une paire d\'As : on parle d\'outs « partiels », à compter avec prudence.' },
        { type: 'callout', variant: 'warn', title: 'Les faux outs', html: '<p>Certaines cartes complètent ton tirage mais donnent une main encore meilleure à l\'adversaire. Si tu tires une quinte alors que le tableau a trois cartes de la même couleur, la carte qui complète ta quinte <em>et</em> une couleur possible n\'est pas un vrai out.</p>' },
        { type: 'outsdrill', prompt: 'Nous sommes au turn et tu vois la main adverse. Combien de cartes (sur les 44 restantes) te font gagner à la river ?' },
        { type: 'quiz', questions: [
          { q: 'Combien d\'outs pour un tirage couleur ?', options: ['8', '9', '13'], answer: 1 },
          { q: 'Au turn, avec 8 outs, tes chances sont environ de…', options: ['8 %', '16 %', '32 %'], answer: 1 },
          { q: 'Au flop, avec 4 outs jusqu\'à la river, environ…', options: ['8 %', '16 %', '25 %'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'cotes-du-pot', level: 'intermediaire', duration: '20 min',
      title: 'Les cotes du pot',
      summary: 'Savoir si suivre est rentable en comparant le prix à payer et tes chances.',
      blocks: [
        { type: 'text', html: `
          <p>Faut-il suivre avec un tirage ? Ça dépend du <strong>prix</strong>. Les cotes du pot comparent ce que tu dois payer à ce que tu peux gagner.</p>
          <p style="text-align:center;font-size:1.15rem"><strong>Équité nécessaire = mise à suivre ÷ (pot final)</strong></p>
          <p>où le pot final = pot avant la mise + mise adverse + ta mise pour suivre.</p>
          <p>Exemple : pot de 100, l'adversaire mise 50. Tu paies 50 pour un pot final de 200 : il te faut <strong>50 / 200 = 25 %</strong> d'équité. Avec un tirage couleur au turn (≈ 20 %), c'est un peu trop cher ; au flop jusqu'à la river (35 %), c'est rentable… si l'adversaire ne mise pas encore au turn.</p>` },
        { type: 'table', headers: ['Taille de la mise adverse', 'Équité nécessaire pour suivre'], rows: [
          ['1/4 du pot', '16,7 %'],
          ['1/3 du pot', '20 %'],
          ['1/2 pot', '25 %'],
          ['2/3 du pot', '28,6 %'],
          ['3/4 du pot', '30 %'],
          ['Pot', '33,3 %'],
          ['2 fois le pot', '40 %']
        ] },
        { type: 'callout', variant: 'tip', title: 'Les cotes implicites', html: '<p>Quand ton tirage rentre, tu gagnes souvent <strong>plus</strong> que le pot actuel : l\'adversaire paiera peut-être une mise sur la river. Ces gains futurs (cotes implicites) justifient parfois de suivre un peu trop cher, surtout avec des tirages cachés (petite paire qui touche un brelan) et des tapis profonds. Ils sont nuls si l\'adversaire est déjà à tapis.</p>' },
        { type: 'potoddsdrill', prompt: 'Calcule l\'équité nécessaire, puis décide face à un tapis avec un tirage.' },
        { type: 'quiz', questions: [
          { q: 'Pot de 100, mise adverse de 100 : quelle équité faut-il ?', options: ['25 %', '33 %', '50 %'], answer: 1 },
          { q: 'Plus la mise adverse est grosse, plus l\'équité nécessaire est…', options: ['Petite', 'Grande'], answer: 1 },
          { q: 'Les cotes implicites, ce sont…', options: ['Les gains futurs possibles si tu touches', 'Les blindes', 'Le rake du casino'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'postflop', level: 'intermediaire', duration: '20 min',
      title: 'Le jeu après le flop',
      summary: 'Continuation bet, texture du tableau, mises de valeur et quand ralentir.',
      blocks: [
        { type: 'text', html: `
          <h3>Le continuation bet (c-bet)</h3>
          <p>Le joueur qui a relancé avant le flop mise souvent à nouveau au flop, qu'il ait touché ou non : c'est le <strong>c-bet</strong>. Il a l'initiative et sa range contient plus de mains fortes (AA, KK, AK…). Le flop rate les deux tiers du temps une main non appariée, donc l'adversaire se couche souvent.</p>
          <h3>Lire la texture du tableau</h3>` },
        { type: 'cards', title: 'Tableau sec : idéal pour un c-bet', rows: [{ label: 'Flop', cards: 'Kd 7c 2h', board: true }], caption: 'Aucun tirage possible, et le Roi favorise la range du relanceur. Une petite mise (1/3 du pot) suffit souvent.' },
        { type: 'cards', title: 'Tableau coordonné : prudence', rows: [{ label: 'Flop', cards: '9h 8h 7c', board: true }], caption: 'Beaucoup de quintes, de tirages et de doubles paires possibles, surtout pour celui qui a suivi avant le flop. On mise moins souvent mais plus gros avec ses mains fortes, pour faire payer les tirages.' },
        { type: 'text', html: `
          <h3>Valeur, bluff… ou ni l'un ni l'autre</h3>
          <ul>
            <li><strong>Mise de valeur</strong> : tu mises parce que des mains moins bonnes peuvent payer. Question à se poser : « Quelles mains moins fortes que la mienne vont suivre ? » Si aucune : ne mise pas pour la valeur.</li>
            <li><strong>Bluff</strong> : tu mises pour faire coucher des mains meilleures que la tienne.</li>
            <li><strong>Check</strong> : avec une main moyenne (paire moyenne), miser fait souvent coucher les mains moins bonnes et payer les meilleures. Mieux vaut checker et arriver à l'abattage à moindre coût.</li>
          </ul>
          <p>Retiens la règle de base : <strong>mise fort quand tu es fort, bluffe avec des mains qui ont du potentiel, et contrôle le pot avec les mains moyennes</strong>.</p>` },
        { type: 'callout', variant: 'warn', title: 'Une paire, ce n\'est pas toujours beaucoup', html: '<p>Avec AK sur un tableau A-9-8-7 avec trois cœurs, une grosse relance adverse signifie rarement un bluff. Les joueurs débutants perdent beaucoup en refusant de se coucher avec « top paire ».</p>' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un c-bet ?', options: ['La mise au flop du relanceur pré-flop', 'Une mise obligatoire', 'Un tapis au turn'], answer: 0 },
          { q: 'Sur quel flop un c-bet est-il le plus efficace ?', options: ['K-7-2 de couleurs différentes', '9-8-7 avec deux cœurs', 'J-T-9 assortis'], answer: 0 },
          { q: 'Avec une main moyenne, l\'option souvent la meilleure est…', options: ['Miser gros', 'Checker et contrôler le pot', 'Faire tapis'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'taille-mises', level: 'intermediaire', duration: '15 min',
      title: 'La taille des mises',
      summary: 'Combien relancer avant le flop, combien miser après, et le rapport tapis/pot.',
      blocks: [
        { type: 'table', headers: ['Situation', 'Taille habituelle', 'Pourquoi'], rows: [
          ['Ouverture (relance quand personne n\'a relancé)', '2 à 2,5 BB en ligne, 3 à 4 BB en live', 'Assez pour faire coucher les blindes, sans risquer trop.'],
          ['Ouverture après un ou plusieurs « limps »', '+1 BB par joueur entré', 'Pour garder la même pression.'],
          ['3-bet en position', '3 fois la relance', 'Ton adversaire aura moins d\'informations que toi après.'],
          ['3-bet hors de position', '4 fois la relance', 'Pour compenser le désavantage de position.'],
          ['C-bet sur tableau sec', '25 à 33 % du pot', 'Peu de tirages : pas besoin de miser gros.'],
          ['Tableau coordonné, main forte', '66 à 100 % du pot', 'Faire payer cher les tirages.'],
          ['Overbet (plus que le pot)', '125 à 200 % du pot', 'Main très forte ou bluff, quand l\'adversaire ne peut pas avoir les meilleures mains.']
        ] },
        { type: 'text', html: `
          <h3>Le SPR : rapport tapis/pot</h3>
          <p>Le <strong>SPR</strong> (stack-to-pot ratio) = plus petit tapis effectif ÷ pot au flop. Il indique à quel point tu es « engagé » :</p>
          <ul>
            <li><strong>SPR faible (moins de 3)</strong> : une top paire suffit souvent pour mettre tout son tapis.</li>
            <li><strong>SPR élevé (plus de 10)</strong> : il faut une main très forte pour jouer un gros pot ; les mains spéculatives (petites paires, connecteurs assortis) prennent de la valeur.</li>
          </ul>
          <p>Exemple : tapis de 100, pot de 20 au flop → SPR = 5.</p>` },
        { type: 'callout', variant: 'tip', title: 'Conseil', html: '<p>Utilise la même taille de mise avec tes mains fortes et tes bluffs dans une même situation : sinon, un adversaire attentif lira ta main dans la taille de ta mise.</p>' },
        { type: 'quiz', questions: [
          { q: 'Une ouverture standard en ligne, c\'est environ…', options: ['2 à 2,5 grosses blindes', '10 grosses blindes', 'La taille du pot'], answer: 0 },
          { q: 'Tapis de 90, pot de 30 au flop : quel est le SPR ?', options: ['3', '30', '0,3'], answer: 0 },
          { q: 'Pourquoi garder la même taille de mise avec tes bluffs et tes mains fortes ?', options: ['Pour ne pas dévoiler ta main', 'C\'est obligatoire', 'Pour payer moins de rake'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'equite', level: 'intermediaire', duration: 'Libre',
      title: 'L\'équité et le calculateur',
      summary: 'Les affrontements classiques et un calculateur pour tester n\'importe quelle situation.',
      blocks: [
        { type: 'text', html: `<p>L'<strong>équité</strong> est la part du pot qui te revient en moyenne si toutes les cartes sont dévoilées : tes chances de gagner (plus la moitié des égalités). Avant le flop, même les meilleures mains ne sont jamais imbattables.</p>` },
        { type: 'table', headers: ['Affrontement (avant le flop)', 'Équité', 'Ce qu\'il faut retenir'], rows: [
          ['AA contre KK', '≈ 82 % / 18 %', 'Une grosse paire contre une plus petite : 4 contre 1.'],
          ['88 contre 55', '≈ 80 % / 20 %', 'Idem pour toutes les paires.'],
          ['QQ contre AKo', '≈ 57 % / 43 %', 'La paire contre deux cartes plus hautes : le fameux « pile ou face ».'],
          ['22 contre AKo', '≈ 53 % / 47 %', 'Même une toute petite paire est légèrement favorite.'],
          ['AKo contre AQo', '≈ 74 % / 26 %', 'Main « dominée » : une carte commune et un moins bon kicker.'],
          ['AKo contre JTs', '≈ 59 % / 41 %', 'Deux cartes hautes contre deux cartes plus basses assorties.'],
          ['AA contre une main au hasard', '≈ 85 %', 'La meilleure main de départ.'],
          ['72o contre une main au hasard', '≈ 35 %', 'La pire main de départ.']
        ] },
        { type: 'equity' },
        { type: 'callout', variant: 'tip', title: 'Essaie toi-même', html: '<p>Compare AKs et AKo contre QQ (≈ 46 % contre ≈ 43 %) : être assorti vaut environ 3 % d\'équité. Essaie aussi As Ks contre Qd Qc avec le flop 2s 7s Jd : avec un tirage couleur et deux cartes plus hautes, AK devient même légèrement favori (≈ 54 %).</p>' },
        { type: 'quiz', questions: [
          { q: 'QQ contre AK avant le flop, c\'est…', options: ['Presque 50/50 (léger avantage QQ)', '80/20 pour QQ', '80/20 pour AK'], answer: 0 },
          { q: 'Une main « dominée » comme AQ contre AK a environ…', options: ['26 % d\'équité', '45 % d\'équité', '50 % d\'équité'], answer: 0 },
          { q: 'Une grosse paire contre une plus petite paire gagne environ…', options: ['55 %', '80 %', '95 %'], answer: 1 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'lecture-mains', level: 'avance', duration: '20 min',
      title: 'Lire les mains adverses',
      summary: 'Penser en ranges, compter les combinaisons et utiliser les bloqueurs.',
      blocks: [
        { type: 'text', html: `
          <p>Lire une main, ce n'est pas deviner les deux cartes exactes de l'adversaire : c'est <strong>réduire sa range</strong> à chaque action.</p>
          <ol>
            <li><strong>Avant le flop</strong> : de quelle position a-t-il relancé ? Quelle range ouvre-t-il d'ici ?</li>
            <li><strong>À chaque tour</strong> : quelles mains de sa range jouent ainsi ? Un joueur qui suit la relance au flop puis relance gros au turn sur une carte qui complète un tirage a souvent ce tirage… ou une main très forte.</li>
            <li><strong>À la river</strong> : sa range contient-elle plus de mains meilleures que la tienne, ou plus de bluffs ?</li>
          </ol>
          <h3>Compter les combinaisons</h3>
          <p>Toutes les mains n'ont pas le même poids :</p>` },
        { type: 'table', headers: ['Main', 'Combinaisons au départ', 'Si une de ces cartes est sur le tableau'], rows: [
          ['Une paire (ex. KK)', '6', '3 (un Roi sur le tableau)'],
          ['Assortie (ex. AKs)', '4', '3'],
          ['Dépareillée (ex. AKo)', '12', '9'],
          ['AK (assortie + dépareillée)', '16', '12']
        ] },
        { type: 'text', html: `<p>Exemple : sur un tableau K-8-3, l'adversaire peut avoir un brelan (KK : 3 combinaisons, 88 : 3, 33 : 3 = 9) ou AK (12 combinaisons). Il a donc plus souvent AK que le brelan, même si les brelans « font peur ».</p>` },
        { type: 'callout', variant: 'key', title: 'Les bloqueurs', html: '<p>Si tu as l\'As de cœur sur un tableau avec trois cœurs, l\'adversaire ne peut pas avoir la couleur à l\'As : tu « bloques » sa meilleure main possible. Les bloqueurs servent à choisir tes bluffs (bluffe quand tu bloques ses mains fortes) et tes paiements.</p>' },
        { type: 'quiz', questions: [
          { q: 'Combien de combinaisons de AK au départ ?', options: ['4', '12', '16'], answer: 2 },
          { q: 'Un Roi est sur le tableau : combien reste-t-il de combinaisons de KK ?', options: ['1', '3', '6'], answer: 1 },
          { q: 'À quoi sert un bloqueur ?', options: ['À réduire les mains fortes possibles de l\'adversaire', 'À bloquer les mises', 'À éviter les blindes'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'bluff', level: 'avance', duration: '20 min',
      title: 'Bluff et semi-bluff',
      summary: 'Quand et comment bluffer de façon rentable.',
      blocks: [
        { type: 'text', html: `
          <h3>Le calcul d'un bluff</h3>
          <p>Un bluff pur (aucune chance de gagner à l'abattage) est rentable si l'adversaire se couche assez souvent :</p>
          <p style="text-align:center;font-size:1.15rem"><strong>Fréquence de « fold » nécessaire = mise ÷ (pot + mise)</strong></p>
          <p>Miser 50 dans un pot de 100 : il faut que l'adversaire se couche plus de 50 / 150 = <strong>33 %</strong> du temps. Miser la taille du pot : 50 %.</p>
          <h3>Le semi-bluff</h3>
          <p>Un <strong>semi-bluff</strong> est une mise avec une main qui n'est pas encore la meilleure mais qui peut s'améliorer (un tirage). Tu as deux façons de gagner : l'adversaire se couche tout de suite, ou ton tirage rentre. C'est bien plus rentable qu'un bluff pur, c'est pourquoi les bons joueurs bluffent surtout avec des tirages.</p>` },
        { type: 'cards', evaluate: true, title: 'Un semi-bluff idéal', rows: [
          { label: 'Ta main', cards: 'Js Ts' },
          { label: 'Tableau', cards: 'Qs 9s 3d', board: true }
        ], caption: 'Tirage couleur + tirage quinte par les deux bouts : 15 outs : jusqu\'à la river, tu as plus de 50 % d\'équité même contre une top paire (≈ 57 % contre AQ). Miser ou relancer ici est souvent la meilleure option.' },
        { type: 'text', html: `
          <h3>Les bonnes conditions pour bluffer</h3>
          <ul>
            <li><strong>Peu d'adversaires</strong> : bluffer contre un seul joueur est bien plus facile que contre trois.</li>
            <li><strong>Une histoire cohérente</strong> : ta ligne de jeu (relance pré-flop, mises) doit représenter une main forte.</li>
            <li><strong>Un adversaire capable de se coucher</strong> : ne bluffe pas les joueurs qui suivent tout.</li>
            <li><strong>Des cartes qui font peur</strong> : un As ou une troisième carte de la même couleur au turn.</li>
            <li><strong>Des bloqueurs</strong> : tu as des cartes qui rendent ses mains fortes moins probables.</li>
          </ul>` },
        { type: 'quiz', questions: [
          { q: 'Miser 100 dans un pot de 100 : combien de fois l\'adversaire doit-il se coucher ?', options: ['33 %', '50 %', '66 %'], answer: 1 },
          { q: 'Qu\'est-ce qu\'un semi-bluff ?', options: ['Une mise avec un tirage', 'Une petite mise', 'Un bluff à la river'], answer: 0 },
          { q: 'Contre quel joueur faut-il éviter de bluffer ?', options: ['Celui qui suit tout', 'Celui qui se couche souvent', 'Celui qui a peu de jetons'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'trois-bet', level: 'avance', duration: '15 min',
      title: 'Le 3-bet et le 4-bet',
      summary: 'Relancer une relance : pour la valeur, en bluff, et comment réagir.',
      blocks: [
        { type: 'text', html: `
          <p>La grosse blinde est la première mise, la relance d'ouverture la deuxième : <strong>relancer une relance</strong> s'appelle un <strong>3-bet</strong>, et relancer un 3-bet un <strong>4-bet</strong>.</p>
          <h3>Pourquoi 3-better ?</h3>
          <ul>
            <li><strong>Pour la valeur</strong> : avec les meilleures mains (QQ+, AK), on veut grossir le pot.</li>
            <li><strong>En bluff</strong> : avec des mains qui jouent bien si on est payé mais qui sont trop faibles pour suivre (A5s, A4s, K9s…). L'As bloque les AA et AK de l'adversaire.</li>
            <li><strong>Pour prendre l'initiative</strong> et isoler un joueur.</li>
          </ul>` },
        { type: 'rangechart', custom: 'QQ+, AKs, AKo, A5s-A4s, KTs', title: 'Exemple de range de 3-bet polarisée (contre une ouverture du cutoff, depuis le bouton)', caption: 'Une range « polarisée » contient les meilleures mains et des bluffs, mais pas les mains moyennes (JJ, AQ, KQ…) qu\'on préfère souvent simplement suivre.' },
        { type: 'callout', variant: 'info', title: 'Polarisé ou linéaire ?', html: '<p><strong>Polarisé</strong> : les mains très fortes + des bluffs, utile en position face à des joueurs qui se couchent souvent. <strong>Linéaire</strong> : les meilleures mains dans l\'ordre (QQ+, AK, JJ, AQ, KQs…), utile contre des joueurs qui paient trop et en blindes.</p>' },
        { type: 'text', html: `<h3>Face à un 3-bet</h3><p>En gros : 4-bet avec les meilleures mains (KK+, souvent QQ et AK) et quelques bluffs avec des bloqueurs, suivre avec les bonnes mains qui jouent bien après le flop (JJ, TT, AQs, KQs) surtout en position, et se coucher avec le reste. Se coucher face à un 3-bet n'est pas un aveu de faiblesse : c'est normal pour la majorité de ta range d'ouverture.</p>` },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un 3-bet ?', options: ['Relancer une relance', 'Miser trois fois', 'Le troisième tour d\'enchères'], answer: 0 },
          { q: 'Pourquoi A5s est-il un bon 3-bet bluff ?', options: ['L\'As bloque AA et AK, et la main a du potentiel', 'C\'est une main premium', 'Elle bat toujours AK'], answer: 0 },
          { q: 'Une range polarisée contient…', options: ['Des mains très fortes et des bluffs', 'Uniquement des mains moyennes', 'Toutes les mains'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'tournois', level: 'avance', duration: '20 min',
      title: 'Cash game et tournois',
      summary: 'Les différences de stratégie, le tapis en grosses blindes, le push/fold et l\'ICM.',
      blocks: [
        { type: 'table', headers: ['', 'Cash game (partie normale)', 'Tournoi'], rows: [
          ['Jetons', 'Ils valent de l\'argent réel', 'Ils n\'ont pas de valeur directe : seul le classement paie'],
          ['Blindes', 'Fixes', 'Augmentent régulièrement'],
          ['Quitter', 'Quand tu veux', 'Quand tu n\'as plus de jetons (ou à la fin)'],
          ['Tapis', 'Souvent 100 BB', 'De moins en moins de BB au fil du tournoi'],
          ['Objectif', 'Gagner le plus de jetons possible', 'Survivre et finir dans les places payées, puis gagner']
        ] },
        { type: 'text', html: `
          <h3>Compter en grosses blindes</h3>
          <p>En tournoi, ce qui compte n'est pas ton nombre de jetons mais ton tapis <strong>en grosses blindes (BB)</strong> : 30 000 jetons avec des blindes à 1 000/2 000 = 15 BB.</p>
          <ul>
            <li><strong>Plus de 40 BB</strong> : on joue presque comme en cash game.</li>
            <li><strong>Entre 15 et 25 BB</strong> : on relance petit, et on fait souvent tapis en 3-bet (« 3-bet shove »).</li>
            <li><strong>Moins de 10 à 15 BB</strong> : c'est la zone du <strong>push or fold</strong> : on fait tapis ou on se couche, sans relance intermédiaire. Plus le tapis est petit, plus la range de tapis est large.</li>
          </ul>
          <h3>L'ICM et la bulle</h3>
          <p>L'<strong>ICM</strong> (Independent Chip Model) traduit les jetons en valeur réelle selon la structure des gains. Conséquence : <strong>perdre des jetons coûte plus que d'en gagner ne rapporte</strong>. Juste avant les places payées (la « bulle »), les tapis moyens doivent éviter les gros risques, tandis que les gros tapis peuvent attaquer sans arrêt.</p>` },
        { type: 'callout', variant: 'tip', title: 'Conseil pour débuter en tournoi', html: '<p>Commence par des tournois à petite mise et de type « Sit & Go » (une seule table, quelques joueurs) : ils durent moins longtemps et apprennent le jeu à tapis court, qui fait la différence en fin de tournoi.</p>' },
        { type: 'quiz', questions: [
          { q: '20 000 jetons, blindes 500/1 000 : combien de BB ?', options: ['2', '20', '40'], answer: 1 },
          { q: 'Avec moins de 10 BB, on joue généralement…', options: ['Tapis ou se coucher', 'Des petites relances', 'Uniquement en suivant'], answer: 0 },
          { q: 'Selon l\'ICM, près de la bulle…', options: ['Perdre des jetons coûte plus que d\'en gagner ne rapporte', 'Il faut faire tapis à chaque main', 'Les jetons ne valent rien'], answer: 0 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'gto-exploitation', level: 'expert', duration: '20 min',
      title: 'GTO et jeu exploitant',
      summary: 'La stratégie « inexploitable » des solveurs, et comment profiter des erreurs adverses.',
      blocks: [
        { type: 'text', html: `
          <h3>Le GTO</h3>
          <p>Le jeu <strong>GTO</strong> (Game Theory Optimal) est une stratégie d'équilibre : un adversaire ne peut pas en profiter, quoi qu'il fasse. Elle est calculée par des logiciels appelés <strong>solveurs</strong>. Ses idées clés :</p>
          <ul>
            <li><strong>L'équilibre valeur/bluff</strong> : à la river, avec une mise de la taille du pot, il faut environ 1 bluff pour 2 mises de valeur, pour que l'adversaire soit indifférent entre suivre et se coucher.</li>
            <li><strong>Les stratégies mixtes</strong> : la même main est parfois misée, parfois checkée, pour rester imprévisible.</li>
            <li><strong>La défense minimale (MDF)</strong> : pour qu'un adversaire ne puisse pas bluffer avec n'importe quoi, il faut continuer avec au moins <strong>pot ÷ (pot + mise)</strong> de ta range. Face à une mise de la taille du pot : 50 %.</li>
          </ul>` },
        { type: 'table', headers: ['Taille de la mise', 'Défense minimale (MDF)', 'Part de bluffs équilibrée à la river'], rows: [
          ['1/3 du pot', '75 %', '20 %'],
          ['1/2 pot', '67 %', '25 %'],
          ['3/4 du pot', '57 %', '30 %'],
          ['Pot', '50 %', '33 %'],
          ['2 fois le pot', '33 %', '40 %']
        ] },
        { type: 'text', html: `
          <h3>Le jeu exploitant</h3>
          <p>Contre des joueurs réels, qui font des erreurs, on gagne plus en <strong>s'écartant volontairement</strong> du GTO pour exploiter leurs tendances :</p>
          <ul>
            <li>Contre un joueur qui <strong>paie tout</strong> (« calling station ») : ne bluffe presque jamais, mise plus gros et plus souvent pour la valeur.</li>
            <li>Contre un joueur <strong>très serré</strong> (« nit ») : vole ses blindes, couche-toi quand il relance fort.</li>
            <li>Contre un joueur <strong>trop agressif</strong> : laisse-le bluffer, paie plus souvent avec des mains moyennes.</li>
          </ul>
          <p>Le GTO est la base solide quand on ne connaît pas l'adversaire ; l'exploitation est ce qui rapporte le plus contre des joueurs faibles.</p>` },
        { type: 'quiz', questions: [
          { q: 'Face à une mise de la taille du pot, quelle part de ta range dois-tu défendre au minimum ?', options: ['25 %', '50 %', '75 %'], answer: 1 },
          { q: 'Contre un joueur qui paie tout, il faut…', options: ['Bluffer plus', 'Miser plus pour la valeur et moins bluffer', 'Ne jamais miser'], answer: 1 },
          { q: 'Qu\'est-ce qu\'un solveur ?', options: ['Un logiciel qui calcule des stratégies d\'équilibre', 'Un type de tournoi', 'Un joueur professionnel'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'bankroll-mental', level: 'expert', duration: '15 min',
      title: 'Bankroll, variance et mental',
      summary: 'Gérer son capital, accepter la variance et éviter le tilt.',
      blocks: [
        { type: 'text', html: `
          <h3>La variance</h3>
          <p>Au poker, même le meilleur joueur perd souvent sur une soirée, voire sur des milliers de mains. Une main favorite à 80 % perd une fois sur cinq. Ce qui compte, c'est de prendre les <strong>bonnes décisions</strong> ; les résultats suivent sur le long terme. Juge tes décisions, pas leurs résultats.</p>
          <h3>La gestion de bankroll</h3>
          <p>Ta <strong>bankroll</strong> est l'argent réservé au poker (que tu peux te permettre de perdre entièrement). Les règles habituelles :</p>
          <ul>
            <li><strong>Cash game</strong> : au moins 30 à 50 caves (buy-ins) pour la limite jouée.</li>
            <li><strong>Tournois</strong> : au moins 100 inscriptions (la variance est bien plus forte).</li>
            <li>Descends de limite sans attendre si ta bankroll baisse.</li>
          </ul>
          <h3>Le tilt</h3>
          <p>Le <strong>tilt</strong> est l'état émotionnel (frustration, colère, envie de « se refaire ») qui fait mal jouer. Les signaux : jouer plus de mains, payer « pour voir », augmenter les mises. Les remèdes :</p>
          <ul>
            <li>Fixe-toi une <strong>limite de perte</strong> par session et arrête-toi quand elle est atteinte.</li>
            <li>Fais des pauses, et ne joue jamais fatigué ou énervé.</li>
            <li>Après une session, revois les coups importants à froid.</li>
          </ul>
          <h3>Progresser</h3>
          <p>Les bons joueurs passent autant de temps à <strong>étudier</strong> qu'à jouer : revue de mains, utilisation d'un calculateur d'équité, discussion de coups avec d'autres joueurs, et travail ciblé sur une situation à la fois (défense de grosse blinde, c-bet, jeu à tapis court…).</p>` },
        { type: 'quiz', questions: [
          { q: 'Comment juger une décision au poker ?', options: ['Selon le résultat du coup', 'Selon sa qualité, indépendamment du résultat', 'Selon l\'avis des autres joueurs'], answer: 1 },
          { q: 'Bankroll conseillée en tournois ?', options: ['10 inscriptions', 'Au moins 100 inscriptions', '1 inscription'], answer: 1 },
          { q: 'Le tilt, c\'est…', options: ['Un état émotionnel qui fait mal jouer', 'Une technique de bluff', 'Une position à la table'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'jeu-responsable', level: 'expert', duration: '5 min',
      title: 'Jouer de façon responsable',
      summary: 'Les risques du jeu d\'argent et les bons réflexes pour que le poker reste un plaisir.',
      blocks: [
        { type: 'text', html: `
          <p>Le poker est un jeu de stratégie passionnant, mais avec de l'argent réel, c'est aussi un <strong>jeu d'argent</strong>, avec un vrai risque de dépendance. La très grande majorité des joueurs perd de l'argent sur le long terme, ne serait-ce qu'à cause de la commission prélevée par les salles (le « rake »).</p>
          <h3>Les bons réflexes</h3>
          <ul>
            <li>Joue <strong>gratuitement</strong> (jetons fictifs, entre amis sans argent) pour apprendre.</li>
            <li>Avec de l'argent : uniquement une somme que tu peux perdre sans conséquence, fixée <strong>à l'avance</strong>.</li>
            <li>Ne cherche jamais à « te refaire » après une perte.</li>
            <li>Utilise les outils des sites : limites de dépôt, de temps de jeu, auto-exclusion.</li>
            <li>Les jeux d'argent sont <strong>interdits aux mineurs</strong>. En France, ne joue en ligne que sur des sites agréés par l'ANJ (Autorité nationale des jeux).</li>
          </ul>
          <h3>Les signaux d'alerte</h3>
          <ul>
            <li>Jouer plus longtemps ou plus d'argent que prévu.</li>
            <li>Mentir à ses proches sur le temps ou l'argent consacrés au jeu.</li>
            <li>Emprunter de l'argent pour jouer, ou jouer pour rembourser des dettes.</li>
            <li>Penser au jeu en permanence, être irritable quand on ne joue pas.</li>
          </ul>` },
        { type: 'callout', variant: 'warn', title: 'Besoin d\'aide ?', html: '<p>En France, <strong>Joueurs Info Service</strong> répond gratuitement et anonymement, 7 jours sur 7 : <strong>09 74 75 13 13</strong> (appel non surtaxé) et sur joueurs-info-service.fr. N\'hésite pas, pour toi ou pour un proche.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle somme peut-on jouer au poker ?', options: ['Une somme qu\'on peut perdre sans conséquence, fixée à l\'avance', 'Tout ce qu\'il faut pour se refaire', 'Un emprunt si on est sûr de gagner'], answer: 0 },
          { q: 'Lequel de ces comportements est un signal d\'alerte ?', options: ['Jouer avec des jetons fictifs', 'Emprunter de l\'argent pour jouer', 'Fixer une limite de temps'], answer: 1 },
          { q: 'En France, où jouer en ligne avec de l\'argent réel (si on est majeur) ?', options: ['Sur n\'importe quel site', 'Uniquement sur les sites agréés par l\'ANJ'], answer: 1 }
        ] }
      ]
    }
  ]
});

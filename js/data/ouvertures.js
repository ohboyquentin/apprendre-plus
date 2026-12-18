/*
 * Bibliothèque des ouvertures d'échecs.
 * Coups en notation coordonnées (e2e4). La notation française (1.e4 e5 2.Cf3…) est générée automatiquement.
 * side : camp qui « choisit » l'ouverture (w = Blancs, b = Noirs) ; level : 1 facile → 3 très théorique.
 */
window.OPENING_FAMILIES = [
  { id: 'ouverts', title: 'Jeux ouverts', sub: '1.e4 e5', desc: 'Les parties classiques où les deux camps avancent leur pion roi : jeu ouvert, développement rapide, attaques directes.' },
  { id: 'semi', title: 'Défenses semi-ouvertes', sub: '1.e4 (autre que 1...e5)', desc: 'Les Noirs répondent à 1.e4 de façon asymétrique pour déséquilibrer la partie.' },
  { id: 'fermes', title: 'Jeux fermés', sub: '1.d4 d5', desc: 'Parties plus positionnelles autour du contrôle du centre et de la structure de pions.' },
  { id: 'indiens', title: 'Défenses indiennes et autres réponses à 1.d4', sub: '1.d4 Cf6, 1.d4 f5…', desc: 'Les Noirs contrôlent le centre à distance, souvent avec des fous en fianchetto.' },
  { id: 'systemes', title: 'Systèmes pour les Blancs', sub: '1.d4 avec un schéma fixe', desc: 'Des schémas de développement réutilisables contre presque toutes les défenses : peu de théorie, des plans clairs.' },
  { id: 'flanc', title: 'Ouvertures de flanc', sub: '1.c4, 1.Cf3, 1.f4, 1.b3…', desc: 'Les Blancs contrôlent le centre depuis les ailes, avec beaucoup de souplesse.' }
];

window.OPENINGS = [
  /* ======================= JEUX OUVERTS ======================= */
  {
    id: 'italienne', name: 'Partie Italienne', eco: 'C50–C54', family: 'ouverts', side: 'w', level: 1,
    moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5',
    summary: 'Le fou vise f7 et les deux camps se développent harmonieusement. L\'ouverture idéale pour apprendre.',
    ideas: ['Le fou c4 vise le point faible f7, défendu seulement par le roi.', 'Les Blancs préparent c3 puis d4 pour construire un grand centre.', 'La version lente moderne (avec d3) est jouée jusqu\'au plus haut niveau.'],
    plans: { w: 'c3, d3 (ou d4), roque, puis manœuvre Cb1-d2-f1-g3 et attaque à l\'aile roi.', b: 'Développer (Cf6, d6, O-O), puis contester le centre avec ...d5 au bon moment.' },
    variations: [
      { name: 'Giuoco Pianissimo', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8', note: 'La ligne moderne : lente, riche en manœuvres, très jouée par les champions.' },
      { name: 'Giuoco Piano avec d4', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d4 e5d4 c3d4 c5b4', note: 'Les Blancs prennent le centre tout de suite ; les Noirs contre-attaquent avec un échec en b4.' },
      { name: 'Gambit Evans', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4', note: 'Un pion offert pour gagner du temps et le centre. Une arme d\'attaque romantique.' }
    ]
  },
  {
    id: 'deux-cavaliers', name: 'Défense des deux cavaliers', eco: 'C55–C59', family: 'ouverts', side: 'b', level: 2,
    moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6',
    summary: 'Contre l\'Italienne, les Noirs contre-attaquent e4 au lieu de copier les Blancs.',
    ideas: ['3...Cf6 attaque immédiatement le pion e4.', 'Après 4.Cg5, il faut connaître 4...d5 5.exd5 Ca5 !', 'Ouverture tactique, parfaite pour les joueurs actifs.'],
    plans: { w: 'Attaquer f7 avec Cg5, ou jouer calmement avec d3 et une partie Italienne lente.', b: 'Accepter de sacrifier un pion pour une avance de développement et l\'initiative.' },
    variations: [
      { name: '4.Cg5 d5 5.exd5 Ca5', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 c6a5 c4b5 c7c6 d5c6 b7c6 b5e2 h7h6 g5f3 e5e4 f3e5', note: 'La ligne principale : les Noirs ont un pion de moins mais beaucoup d\'activité.' },
      { name: 'Le « Foie frit » (à éviter !)', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 g5f7 e8f7 d1f3', note: '5...Cxd5 ? permet le sacrifice Cxf7 : le roi noir est exposé. Préfère 5...Ca5.' },
      { name: 'Contre-attaque Traxler', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 f8c5 g5f7 c5f2', note: 'Une contre-attaque folle : les Noirs ignorent la menace sur f7 et attaquent le roi blanc.' },
      { name: 'Variante calme 4.d3', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3 f8e7 e1g1 e8g8', note: 'Les Blancs évitent la théorie et reviennent à une partie Italienne lente.' }
    ]
  },
  {
    id: 'espagnole', name: 'Partie Espagnole (Ruy Lopez)', eco: 'C60–C99', family: 'ouverts', side: 'w', level: 2,
    moves: 'e2e4 e7e5 g1f3 b8c6 f1b5',
    summary: 'Le fou attaque le défenseur de e5. L\'une des ouvertures les plus riches et les plus jouées de l\'histoire.',
    ideas: ['Fb5 met une pression durable sur le cavalier c6, défenseur de e5.', 'Les Noirs chassent souvent le fou avec ...a6 et ...b5.', 'Parties longues et stratégiques, avec des plans sur les deux ailes.'],
    plans: { w: 'Roque, Te1, c3 puis d4 ; manœuvre Cb1-d2-f1-g3 vers l\'aile roi.', b: 'Gagner de l\'espace à l\'aile dame (...b5, ...c5) ou contre-attaquer au centre (...d5).' },
    variations: [
      { name: 'Espagnole fermée', moves: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8 h2h3', note: 'La position de base de la ligne principale : manœuvres et lutte pour le centre.' },
      { name: 'Défense berlinoise', moves: 'e2e4 e7e5 g1f3 b8c6 f1b5 g8f6 e1g1 f6e4 d2d4 e4d6 b5c6 d7c6 d4e5 d6f5 d1d8 e8d8', note: 'Le « mur de Berlin » : les dames sont échangées très tôt. Ultra-solide, rendu célèbre par Kramnik.' },
      { name: 'Variante d\'échange', moves: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5c6 d7c6 e1g1', note: 'Les Blancs abîment la structure noire et visent une finale favorable ; les Noirs ont la paire de fous.' },
      { name: 'Gambit Marshall', moves: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 e8g8 c2c3 d7d5 e4d5 f6d5 f3e5 c6e5 e1e5 c7c6', note: 'Les Noirs sacrifient un pion pour une attaque dangereuse contre le roi blanc.' }
    ],
    trap: { name: 'Le piège de l\'Arche de Noé', moves: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 d7d6 d2d4 b7b5 a4b3 c6d4 f3d4 e5d4 d1d4 c7c5 d4d5 c8e6 d5c6 e6d7 c6d5 c5c4', note: 'Après 8.Dxd4 ?, les pions noirs enferment le fou b3 : il est perdu. Les Blancs devaient éviter Dxd4.' }
  },
  {
    id: 'ecossaise', name: 'Partie Écossaise', eco: 'C44–C45', family: 'ouverts', side: 'w', level: 1,
    moves: 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4',
    summary: 'Les Blancs ouvrent le centre dès le 3e coup : jeu clair et direct.',
    ideas: ['Les Blancs échangent leur pion d contre le pion e noir et gagnent de l\'espace.', 'Peu de théorie et des positions ouvertes.', 'Utilisée par Kasparov pour sortir des sentiers battus.'],
    plans: { w: 'Développement rapide (Cc3, Fe2 ou Fd3, O-O) et exploitation du centre.', b: 'Pression sur le cavalier d4 (...Fc5, ...Df6) ou attaque de e4 avec ...Cf6.' },
    variations: [
      { name: 'Classique 4...Fc5', moves: 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 f8c5 d4b3 c5b6', note: 'Les Noirs développent leur fou avec gain de temps sur le cavalier d4.' },
      { name: 'Variante Mieses 4...Cf6', moves: 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7 d1e2 f6d5 c2c4', note: 'Position déséquilibrée : structure abîmée pour les Noirs, mais bonne activité.' },
      { name: 'Gambit écossais', moves: 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f1c4 f8c5 c2c3', note: 'Les Blancs laissent le pion d4 pour se développer très vite.' }
    ]
  },
  {
    id: 'quatre-cavaliers', name: 'Partie des quatre cavaliers', eco: 'C46–C49', family: 'ouverts', side: 'w', level: 1,
    moves: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6',
    summary: 'Les quatre cavaliers sortent en premier : une ouverture symétrique, saine et instructive.',
    ideas: ['Développement naturel : « les cavaliers avant les fous ».', 'Peut transposer vers l\'Espagnole ou l\'Écossaise.', 'Idéale pour les débutants qui veulent des positions simples.'],
    plans: { w: 'Fb5 ou d4, roque, puis jeu au centre.', b: 'Copier le développement, roquer, et chercher ...d5 pour libérer le jeu.' },
    variations: [
      { name: 'Quatre cavaliers espagnole', moves: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 f1b5 f8b4 e1g1 e8g8 d2d3 d7d6', note: 'Symétrie parfaite : une partie calme et équilibrée.' },
      { name: 'Quatre cavaliers écossaise', moves: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 d2d4 e5d4 f3d4 f8b4 d4c6 b7c6 f1d3 d7d5', note: 'Le centre s\'ouvre ; les Noirs obtiennent un jeu actif.' },
      { name: 'Gambit d\'Halloween', moves: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 f3e5 c6e5 d2d4', note: 'Un sacrifice de cavalier pour chasser les pièces noires avec les pions centraux. Risqué mais amusant !' }
    ]
  },
  {
    id: 'petrov', name: 'Défense Petrov (russe)', eco: 'C42–C43', family: 'ouverts', side: 'b', level: 2,
    moves: 'e2e4 e7e5 g1f3 g8f6',
    summary: 'Les Noirs contre-attaquent e4 au lieu de défendre e5. Très solide, réputée difficile à battre.',
    ideas: ['Symétrie : chaque camp attaque le pion e de l\'autre.', 'Attention : il ne faut PAS copier aveuglément (voir le piège).', 'Arme de nulle favorite de nombreux joueurs d\'élite.'],
    plans: { w: 'Exploiter la légère avance de développement, souvent avec un grand roque et une attaque.', b: 'Égaliser rapidement avec un jeu de pièces actif et une structure saine.' },
    variations: [
      { name: 'Ligne classique', moves: 'e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5 f1d3', note: 'D\'abord ...d6 pour chasser le cavalier, ensuite seulement ...Cxe4.' },
      { name: 'Attaque Steinitz 3.d4', moves: 'e2e4 e7e5 g1f3 g8f6 d2d4 f6e4 f1d3 d7d5 f3e5', note: 'Les Blancs ouvrent le centre immédiatement.' }
    ],
    trap: { name: 'Ne copie pas les Blancs !', moves: 'e2e4 e7e5 g1f3 g8f6 f3e5 f6e4 d1e2 e4f6 e5c6', note: 'Après 3...Cxe4 ? 4.De2, le cavalier recule et 5.Cc6+ (échec à la découverte) gagne la dame noire.' }
  },
  {
    id: 'philidor', name: 'Défense Philidor', eco: 'C41', family: 'ouverts', side: 'b', level: 1,
    moves: 'e2e4 e7e5 g1f3 d7d6',
    summary: 'Les Noirs défendent e5 avec un pion : solide mais un peu passif.',
    ideas: ['Structure très solide autour de e5.', 'Le fou f8 est un peu enfermé par le pion d6.', 'Le système Hanham garde un centre fort avec ...Cbd7.'],
    plans: { w: 'Gagner de l\'espace avec d4 et profiter de la position plus libre.', b: 'Maintenir le point e5 (système Hanham), roquer, puis ...c6 et ...b5 à l\'aile dame.' },
    variations: [
      { name: 'Système Hanham', moves: 'e2e4 e7e5 g1f3 d7d6 d2d4 g8f6 b1c3 b8d7 f1c4 f8e7 e1g1 e8g8', note: 'Les Noirs maintiennent e5 coûte que coûte : position compacte.' },
      { name: 'Variante d\'échange', moves: 'e2e4 e7e5 g1f3 d7d6 d2d4 e5d4 f3d4 g8f6 b1c3 f8e7', note: 'Les Noirs abandonnent le centre mais développent leurs pièces librement.' }
    ],
    trap: { name: 'Le mat de Légal', moves: 'e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5', note: 'Le « clouage » du cavalier f3 n\'est pas absolu : Cxe5 ! sacrifie la dame et mate si les Noirs la prennent.' }
  },
  {
    id: 'gambit-roi', name: 'Gambit du Roi', eco: 'C30–C39', family: 'ouverts', side: 'w', level: 2,
    moves: 'e2e4 e7e5 f2f4',
    summary: 'Les Blancs sacrifient le pion f pour ouvrir la colonne f et dominer le centre. Le gambit romantique par excellence.',
    ideas: ['2.f4 attaque e5 et prépare l\'ouverture de la colonne f.', 'Le roi blanc est un peu exposé : jeu à double tranchant.', 'Très efficace dans les parties rapides et contre des adversaires mal préparés.'],
    plans: { w: 'Reprendre le pion f4, jouer d4, Fc4 et attaquer f7.', b: 'Garder le pion avec ...g5 ou le rendre pour un développement rapide (...d5).' },
    variations: [
      { name: 'Gambit accepté (Kieseritzky)', moves: 'e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5', note: 'Les Blancs minent la chaîne de pions noire à l\'aile roi.' },
      { name: 'Gambit refusé classique', moves: 'e2e4 e7e5 f2f4 f8c5 g1f3 d7d6', note: 'Le fou c5 empêche le petit roque blanc : solide et pratique.' },
      { name: 'Contre-gambit Falkbeer', moves: 'e2e4 e7e5 f2f4 d7d5 e4d5 e5e4', note: 'Les Noirs répondent à l\'agression par une contre-attaque au centre.' }
    ]
  },
  {
    id: 'viennoise', name: 'Partie Viennoise', eco: 'C25–C29', family: 'ouverts', side: 'w', level: 2,
    moves: 'e2e4 e7e5 b1c3',
    summary: 'Les Blancs préparent f4 en développant d\'abord le cavalier dame : un Gambit du Roi « amélioré ».',
    ideas: ['2.Cc3 protège e4 et prépare f4.', 'Peut mener à des attaques très rapides.', 'Moins de théorie que les lignes à 2.Cf3.'],
    plans: { w: 'f4 pour ouvrir la colonne f, ou Fc4 et pression sur f7.', b: 'Contre-attaque centrale avec ...d5 pour neutraliser l\'initiative.' },
    variations: [
      { name: 'Gambit viennois', moves: 'e2e4 e7e5 b1c3 g8f6 f2f4 d7d5 f4e5 f6e4', note: 'Les Noirs frappent au centre : leur cavalier e4 est très actif.' },
      { name: 'Système Fc4 (Frankenstein-Dracula)', moves: 'e2e4 e7e5 b1c3 g8f6 f1c4 f6e4 d1h5 e4d6 c4b3 b8c6', note: 'Une des lignes les plus folles du répertoire : sacrifices de tour possibles !' }
    ]
  },
  {
    id: 'fou-roi', name: 'Ouverture du fou', eco: 'C23–C24', family: 'ouverts', side: 'w', level: 1,
    moves: 'e2e4 e7e5 f1c4',
    summary: 'Le fou vise f7 dès le 2e coup en gardant l\'option de jouer f4.',
    ideas: ['Évite la Défense Petrov.', 'Garde la possibilité de f4 (le cavalier g1 n\'est pas encore sorti).', 'Transpose souvent vers l\'Italienne ou la Viennoise.'],
    plans: { w: 'd3, Cf3, O-O ou f4 selon la réaction noire.', b: '...Cf6 et ...d5 pour prendre le centre.' },
    variations: [
      { name: 'Défense berlinoise', moves: 'e2e4 e7e5 f1c4 g8f6 d2d3 c7c6 g1f3 d7d5', note: 'Les Noirs construisent un centre avec ...c6 et ...d5.' }
    ]
  },
  {
    id: 'ponziani', name: 'Ouverture Ponziani', eco: 'C44', family: 'ouverts', side: 'w', level: 2,
    moves: 'e2e4 e7e5 g1f3 b8c6 c2c3',
    summary: 'Les Blancs préparent d4 avec c3 dès le 3e coup : rare et surprenante.',
    ideas: ['c3 prépare d4 pour un grand centre.', 'Le cavalier b1 perd sa meilleure case.', 'Bonne arme de surprise.'],
    plans: { w: 'd4 et grand centre, parfois Da4 pour clouer le cavalier.', b: 'Contre-attaque immédiate avec ...Cf6 ou ...d5.' },
    variations: [
      { name: 'Ligne principale 3...Cf6', moves: 'e2e4 e7e5 g1f3 b8c6 c2c3 g8f6 d2d4 f6e4 d4d5 c6e7 f3e5', note: 'Les deux camps se disputent le centre dans une position ouverte.' }
    ]
  },
  {
    id: 'centre', name: 'Partie du centre et Gambit danois', eco: 'C21–C22', family: 'ouverts', side: 'w', level: 1,
    moves: 'e2e4 e7e5 d2d4 e5d4',
    summary: 'Les Blancs ouvrent le centre dès le 2e coup, en reprenant avec la dame ou en sacrifiant des pions.',
    ideas: ['Ouverture immédiate du jeu.', 'Reprendre avec la dame la expose aux attaques (...Cc6).', 'Le Gambit danois sacrifie deux pions pour deux fous redoutables.'],
    plans: { w: 'Développement rapide et attaque, grand roque fréquent.', b: 'Gagner du temps sur la dame, puis rendre le matériel si nécessaire.' },
    variations: [
      { name: 'Partie du centre', moves: 'e2e4 e7e5 d2d4 e5d4 d1d4 b8c6 d4e3 g8f6', note: 'La dame blanche se replace en e3 ; les Noirs se développent avec gain de temps.' },
      { name: 'Gambit danois', moves: 'e2e4 e7e5 d2d4 e5d4 c2c3 d4c3 f1c4 c3b2 c1b2', note: 'Deux pions sacrifiés, mais les fous c4 et b2 balaient l\'échiquier.' }
    ]
  },
  {
    id: 'letton', name: 'Gambit letton', eco: 'C40', family: 'ouverts', side: 'b', level: 2,
    moves: 'e2e4 e7e5 g1f3 f7f5',
    summary: 'Un contre-gambit très agressif (et risqué) pour les Noirs.',
    ideas: ['Les Noirs attaquent e4 au 2e coup.', 'Objectivement douteux, mais piégeux en blitz.', 'Le roi noir est affaibli sur la diagonale e8-h5.'],
    plans: { w: 'Cxe5, puis d4 et Cc4 : jouer simplement et solidement.', b: 'Jeu actif, pression sur la colonne f.' },
    variations: [
      { name: 'Ligne principale 3.Cxe5', moves: 'e2e4 e7e5 g1f3 f7f5 f3e5 d8f6 d2d4 d7d6 e5c4 f5e4', note: 'Position tendue où chaque tempo compte.' }
    ]
  },

  /* ======================= SEMI-OUVERTES ======================= */
  {
    id: 'sicilienne-najdorf', name: 'Sicilienne Najdorf', eco: 'B90–B99', family: 'semi', side: 'b', level: 3,
    moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6',
    summary: 'La reine des Siciliennes : souple, combative, choix de Fischer et Kasparov.',
    ideas: ['5...a6 contrôle b5 et prépare ...e5 ou ...b5.', 'Les Noirs ont une majorité centrale (pions d et e).', 'Théorie très abondante : demande beaucoup de travail.'],
    plans: { w: 'Attaque à l\'aile roi (f3, g4, grand roque) ou jeu positionnel avec Fe2.', b: 'Contre-attaque à l\'aile dame (...b5, ...b4, colonne c) et contrôle de d5.' },
    variations: [
      { name: 'Attaque anglaise', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1e3 e7e5 d4b3 c8e6 f2f3 f8e7 d1d2 e8g8 e1c1', note: 'Roques opposés : course à l\'attaque entre les deux ailes.' },
      { name: '6.Fg5', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 c1g5 e7e6 f2f4 f8e7 d1f3 d8c7 e1c1 b8d7', note: 'La ligne la plus tranchante, avec de nombreux sacrifices théoriques.' },
      { name: 'Classique 6.Fe2', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 f1e2 e7e5 d4b3 f8e7 e1g1 e8g8', note: 'Plus calme : jeu positionnel autour de la case d5.' }
    ]
  },
  {
    id: 'sicilienne-dragon', name: 'Sicilienne Dragon', eco: 'B70–B79', family: 'semi', side: 'b', level: 3,
    moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6',
    summary: 'Le fou en fianchetto g7 crache le feu sur la grande diagonale. Attaques mutuelles garanties.',
    ideas: ['Le fou g7 est la pièce clé des Noirs.', 'La structure de pions ressemble à la constellation du Dragon.', 'Dans l\'Attaque yougoslave, la partie se joue souvent en quelques coups.'],
    plans: { w: 'Grand roque, h4-h5 pour ouvrir la colonne h, échange du fou g7 (Fh6).', b: 'Attaque à l\'aile dame : ...Tc8, sacrifice ...Txc3, poussée ...b5.' },
    variations: [
      { name: 'Attaque yougoslave', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6 c1e3 f8g7 f2f3 e8g8 d1d2 b8c6 f1c4 c8d7 e1c1', note: 'La ligne la plus critique : course à l\'attaque sur les deux ailes.' },
      { name: 'Classique 6.Fe2', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6 f1e2 f8g7 e1g1 e8g8 c1e3 b8c6', note: 'Plus calme : les Noirs obtiennent généralement un bon jeu.' },
      { name: 'Dragon accéléré', moves: 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g7g6 b1c3 f8g7 c1e3 g8f6 f1c4', note: 'Sans ...d6, les Noirs gardent l\'option ...d5 en un coup.' }
    ]
  },
  {
    id: 'sicilienne-sveshnikov', name: 'Sicilienne Sveshnikov', eco: 'B33', family: 'semi', side: 'b', level: 3,
    moves: 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5',
    summary: 'Les Noirs acceptent un trou en d5 pour un jeu de pièces très dynamique.',
    ideas: ['...e5 chasse le cavalier mais affaiblit d5 et d6.', 'Le cavalier blanc en a3 est mal placé un moment.', 'Variante moderne très appréciée au haut niveau.'],
    plans: { w: 'Contrôler et occuper la case d5 (Cd5, c4 ou c3-Cc2-e3).', b: 'Activité : ...f5 pour attaquer le centre, paire de fous.' },
    variations: [
      { name: 'Variante 9.Fxf6', moves: 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6 c1g5 a7a6 b5a3 b7b5 g5f6 g7f6 c3d5 f6f5', note: 'Structure de pions déséquilibrée : les Noirs ont la paire de fous et ...f5.' }
    ]
  },
  {
    id: 'sicilienne-taimanov', name: 'Sicilienne Taimanov et Kan', eco: 'B41–B49', family: 'semi', side: 'b', level: 2,
    moves: 'e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4 b8c6 b1c3 d8c7 c1e3 a7a6',
    summary: 'Des systèmes souples avec ...e6 : structure solide et beaucoup de choix de plans.',
    ideas: ['...e6 contrôle d5 et ouvre la diagonale du fou f8.', 'La dame en c7 surveille e5 et la colonne c.', 'Moins de théorie que la Najdorf ou le Dragon.'],
    plans: { w: 'Fd3, O-O, f4 : attaque à l\'aile roi ou expansion au centre.', b: '...b5 et ...Fb7, pression sur e4, contre-jeu sur la colonne c.' },
    variations: [
      { name: 'Sicilienne Kan (Paulsen)', moves: 'e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4 a7a6 f1d3 g8f6 e1g1 d8c7', note: 'Avec ...a6 d\'abord, les Noirs gardent un maximum de souplesse.' }
    ]
  },
  {
    id: 'sicilienne-scheveningen', name: 'Sicilienne Scheveningen', eco: 'B80–B85', family: 'semi', side: 'b', level: 3,
    moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e6',
    summary: 'Le « petit centre » ...d6/...e6 : solide, élastique et plein de ressources.',
    ideas: ['Les pions d6 et e6 contrôlent toutes les cases centrales.', 'Structure de base de nombreuses Siciliennes.', 'Les Blancs ont l\'espace, les Noirs la solidité.'],
    plans: { w: 'Attaque Keres (g4) ou f4 suivi de Df3 et attaque.', b: 'Contre-jeu à l\'aile dame, puis poussée libératrice ...d5 ou ...e5.' },
    variations: [
      { name: 'Attaque Keres', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e6 g2g4', note: 'Les Blancs chassent le cavalier f6 avec g5 : jeu très agressif.' },
      { name: 'Classique', moves: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e6 f1e2 f8e7 e1g1 e8g8 f2f4 b8c6', note: 'La structure typique : attaque blanche à l\'aile roi contre contre-jeu noir.' }
    ]
  },
  {
    id: 'anti-siciliennes', name: 'Anti-siciliennes', eco: 'B20–B23, B30, B51', family: 'semi', side: 'w', level: 2,
    moves: 'e2e4 c7c5 c2c3 d7d5 e4d5 d8d5 d2d4 g8f6 g1f3',
    summary: 'Des façons pour les Blancs d\'éviter la théorie massive des Siciliennes ouvertes.',
    ideas: ['Alapin (2.c3) : prépare d4 pour reprendre avec un pion.', 'Rossolimo et Moscou : le fou en b5 vise le cavalier ou le roi.', 'Fermée et Grand Prix : jeu d\'attaque à l\'aile roi sans ouvrir le centre.'],
    plans: { w: 'Imposer sa structure préférée sans mémoriser des lignes de 25 coups.', b: 'Connaître une réponse solide contre chaque système.' },
    variations: [
      { name: 'Rossolimo 3.Fb5', moves: 'e2e4 c7c5 g1f3 b8c6 f1b5 g7g6 e1g1 f8g7', note: 'Les Blancs échangeront souvent le fou contre le cavalier pour abîmer la structure noire.' },
      { name: 'Moscou 3.Fb5+', moves: 'e2e4 c7c5 g1f3 d7d6 f1b5', note: 'L\'échec simplifie la position et évite la Najdorf.' },
      { name: 'Gambit Smith-Morra', moves: 'e2e4 c7c5 d2d4 c5d4 c2c3 d4c3 b1c3 b8c6 g1f3 d7d6 f1c4', note: 'Un pion pour une avance de développement et des colonnes ouvertes.' },
      { name: 'Sicilienne fermée', moves: 'e2e4 c7c5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7 d2d3 d7d6', note: 'Jeu lent : les Blancs préparent f4 et une attaque à l\'aile roi.' },
      { name: 'Attaque Grand Prix', moves: 'e2e4 c7c5 b1c3 b8c6 f2f4 g7g6 g1f3 f8g7', note: 'f4 annonce une attaque directe contre le roi noir.' }
    ]
  },
  {
    id: 'francaise', name: 'Défense française', eco: 'C00–C19', family: 'semi', side: 'b', level: 2,
    moves: 'e2e4 e7e6 d2d4 d7d5',
    summary: 'Les Noirs contestent e4 avec ...d5 après l\'avoir préparé par ...e6. Solide et riche en contre-jeu.',
    ideas: ['Les Noirs obtiennent un centre solide mais souvent moins d\'espace.', 'Le fou c8 est fréquemment le « mauvais fou ».', 'Le contre-jeu typique vient de ...c5 et ...f6.'],
    plans: { w: 'Gagner de l\'espace avec e5 et attaquer à l\'aile roi.', b: 'Attaquer la chaîne de pions blanche à sa base avec ...c5 (puis ...f6).' },
    variations: [
      { name: 'Winawer', moves: 'e2e4 e7e6 d2d4 d7d5 b1c3 f8b4 e4e5 c7c5 a2a3 b4c3 b2c3 g8e7', note: 'Les Noirs échangent leur fou pour abîmer la structure blanche. Très déséquilibré.' },
      { name: 'Classique', moves: 'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7 e4e5 f6d7 g5e7 d8e7', note: 'Échange des fous de cases noires : structure fermée et plans clairs.' },
      { name: 'Variante d\'avance', moves: 'e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6', note: 'Les Noirs attaquent immédiatement le pion d4, base de la chaîne.' },
      { name: 'Tarrasch 3.Cd2', moves: 'e2e4 e7e6 d2d4 d7d5 b1d2 g8f6 e4e5 f6d7 f1d3 c7c5 c2c3 b8c6', note: 'Le cavalier en d2 évite le clouage ...Fb4.' },
      { name: 'Variante d\'échange', moves: 'e2e4 e7e6 d2d4 d7d5 e4d5 e6d5', note: 'Structure symétrique : la partie devient calme et égale.' }
    ]
  },
  {
    id: 'caro-kann', name: 'Défense Caro-Kann', eco: 'B10–B19', family: 'semi', side: 'b', level: 1,
    moves: 'e2e4 c7c6 d2d4 d7d5',
    summary: 'Comme la Française, mais le fou c8 reste libre. Réputée pour sa solidité.',
    ideas: ['...c6 prépare ...d5 sans enfermer le fou c8.', 'Structure de pions très saine, finales souvent favorables.', 'Recommandée aux joueurs qui aiment les positions solides.'],
    plans: { w: 'Gagner de l\'espace (variante d\'avance) ou viser l\'avance de développement.', b: 'Sortir le fou c8 (Ff5 ou Fg4), puis ...e6 et ...c5 au bon moment.' },
    variations: [
      { name: 'Classique', moves: 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6 h2h4 h7h6', note: 'Le fou c8 sort avant ...e6 : position solide et classique.' },
      { name: 'Variante d\'avance', moves: 'e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2 c6c5', note: 'Les Noirs développent le fou puis attaquent le centre avec ...c5.' },
      { name: 'Variante d\'échange', moves: 'e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 f1d3 b8c6 c2c3', note: 'Structure symétrique : jeu positionnel tranquille.' },
      { name: 'Attaque Panov', moves: 'e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 e7e6', note: 'Mène souvent à des positions à pion dame isolé.' }
    ],
    trap: { name: 'Le mat étouffé', moves: 'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 b8d7 d1e2 g8f6 e4d6', note: 'Après 5.De2, le naturel 5...Cgf6 ?? perd : le pion e7 est cloué et Cd6 est mat !' }
  },
  {
    id: 'scandinave', name: 'Défense scandinave', eco: 'B01', family: 'semi', side: 'b', level: 1,
    moves: 'e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6 g1f3 c8f5 f1c4 e7e6',
    summary: 'Les Noirs attaquent e4 au premier coup. Simple à apprendre, idéale pour débuter.',
    ideas: ['Le centre est échangé dès le 2e coup.', 'La dame sort tôt, mais trouve un bon refuge en a5 ou d6.', 'Le fou c8 sort librement en f5 ou g4.'],
    plans: { w: 'Gagner du temps sur la dame et profiter de l\'avance de développement.', b: 'Structure solide (c6, e6), développement harmonieux, puis jeu sur les cases centrales.' },
    variations: [
      { name: 'Moderne 3...Dd6', moves: 'e2e4 d7d5 e4d5 d8d5 b1c3 d5d6 d2d4 g8f6 g1f3 a7a6', note: 'La dame est moins exposée en d6 ; ligne moderne populaire.' },
      { name: 'Variante 2...Cf6', moves: 'e2e4 d7d5 e4d5 g8f6 d2d4 f6d5 g1f3 c8g4', note: 'Les Noirs reprennent le pion avec le cavalier au lieu de la dame.' }
    ]
  },
  {
    id: 'pirc-moderne', name: 'Défenses Pirc et Moderne', eco: 'B06–B09', family: 'semi', side: 'b', level: 2,
    moves: 'e2e4 d7d6 d2d4 g8f6 b1c3 g7g6',
    summary: 'Les Noirs laissent les Blancs bâtir un centre pour l\'attaquer ensuite (« hypermoderne »).',
    ideas: ['Le fou en g7 vise le centre blanc.', 'Les Noirs frappent plus tard avec ...e5 ou ...c5.', 'Positions souples, idéales contre les joueurs trop ambitieux.'],
    plans: { w: 'Occuper le centre (f4 dans l\'Attaque autrichienne) et attaquer.', b: 'Saper le centre au bon moment avec ...c5 ou ...e5.' },
    variations: [
      { name: 'Attaque autrichienne', moves: 'e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 f2f4 f8g7 g1f3 c7c5', note: 'Les Blancs construisent un centre énorme ; les Noirs frappent avec ...c5.' },
      { name: 'Système classique', moves: 'e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 g1f3 f8g7 f1e2 e8g8 e1g1', note: 'Développement calme : les Blancs gardent un léger avantage d\'espace.' },
      { name: 'Défense Moderne (1...g6)', moves: 'e2e4 g7g6 d2d4 f8g7 b1c3 d7d6 f2f4', note: 'Encore plus souple : le cavalier g8 attend avant de se développer.' }
    ]
  },
  {
    id: 'alekhine', name: 'Défense Alekhine', eco: 'B02–B05', family: 'semi', side: 'b', level: 2,
    moves: 'e2e4 g8f6 e4e5 f6d5 d2d4 d7d6',
    summary: 'Les Noirs provoquent l\'avance des pions blancs pour ensuite les attaquer.',
    ideas: ['Le cavalier « invite » les pions blancs à avancer.', 'Un centre trop étendu devient une cible.', 'Ouverture provocatrice et originale.'],
    plans: { w: 'Garder un centre solide sans le surétendre (variante moderne).', b: 'Attaquer le centre avec ...d6, ...Cc6, ...Fg4 et ...c5.' },
    variations: [
      { name: 'Variante moderne', moves: 'e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 g1f3 c8g4 f1e2 e7e6 e1g1 f8e7', note: 'La ligne la plus jouée : les Blancs gardent un léger avantage d\'espace.' },
      { name: 'Attaque des quatre pions', moves: 'e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 c2c4 d5b6 f2f4 d6e5 f4e5 b8c6', note: 'Les Blancs prennent tout le centre : tout ou rien !' },
      { name: 'Variante d\'échange', moves: 'e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 c2c4 d5b6 e5d6 c7d6', note: 'Structure plus calme, avec un léger avantage d\'espace pour les Blancs.' }
    ]
  },

  /* ======================= JEUX FERMÉS ======================= */
  {
    id: 'gambit-dame-refuse', name: 'Gambit Dame refusé', eco: 'D30–D69', family: 'fermes', side: 'b', level: 1,
    moves: 'd2d4 d7d5 c2c4 e7e6',
    summary: 'La réponse la plus classique au Gambit Dame : les Noirs maintiennent leur pion d5.',
    ideas: ['...e6 soutient d5 : structure ultra-solide.', 'Le fou c8 est un peu enfermé : sa libération est un thème central.', 'Jouée dans d\'innombrables championnats du monde.'],
    plans: { w: 'Attaque de minorité (b4-b5) dans la variante d\'échange, ou jeu au centre avec e4.', b: 'Libérer le jeu avec ...c5 ou ...e5, et activer le fou c8.' },
    variations: [
      { name: 'Défense orthodoxe', moves: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3 b8d7', note: 'La position de référence du Gambit Dame refusé.' },
      { name: 'Variante d\'échange', moves: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c4d5 e6d5 c1g5 c7c6', note: 'Structure fixe : les Blancs jouent souvent l\'attaque de minorité à l\'aile dame.' },
      { name: 'Défense Tarrasch', moves: 'd2d4 d7d5 c2c4 e7e6 b1c3 c7c5 c4d5 e6d5 g1f3 b8c6', note: 'Les Noirs acceptent un pion isolé en échange d\'un jeu de pièces libre.' },
      { name: 'Variante 5.Ff4', moves: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 g1f3 f8e7 c1f4 e8g8 e2e3', note: 'Ligne moderne : le fou f4 évite les échanges simplificateurs.' }
    ],
    trap: { name: 'Le piège de l\'éléphant', moves: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 f8b4 d1d2 b4d2 e1d2 e8d8', note: 'Les Blancs pensent gagner un pion, mais ...Cxd5 ! et ...Fb4+ leur font perdre une pièce.' }
  },
  {
    id: 'gambit-dame-accepte', name: 'Gambit Dame accepté', eco: 'D20–D29', family: 'fermes', side: 'b', level: 2,
    moves: 'd2d4 d7d5 c2c4 d5c4 g1f3 g8f6 e2e3 e7e6 f1c4 c7c5 e1g1 a7a6',
    summary: 'Les Noirs prennent le pion c4 pour le rendre plus tard contre un développement libre.',
    ideas: ['Il ne faut pas chercher à garder le pion c4 à tout prix.', 'Les Noirs obtiennent un jeu libre et frappent le centre avec ...c5.', 'Les Blancs obtiennent souvent un pion dame isolé.'],
    plans: { w: 'Pion d isolé actif : attaque à l\'aile roi et poussée d5.', b: 'Bloquer le pion d4, échanger les pièces, puis viser la faiblesse.' },
    variations: [
      { name: 'Variante centrale 3.e4', moves: 'd2d4 d7d5 c2c4 d5c4 e2e4 e7e5 g1f3 e5d4 f1c4', note: 'Les Blancs prennent tout le centre et récupèrent le pion rapidement.' }
    ]
  },
  {
    id: 'slave', name: 'Défense slave et semi-slave', eco: 'D10–D19, D43–D49', family: 'fermes', side: 'b', level: 2,
    moves: 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 d5c4 a2a4 c8f5 e2e3 e7e6 f1c4',
    summary: 'Les Noirs soutiennent d5 avec ...c6 : le fou c8 reste libre. Très solide.',
    ideas: ['...c6 protège d5 sans enfermer le fou c8.', 'Les Noirs prennent souvent en c4 puis développent le fou en f5 ou g4.', 'La semi-slave (...e6) mène à des positions très tranchantes (Meran, Botvinnik).'],
    plans: { w: 'Récupérer le pion c4 et jouer e4 pour dominer le centre.', b: 'Développement harmonieux, puis ...c5 ou ...e5 pour libérer le jeu.' },
    variations: [
      { name: 'Variante d\'échange', moves: 'd2d4 d7d5 c2c4 c7c6 c4d5 c6d5 b1c3 g8f6 c1f4 b8c6', note: 'Structure symétrique : souvent jouée pour obtenir une partie calme.' },
      { name: 'Semi-slave Meran', moves: 'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 e2e3 b8d7 f1d3 d5c4 d3c4 b7b5', note: 'Les Noirs gagnent de l\'espace à l\'aile dame avec ...b5 et ...Fb7.' }
    ]
  },
  {
    id: 'albin', name: 'Contre-gambit Albin', eco: 'D08–D09', family: 'fermes', side: 'b', level: 2,
    moves: 'd2d4 d7d5 c2c4 e7e5 d4e5 d5d4 g1f3 b8c6 g2g3',
    summary: 'Les Noirs sacrifient un pion pour installer un pion gênant en d4.',
    ideas: ['Le pion d4 coupe les Blancs en deux.', 'Arme de surprise agressive.', 'Contient un des pièges les plus célèbres (promotion en cavalier !).'],
    plans: { w: 'Garder le pion e5, fianchetto en g2 et neutraliser le pion d4.', b: 'Développement rapide, grand roque et attaque à l\'aile roi.' },
    variations: [],
    trap: { name: 'Le piège de Lasker', moves: 'd2d4 d7d5 c2c4 e7e5 d4e5 d5d4 e2e3 f8b4 c1d2 d4e3 d2b4 e3f2 e1e2 f2g1n', note: 'Après 4.e3 ?, une avalanche de coups forcés se termine par une sous-promotion en cavalier avec échec !' }
  },
  {
    id: 'tchigorine', name: 'Défense Tchigorine', eco: 'D07', family: 'fermes', side: 'b', level: 3,
    moves: 'd2d4 d7d5 c2c4 b8c6 b1c3 d5c4 g1f3 g8f6 e2e4 c8g4',
    summary: 'Une défense originale où les Noirs privilégient les pièces aux pions.',
    ideas: ['Le cavalier c6 bloque le pion c, contrairement aux principes classiques.', 'Les Noirs échangent souvent le fou contre un cavalier.', 'Pression sur le centre blanc avec les pièces.'],
    plans: { w: 'Construire un grand centre et utiliser la paire de fous.', b: 'Jeu de pièces actif et pression sur d4.' },
    variations: [
      { name: '3.cxd5', moves: 'd2d4 d7d5 c2c4 b8c6 c4d5 d8d5 e2e3 e7e5 b1c3 f8b4 c1d2 b4c3', note: 'Les Noirs reprennent avec la dame et attaquent immédiatement le centre.' }
    ]
  },

  /* ======================= DÉFENSES INDIENNES ======================= */
  {
    id: 'est-indienne', name: 'Défense Est-Indienne', eco: 'E60–E99', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2 e7e5 e1g1 b8c6 d4d5 c6e7',
    summary: 'Les Noirs laissent les Blancs prendre le centre, puis lancent une attaque féroce à l\'aile roi.',
    ideas: ['Fianchetto en g7 et frappe centrale ...e5.', 'Quand le centre se ferme, chacun attaque sur son aile.', 'L\'arme favorite de Fischer et Kasparov.'],
    plans: { w: 'Attaque à l\'aile dame (c5, b4) et ouverture de la colonne c.', b: 'Attaque à l\'aile roi : ...Ce8, ...f5, ...f4, ...g5-g4.' },
    variations: [
      { name: 'Sämisch', moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 f2f3 e8g8 c1e3 e7e5', note: 'f3 renforce e4 et prépare g4-h4 : attaque directe contre le roi noir.' },
      { name: 'Attaque des quatre pions', moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 f2f4 e8g8 g1f3 c7c5', note: 'Le centre blanc maximal ; les Noirs le minent avec ...c5.' },
      { name: 'Fianchetto', moves: 'd2d4 g8f6 c2c4 g7g6 g1f3 f8g7 g2g3 e8g8 f1g2 d7d6 e1g1', note: 'Les Blancs neutralisent le fou g7 avec leur propre fianchetto.' }
    ]
  },
  {
    id: 'grunfeld', name: 'Défense Grünfeld', eco: 'D70–D99', family: 'indiens', side: 'b', level: 3,
    moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5 c4d5 f6d5 e2e4 d5c3 b2c3 f8g7 g1f3 c7c5 c1e3',
    summary: 'Les Noirs laissent les Blancs construire un grand centre… pour le détruire ensuite.',
    ideas: ['Défense hypermoderne : ...d5 puis échange du cavalier.', 'Le fou g7 et ...c5 attaquent le centre blanc.', 'Très théorique, l\'un des choix des champions du monde.'],
    plans: { w: 'Maintenir le centre (d4-e4) et avancer d5 au bon moment.', b: 'Pression sur d4 avec ...c5, ...Cc6, ...Fg4 et ...Da5.' },
    variations: [
      { name: 'Système russe', moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5 g1f3 f8g7 d1b3 d5c4 b3c4 e8g8', note: 'La dame blanche pousse les Noirs à rendre le centre.' },
      { name: 'Variante 4.Ff4', moves: 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5 c1f4 f8g7 e2e3 e8g8', note: 'Les Blancs évitent l\'échange et la théorie de la variante d\'échange.' }
    ]
  },
  {
    id: 'nimzo-indienne', name: 'Défense Nimzo-Indienne', eco: 'E20–E59', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4',
    summary: 'Le fou cloue le cavalier c3 pour empêcher e4. Une des défenses les plus respectées.',
    ideas: ['Le clouage sur c3 contrôle la case e4.', 'Les Noirs donnent souvent la paire de fous contre une structure abîmée.', 'Défense flexible et riche, jouée par tous les champions du monde.'],
    plans: { w: 'Utiliser la paire de fous et ouvrir le jeu.', b: 'Bloquer la position, viser les pions doublés en c3/c4.' },
    variations: [
      { name: 'Rubinstein 4.e3', moves: 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8 f1d3 d7d5 g1f3 c7c5 e1g1', note: 'Développement solide : la variante la plus jouée.' },
      { name: 'Classique 4.Dc2', moves: 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 d1c2 e8g8 a2a3 b4c3 c2c3 b7b6', note: 'La dame reprend en c3 pour éviter les pions doublés.' },
      { name: 'Sämisch 4.a3', moves: 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 a2a3 b4c3 b2c3 c7c5 e2e3 b8c6', note: 'Les Blancs acceptent les pions doublés pour gagner la paire de fous.' }
    ]
  },
  {
    id: 'ouest-indienne', name: 'Défense Ouest-Indienne', eco: 'E12–E19', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 e7e6 g1f3 b7b6 g2g3 c8a6 b2b3 f8b4 c1d2 b4e7',
    summary: 'Le fou dame en fianchetto (b7 ou a6) contrôle la case e4. Solide et positionnelle.',
    ideas: ['Lutte pour la case e4.', 'Le fou noir va en b7 ou en a6 pour attaquer c4.', 'Défense de confiance contre 3.Cf3.'],
    plans: { w: 'Fianchetto en g2 pour neutraliser le fou noir, puis e4.', b: 'Contrôle de e4, ...d5 ou ...c5 pour libérer le jeu.' },
    variations: [
      { name: 'Petrosian 4.a3', moves: 'd2d4 g8f6 c2c4 e7e6 g1f3 b7b6 a2a3 c8b7 b1c3 d7d5', note: 'a3 empêche ...Fb4 et prépare Cc3 puis e4.' }
    ]
  },
  {
    id: 'bogo-indienne', name: 'Défense Bogo-Indienne', eco: 'E11', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 e7e6 g1f3 f8b4 c1d2 d8e7 g2g3 b8c6',
    summary: 'Un échec en b4 pour simplifier le développement : solide et facile à jouer.',
    ideas: ['Les Noirs développent le fou avec échec.', 'Souvent l\'échange des fous de cases noires.', 'Bonne alternative quand les Blancs évitent la Nimzo-Indienne.'],
    plans: { w: 'Fianchetto en g2, puis e4 pour prendre l\'espace.', b: '...d6 et ...e5 pour obtenir une bonne part du centre.' },
    variations: [
      { name: '4.Cbd2', moves: 'd2d4 g8f6 c2c4 e7e6 g1f3 f8b4 b1d2 b7b6', note: 'Les Blancs gardent la paire de fous ; les Noirs fianchettent le fou dame.' }
    ]
  },
  {
    id: 'catalane', name: 'Ouverture catalane', eco: 'E00–E09', family: 'indiens', side: 'w', level: 3,
    moves: 'd2d4 g8f6 c2c4 e7e6 g2g3 d7d5 f1g2 f8e7 g1f3 e8g8 e1g1 d5c4 d1c2 a7a6 c2c4 b7b5 c4c2 c8b7',
    summary: 'Gambit Dame + fianchetto du roi : le fou g2 exerce une pression durable sur la grande diagonale.',
    ideas: ['Le fou g2 vise l\'aile dame noire (b7, a8).', 'Le pion c4 est souvent sacrifié provisoirement.', 'Ouverture favorite des joueurs positionnels de haut niveau.'],
    plans: { w: 'Pression à long terme sur la grande diagonale et l\'aile dame.', b: 'Libérer le fou c8 et neutraliser le fou g2 (...Fb7, ...c5).' },
    variations: [
      { name: 'Catalane fermée', moves: 'd2d4 g8f6 c2c4 e7e6 g2g3 d7d5 f1g2 f8e7 g1f3 e8g8 e1g1 b8d7 d1c2 c7c6 b1d2 b7b6', note: 'Les Noirs gardent le centre fermé : manœuvres lentes et subtiles.' }
    ]
  },
  {
    id: 'benoni', name: 'Défense Benoni moderne', eco: 'A60–A79', family: 'indiens', side: 'b', level: 3,
    moves: 'd2d4 g8f6 c2c4 c7c5 d4d5 e7e6 b1c3 e6d5 c4d5 d7d6 e2e4 g7g6 g1f3 f8g7 f1e2 e8g8 e1g1',
    summary: 'Déséquilibre total : majorité centrale blanche contre majorité noire à l\'aile dame.',
    ideas: ['Structure asymétrique : chaque camp a sa majorité de pions.', 'Le fou g7 est très puissant.', 'Pour les joueurs qui veulent jouer pour le gain avec les Noirs.'],
    plans: { w: 'Pousser e5 pour exploiter la majorité centrale.', b: 'Avancer ...b5 à l\'aile dame et utiliser la colonne e.' },
    variations: [
      { name: 'Attaque Taimanov', moves: 'd2d4 g8f6 c2c4 c7c5 d4d5 e7e6 b1c3 e6d5 c4d5 d7d6 e2e4 g7g6 f2f4 f8g7 f1b5', note: 'La ligne la plus dangereuse pour les Noirs : l\'échec gêne leur développement.' }
    ]
  },
  {
    id: 'benko', name: 'Gambit Benko', eco: 'A57–A59', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 c7c5 d4d5 b7b5 c4b5 a7a6 b5a6 c8a6 b1c3 d7d6 e2e4 a6f1 e1f1 g7g6',
    summary: 'Un pion sacrifié pour une pression durable sur les colonnes a et b.',
    ideas: ['Compensation à long terme : les colonnes a et b ouvertes.', 'Le fou g7 renforce la pression sur l\'aile dame.', 'Même les finales sont souvent bonnes pour les Noirs.'],
    plans: { w: 'Consolider, garder le pion et pousser au centre (e5).', b: 'Tours en a8 et b8, dame en a5 : pression maximale sur a2 et b2.' },
    variations: [
      { name: 'Gambit refusé 4.Cf3', moves: 'd2d4 g8f6 c2c4 c7c5 d4d5 b7b5 g1f3 g7g6 c4b5 a7a6', note: 'Les Blancs développent d\'abord avant de prendre le pion.' }
    ]
  },
  {
    id: 'hollandaise', name: 'Défense hollandaise', eco: 'A80–A99', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 f7f5 g2g3 g8f6 f1g2 g7g6 g1f3 f8g7 e1g1 e8g8 c2c4 d7d6 b1c3 d8e8',
    summary: 'Les Noirs contrôlent e4 avec le pion f : agressif et déséquilibré.',
    ideas: ['...f5 contrôle e4 et prépare une attaque à l\'aile roi.', 'Affaiblit un peu le roi noir (diagonale e8-h5).', 'Trois systèmes : Leningrad, Stonewall, Classique.'],
    plans: { w: 'Exploiter la case e5 et les faiblesses de l\'aile roi noire.', b: 'Attaquer à l\'aile roi (...De8-h5, ...e5, ...f4).' },
    variations: [
      { name: 'Stonewall', moves: 'd2d4 f7f5 c2c4 g8f6 g2g3 e7e6 f1g2 d7d5 g1f3 c7c6 e1g1 f8d6', note: 'Les pions c6-d5-e6-f5 forment un mur ; le cavalier noir s\'installe en e4.' },
      { name: 'Classique', moves: 'd2d4 f7f5 c2c4 g8f6 g2g3 e7e6 f1g2 f8e7 g1f3 e8g8 e1g1 d7d6', note: 'Structure souple : les Noirs préparent ...e5 ou ...De8.' },
      { name: 'Gambit Staunton', moves: 'd2d4 f7f5 e2e4 f5e4 b1c3 g8f6 c1g5', note: 'Les Blancs sacrifient un pion pour attaquer avant que les Noirs ne se consolident.' }
    ],
    trap: { name: 'Un mat express', moves: 'd2d4 f7f5 c1g5 h7h6 g5h4 g7g5 h4g3 f5f4 e2e3 h6h5 f1d3 h8h6 d1h5 h6h5 d3g6', note: 'Les Noirs avancent trop leurs pions de l\'aile roi : Dxh5+ ! puis Fg6 mat.' }
  },
  {
    id: 'budapest', name: 'Gambit Budapest', eco: 'A51–A52', family: 'indiens', side: 'b', level: 2,
    moves: 'd2d4 g8f6 c2c4 e7e5 d4e5 f6g4 c1f4 b8c6 g1f3 f8b4 b1d2 d8e7 a2a3 g4e5 f3e5 c6e5 e2e3 b4d2 d1d2',
    summary: 'Les Noirs sacrifient le pion e pour attaquer le pion e5 et développer leurs pièces vite.',
    ideas: ['Le cavalier g4 attaque immédiatement e5.', 'Les Noirs récupèrent généralement le pion.', 'Arme de surprise efficace en partie rapide.'],
    plans: { w: 'Défendre e5 assez longtemps pour se développer, ou rendre le pion proprement.', b: 'Récupérer le pion e5 et activer les pièces, parfois ...Th6 !' },
    variations: []
  },

  /* ======================= SYSTÈMES BLANCS ======================= */
  {
    id: 'londres', name: 'Système de Londres', eco: 'D02, A46–A48', family: 'systemes', side: 'w', level: 1,
    moves: 'd2d4 d7d5 c1f4 g8f6 e2e3 c7c5 c2c3 b8c6 b1d2 e7e6 g1f3 f8d6 f4g3 e8g8 f1d3',
    summary: 'Le même schéma contre presque tout : d4, Ff4, e3, c3, Cbd2, Cf3, Fd3. Idéal pour débuter.',
    ideas: ['Le fou sort en f4 AVANT e3 pour ne pas être enfermé.', 'Une pyramide de pions c3-d4-e3 ultra-solide.', 'Peu de théorie : on peut se concentrer sur les plans.'],
    plans: { w: 'Ce5, f4 et attaque à l\'aile roi, ou jeu calme et finale favorable.', b: 'Pression sur d4 et b2 (...c5, ...Db6), ou ...e5 pour libérer le jeu.' },
    variations: [
      { name: 'Contre un fianchetto', moves: 'd2d4 g8f6 c1f4 g7g6 e2e3 f8g7 g1f3 e8g8 f1e2 d7d6 h2h3', note: 'h3 offre une retraite au fou f4 contre ...Ch5.' },
      { name: 'Londres Jobava', moves: 'd2d4 d7d5 b1c3 g8f6 c1f4 e7e6 c3b5 b8a6', note: 'Version agressive avec Cc3 : menace immédiate sur c7.' }
    ]
  },
  {
    id: 'colle', name: 'Système Colle', eco: 'D04–D05', family: 'systemes', side: 'w', level: 1,
    moves: 'd2d4 d7d5 g1f3 g8f6 e2e3 e7e6 f1d3 c7c5 c2c3 b8c6 b1d2 f8d6 e1g1 e8g8 d4c5 d6c5 e3e4',
    summary: 'Les Blancs préparent la poussée e4 derrière une structure solide, puis attaquent le roi.',
    ideas: ['Le fou d3 vise h7.', 'La poussée e4 libère tout le jeu blanc.', 'Système facile à apprendre et à jouer.'],
    plans: { w: 'e4 au bon moment, puis attaque à l\'aile roi (e5, De2, Te1).', b: 'Contrôle de e4, ...c5 et ...b6 pour un jeu actif.' },
    variations: [
      { name: 'Colle-Zukertort', moves: 'd2d4 d7d5 g1f3 g8f6 e2e3 e7e6 f1d3 c7c5 b2b3 b8c6 e1g1 f8d6 c1b2 e8g8', note: 'Le fou dame en b2 vise le roi noir : attaque avec Ce5 et f4.' }
    ]
  },
  {
    id: 'trompowsky', name: 'Attaque Trompowsky', eco: 'A45', family: 'systemes', side: 'w', level: 2,
    moves: 'd2d4 g8f6 c1g5 f6e4 g5f4 c7c5 f2f3 d8a5 c2c3 e4f6',
    summary: '2.Fg5 contre 1...Cf6 : sortir de la théorie dès le 2e coup.',
    ideas: ['Menace de doubler les pions noirs avec Fxf6.', 'Mène à des positions originales et déséquilibrées.', 'Évite toutes les défenses indiennes classiques.'],
    plans: { w: 'Centre e4-d4, développement rapide et jeu contre la structure noire.', b: 'Contre-attaque immédiate avec ...Ce4 ou ...c5.' },
    variations: [
      { name: '2...e6 avec Fxf6', moves: 'd2d4 g8f6 c1g5 e7e6 e2e4 h7h6 g5f6 d8f6', note: 'Les Blancs donnent la paire de fous contre un grand centre.' }
    ]
  },
  {
    id: 'blackmar-diemer', name: 'Gambit Blackmar-Diemer', eco: 'D00', family: 'systemes', side: 'w', level: 2,
    moves: 'd2d4 d7d5 e2e4 d5e4 b1c3 g8f6 f2f3 e4f3 g1f3',
    summary: 'Un gambit agressif avec 1.d4 : un pion contre la colonne f ouverte et une attaque rapide.',
    ideas: ['La colonne f ouverte et l\'avance de développement.', 'Attaque contre le roi noir avec Fd3, De1-h4.', 'Très efficace dans les parties rapides.'],
    plans: { w: 'Roque, Fd3, De1-h4 et attaque directe.', b: 'Rendre le pion au bon moment, échanger les pièces.' },
    variations: []
  },

  /* ======================= OUVERTURES DE FLANC ======================= */
  {
    id: 'anglaise', name: 'Ouverture anglaise', eco: 'A10–A39', family: 'flanc', side: 'w', level: 2,
    moves: 'c2c4 e7e5 b1c3 g8f6 g1f3 b8c6 g2g3 d7d5 c4d5 f6d5 f1g2 d5b6 e1g1 f8e7',
    summary: '1.c4 contrôle d5 depuis l\'aile : souple, positionnelle, très riche.',
    ideas: ['Contrôle de d5 depuis le flanc.', 'Souvent une Sicilienne « inversée » avec un temps de plus.', 'Transpose fréquemment vers les structures de 1.d4.'],
    plans: { w: 'Fianchetto en g2, pression sur la grande diagonale et l\'aile dame (b4-b5).', b: 'Occuper le centre avec ...e5 et ...d5.' },
    variations: [
      { name: 'Anglaise symétrique', moves: 'c2c4 c7c5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7 g1f3 e7e6', note: 'Les Noirs copient : jeu de manœuvres subtil.' },
      { name: 'Système Botvinnik', moves: 'c2c4 e7e5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7 e2e4 d7d6 g1e2', note: 'Les pions c4 et e4 verrouillent d5 ; les Blancs jouent ensuite f4.' },
      { name: 'Anglaise indienne (Mikenas)', moves: 'c2c4 g8f6 b1c3 e7e6 e2e4 d7d5 e4e5', note: 'Les Blancs gagnent de l\'espace et chassent le cavalier f6.' }
    ]
  },
  {
    id: 'reti', name: 'Ouverture Réti', eco: 'A04–A09', family: 'flanc', side: 'w', level: 2,
    moves: 'g1f3 d7d5 c2c4 e7e6 g2g3 g8f6 f1g2 f8e7 e1g1 e8g8 b2b3 c7c5 c1b2 b8c6',
    summary: 'Le style hypermoderne : contrôler le centre à distance avec les pièces et les fianchettos.',
    ideas: ['Cf3 et c4 attaquent d5 sans occuper le centre.', 'Double fianchetto fréquent (g2 et b2).', 'Très flexible : les Blancs s\'adaptent au système noir.'],
    plans: { w: 'Pression des fous sur les grandes diagonales, puis d4 ou e4 au bon moment.', b: 'Occuper le centre solidement et le maintenir.' },
    variations: [
      { name: '2...d4', moves: 'g1f3 d7d5 c2c4 d5d4 e2e3 b8c6 e3d4 c6d4', note: 'Les Noirs gagnent de l\'espace ; une Benoni inversée.' },
      { name: '2...dxc4', moves: 'g1f3 d7d5 c2c4 d5c4 e2e3 c7c5 f1c4', note: 'Les Noirs prennent le pion et le rendent pour un développement libre.' }
    ]
  },
  {
    id: 'kia', name: 'Attaque Est-Indienne (KIA)', eco: 'A07–A08', family: 'flanc', side: 'w', level: 1,
    moves: 'g1f3 d7d5 g2g3 g8f6 f1g2 c7c6 e1g1 c8g4 d2d3 b8d7 b1d2 e7e5 e2e4',
    summary: 'L\'Est-Indienne avec les Blancs : un schéma universel (Cf3, g3, Fg2, O-O, d3, Cbd2, e4).',
    ideas: ['Le même placement des pièces contre presque tout.', 'Attaque à l\'aile roi avec e5, Te1, h4, Cf1-h2.', 'Beaucoup de joueurs l\'utilisent contre la Française ou la Sicilienne.'],
    plans: { w: 'e4-e5 pour gagner de l\'espace, puis attaque à l\'aile roi.', b: 'Expansion à l\'aile dame (...b5-b4) et contrôle du centre.' },
    variations: [
      { name: 'Contre la Française', moves: 'e2e4 e7e6 d2d3 d7d5 b1d2 g8f6 g1f3 c7c5 g2g3 b8c6 f1g2 f8e7 e1g1 e8g8 f1e1', note: 'Les Blancs préparent e5 puis une attaque contre le roi noir.' }
    ]
  },
  {
    id: 'bird', name: 'Ouverture Bird', eco: 'A02–A03', family: 'flanc', side: 'w', level: 2,
    moves: 'f2f4 d7d5 g1f3 g8f6 e2e3 g7g6 b2b3 f8g7 c1b2 e8g8 f1e2 c7c5 e1g1',
    summary: '1.f4 contrôle e5 : une Hollandaise avec les Blancs.',
    ideas: ['Contrôle de la case e5.', 'Fianchetto en b2 pour viser l\'aile roi noire.', 'Affaiblit un peu le roi blanc (diagonale e1-h4).'],
    plans: { w: 'Ce5, attaque à l\'aile roi avec De1-h4.', b: 'Exploiter les faiblesses autour du roi blanc, frapper avec ...e5.' },
    variations: [
      { name: 'Gambit From', moves: 'f2f4 e7e5 f4e5 d7d6 e5d6 f8d6 g1f3 g7g5', note: 'Les Noirs sacrifient un pion pour attaquer le roi blanc affaibli.' }
    ],
    trap: { name: 'Le piège du Gambit From', moves: 'f2f4 e7e5 f4e5 d7d6 e5d6 f8d6 b1c3 d8h4 g2g3 h4g3 h2g3 d6g3', note: 'Si les Blancs négligent la diagonale e1-h4 (4.Cc3 ?), ...Dh4+ mène au mat !' }
  },
  {
    id: 'larsen', name: 'Ouverture Larsen', eco: 'A01', family: 'flanc', side: 'w', level: 2,
    moves: 'b2b3 e7e5 c1b2 b8c6 e2e3 d7d5 f1b5 f8d6',
    summary: '1.b3 et le fou en b2 : pression sur e5 et la grande diagonale.',
    ideas: ['Le fou b2 vise le centre et le roi noir.', 'Évite toute théorie classique.', 'Popularisée par Bent Larsen, reprise par Carlsen et Nakamura.'],
    plans: { w: 'Pression sur e5, Fb5 contre le cavalier c6, f4 parfois.', b: 'Occuper le centre et neutraliser le fou b2 (...d6, ...f6).' },
    variations: [
      { name: 'Contre 1...d5', moves: 'b2b3 d7d5 c1b2 g8f6 e2e3 c8f5 g1f3 e7e6', note: 'Les Noirs construisent un centre solide de type Londres inversé.' }
    ]
  },
  {
    id: 'polonaise', name: 'Ouverture polonaise (Sokolsky)', eco: 'A00', family: 'flanc', side: 'w', level: 3,
    moves: 'b2b4 e7e5 c1b2 f8b4 b2e5 g8f6 c2c3 b4e7',
    summary: '1.b4 : un pion offert à l\'aile dame pour un fou b2 puissant. Rare et surprenante.',
    ideas: ['Gain d\'espace à l\'aile dame.', 'Le fou b2 attaque e5.', 'Une arme de surprise rarement préparée par l\'adversaire.'],
    plans: { w: 'Pression sur la grande diagonale et l\'aile dame.', b: 'Occuper le centre et exploiter le pion b4 avancé.' },
    variations: []
  }
];

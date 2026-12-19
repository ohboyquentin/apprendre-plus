/* Parcours : Jeu de Go — des règles à la stratégie */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'go',
  title: 'Jeu de Go',
  icon: '⚫',
  color: '#e9c46a',
  tagline: 'Des règles simples, une profondeur infinie : apprends le plus vieux jeu de stratégie du monde.',
  description: 'Un parcours en 4 niveaux : poser des pierres et capturer, la vie et la mort des groupes, l\'échelle et le filet, les formes vitales, l\'ouverture, la fin de partie et la stratégie. Avec des problèmes à résoudre, une partie contre l\'ordinateur et un comptage automatique des points.',
  banner: { icon: '🎯', title: 'Joue ta première partie', text: 'La partie de capture contre l\'ordinateur : le meilleur moyen de sentir les règles en quelques minutes.', href: '#/go/partie-capture' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant : les règles', description: 'Poser, capturer, les coups interdits, le ko, les yeux et le comptage des points.' },
    { id: 'intermediaire', icon: '🪨', title: 'Intermédiaire : la tactique', description: 'L\'échelle, le filet, les formes vitales, les connexions, l\'ouverture et la fin de partie.' },
    { id: 'avance', icon: '🧠', title: 'Avancé : la stratégie', description: 'Les coins, influence contre territoire, les techniques de capture et le système de niveaux.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Les grands principes stratégiques, la révolution de l\'IA et comment progresser.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'decouvrir', level: 'debutant', duration: '10 min',
      title: 'Découvrir le Go',
      summary: 'Le plateau, les pierres et le but du jeu : entourer le plus de territoire.',
      blocks: [
        { type: 'text', html: `
          <p>Le <strong>Go</strong> est né en Chine il y a plus de 2 500 ans. C'est l'un des plus anciens jeux de stratégie encore pratiqués, et l'un des plus profonds : ses règles tiennent en quelques lignes, mais on peut l'étudier toute une vie.</p>
          <h3>Le matériel</h3>
          <ul>
            <li>Un plateau quadrillé, le <strong>goban</strong> : 19×19 lignes pour une partie normale, 13×13 ou 9×9 pour apprendre et jouer vite.</li>
            <li>Des <strong>pierres</strong> noires et blanches, toutes identiques.</li>
          </ul>
          <h3>Les règles de base</h3>
          <ol>
            <li>Les pierres se posent sur les <strong>intersections</strong> des lignes (pas dans les cases), y compris sur les bords et dans les coins.</li>
            <li><strong>Noir commence</strong>, puis chacun pose une pierre à son tour.</li>
            <li>Une pierre posée <strong>ne bouge plus</strong>. Elle ne quitte le plateau que si elle est capturée.</li>
            <li>On peut <strong>passer</strong> son tour. Quand les deux joueurs passent l'un après l'autre, la partie est finie.</li>
            <li>Le but : <strong>entourer plus de territoire</strong> (d'intersections vides) que l'adversaire.</li>
          </ol>` },
        { type: 'goboard', size: 9, title: 'Une partie en cours sur un plateau 9×9',
          black: 'C3 D3 E3 C4 C6 D6 E7 G5 G4', white: 'D4 E4 E5 F3 F6 G3 C7 D7',
          caption: 'Les points noirs du plateau (les « hoshi ») sont de simples repères visuels. Les lettres et les chiffres sur les bords servent à noter les coups : la pierre noire en bas à gauche est en C3.' },
        { type: 'callout', variant: 'key', title: 'L\'idée clé', html: '<p>Au Go, on ne cherche pas à éliminer l\'adversaire : on <strong>partage le plateau</strong>, et celui qui obtient la plus grande part gagne. Capturer des pierres n\'est qu\'un moyen parmi d\'autres de gagner du territoire.</p>' },
        { type: 'quiz', questions: [
          { q: 'Où pose-t-on les pierres ?', options: ['Dans les cases', 'Sur les intersections', 'Uniquement au centre'], answer: 1 },
          { q: 'Qui commence la partie ?', options: ['Noir', 'Blanc', 'Le plus jeune'], answer: 0 },
          { q: 'Que se passe-t-il quand les deux joueurs passent ?', options: ['La partie est finie', 'On rejoue une pierre', 'Blanc gagne'], answer: 0 },
          { q: 'Une pierre posée peut-elle être déplacée ?', options: ['Oui, d\'une intersection', 'Non, jamais', 'Oui, en sautant une pierre'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'libertes-capture', level: 'debutant', duration: '20 min',
      title: 'Les libertés et la capture',
      summary: 'Compter les libertés, mettre en atari et capturer des pierres.',
      blocks: [
        { type: 'text', html: `
          <h3>Les libertés</h3>
          <p>Les <strong>libertés</strong> d'une pierre sont les intersections vides qui la touchent par une ligne (en haut, en bas, à gauche, à droite ; pas en diagonale). Au centre, une pierre a 4 libertés ; sur un bord 3 ; dans un coin seulement 2.</p>` },
        { type: 'goboard', size: 9, title: 'Les libertés (marquées d\'un triangle)', black: 'E5 B1 A9 J5',
          marks: [{ at: 'E6', t: 'tri' }, { at: 'E4', t: 'tri' }, { at: 'D5', t: 'tri' }, { at: 'F5', t: 'tri' }, { at: 'A1', t: 'tri' }, { at: 'C1', t: 'tri' }, { at: 'B2', t: 'tri' }, { at: 'A8', t: 'tri' }, { at: 'B9', t: 'tri' }, { at: 'J6', t: 'tri' }, { at: 'J4', t: 'tri' }, { at: 'H5', t: 'tri' }],
          caption: 'Au centre : 4 libertés. Sur un bord : 3. Dans un coin : 2. C\'est pourquoi les pierres du bord sont plus faciles à capturer.' },
        { type: 'text', html: `
          <h3>Les chaînes</h3>
          <p>Des pierres de même couleur reliées <strong>par des lignes</strong> forment une <strong>chaîne</strong> : elles partagent leurs libertés et vivent ou meurent ensemble. Deux pierres en diagonale ne sont pas reliées.</p>
          <h3>La capture</h3>
          <p>Quand une chaîne n'a plus <strong>aucune liberté</strong>, elle est capturée : on la retire du plateau, et chaque pierre retirée compte pour celui qui l'a capturée (selon les règles japonaises). Une chaîne qui n'a plus qu'<strong>une seule liberté</strong> est en <strong>atari</strong> : elle peut être capturée au coup suivant.</p>` },
        { type: 'goproblem', size: 9, title: 'Premier atari', black: 'D5 F5 E6', white: 'E5', target: 'E5', depth: 1,
          prompt: 'La pierre blanche marquée n\'a plus qu\'une liberté. Capture-la !', hint: 'Quelle intersection vide touche encore la pierre blanche ?', success: 'Capturée ! La pierre blanche n\'avait plus de liberté.' },
        { type: 'goproblem', size: 9, title: 'Capturer une chaîne', black: 'B1 C2 D2 E2', white: 'C1 D1 E1', target: 'C1', depth: 1,
          prompt: 'Les trois pierres blanches forment une chaîne. Capture-les en une fois.', hint: 'Compte les libertés de toute la chaîne, pas d\'une seule pierre.', success: 'Trois pierres d\'un coup ! Une chaîne partage ses libertés.' },
        { type: 'goproblem', size: 9, title: 'Pousser vers le bord', black: 'B2 C3 D3', white: 'C2 D2', target: 'C2', depth: 7,
          prompt: 'Les deux pierres blanches ont 3 libertés. Joue le coup qui les condamne : elles ne doivent plus pouvoir s\'échapper vers la droite.', hint: 'Bloque la seule sortie vers le large : Blanc sera coincé contre le bord.', success: 'Bien vu : bloquées contre le bord, les pierres blanches ne peuvent plus gagner de libertés.' },
        { type: 'quiz', questions: [
          { q: 'Combien de libertés a une pierre seule dans un coin ?', options: ['2', '3', '4'], answer: 0 },
          { q: 'Deux pierres noires en diagonale forment-elles une chaîne ?', options: ['Oui', 'Non'], answer: 1 },
          { q: 'Une chaîne en atari, c\'est…', options: ['Une chaîne avec une seule liberté', 'Une chaîne capturée', 'Une chaîne de trois pierres'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'regles-ko', level: 'debutant', duration: '15 min',
      title: 'Les coups interdits et le ko',
      summary: 'Le suicide, l\'exception de la capture, et la règle du ko qui empêche de répéter la position.',
      blocks: [
        { type: 'text', html: `
          <h3>Le suicide est interdit</h3>
          <p>On n'a pas le droit de poser une pierre là où elle (ou la chaîne qu'elle forme) n'aurait <strong>aucune liberté</strong>… <strong>sauf si ce coup capture</strong> des pierres adverses : la capture a lieu d'abord, ce qui libère des libertés.</p>` },
        { type: 'goboard', size: 9, title: 'Un point interdit pour Noir', white: 'A4 B4 B5 B6 A6',
          marks: [{ at: 'A5', t: 'x' }],
          caption: 'Une pierre noire en A5 n\'aurait aucune liberté et ne capturerait rien : c\'est interdit. Pour Blanc, A5 est un point de son propre territoire.' },
        { type: 'goproblem', size: 9, title: 'Un faux suicide', black: 'D1 F1', white: 'D2 E3 F2 E1', target: 'E1', depth: 1,
          prompt: 'La pierre blanche marquée est en atari. Le seul point pour la capturer est entouré de pierres blanches : peux-tu y jouer ?', hint: 'Un coup « sans libertés » est autorisé s\'il capture.', success: 'Exactement : le coup capture d\'abord la pierre blanche, et ta pierre récupère une liberté.' },
        { type: 'text', html: `
          <h3>Le ko</h3>
          <p>Dans certaines formes, deux joueurs pourraient se capturer une pierre chacun leur tour, à l'infini. La règle du <strong>ko</strong> l'interdit : <strong>on ne peut pas reprendre immédiatement</strong> une pierre qui vient de capturer une seule pierre si cela reproduit la position précédente. Il faut d'abord jouer ailleurs (une « menace de ko »), et l'adversaire peut alors choisir de terminer le ko.</p>` },
        { type: 'gosequence', size: 9, title: 'Un combat de ko', black: 'D4 E5 E3', white: 'F5 F3 G4 E4',
          moves: 'B:F4 W:C7 B:C6 W:E4',
          notes: ['Position de départ : la pierre blanche E4 n\'a plus qu\'une liberté (F4).', 'Noir capture en F4. Blanc ne peut pas reprendre tout de suite en E4 : ce serait le ko.', 'Blanc joue donc ailleurs : c\'est une menace (ici, contre les pierres noires du haut).', 'Noir répond à la menace au lieu de terminer le ko…', '…alors Blanc peut maintenant reprendre le ko en E4. La bataille continue !'],
          caption: 'Les combats de ko sont une partie passionnante du jeu : le vainqueur est souvent celui qui a le plus de menaces.' },
        { type: 'quiz', questions: [
          { q: 'Peut-on jouer sur un point sans liberté ?', options: ['Jamais', 'Seulement si le coup capture', 'Toujours'], answer: 1 },
          { q: 'Que dit la règle du ko ?', options: ['On ne peut pas reprendre immédiatement le ko', 'On ne peut jamais capturer une seule pierre', 'Le ko est gagné par Blanc'], answer: 0 },
          { q: 'Que faire avant de reprendre un ko ?', options: ['Jouer ailleurs (une menace)', 'Passer deux fois', 'Rien de spécial'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'partie-capture', level: 'debutant', duration: 'Libre',
      title: 'Ta première partie : le jeu de capture',
      summary: 'Le premier qui capture une pierre gagne : la meilleure façon de commencer.',
      blocks: [
        { type: 'text', html: `
          <p>Avant de jouer de vraies parties, les écoles de Go font jouer les débutants au <strong>jeu de capture</strong> (« atari go ») : <strong>le premier qui capture au moins une pierre gagne</strong>. Ça apprend en quelques parties à compter les libertés et à protéger ses pierres.</p>
          <h3>Conseils</h3>
          <ul>
            <li>Avant chaque coup, regarde si une de tes chaînes n'a plus que <strong>1 ou 2 libertés</strong>.</li>
            <li>Garde tes pierres <strong>reliées</strong> : une chaîne a plus de libertés que des pierres isolées.</li>
            <li>Mettre en atari n'est utile que si l'adversaire ne peut pas s'échapper. Pousse ses pierres <strong>vers le bord</strong>.</li>
          </ul>` },
        { type: 'goplay', mode: 'atari' },
        { type: 'quiz', questions: [
          { q: 'Dans le jeu de capture, qui gagne ?', options: ['Le premier qui capture', 'Celui qui a le plus de territoire', 'Celui qui passe en premier'], answer: 0 },
          { q: 'Pourquoi garder ses pierres reliées ?', options: ['Une chaîne partage ses libertés et en a davantage', 'C\'est obligatoire', 'Pour aller plus vite'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'vie-yeux', level: 'debutant', duration: '20 min',
      title: 'La vie et la mort : les deux yeux',
      summary: 'Pourquoi un groupe avec deux yeux ne peut jamais être capturé.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>œil</strong> est une intersection vide entièrement entourée par les pierres d'un même groupe. L'adversaire ne peut pas y jouer, sauf si ce coup capture (sinon c'est un suicide).</p>
          <ul>
            <li>Un groupe avec <strong>un seul œil</strong> peut être capturé : l'adversaire remplit les libertés extérieures, puis joue dans l'œil en capturant.</li>
            <li>Un groupe avec <strong>deux yeux séparés</strong> est <strong>vivant pour toujours</strong> : l'adversaire ne pourra jamais jouer dans aucun des deux, car chacun serait un suicide.</li>
          </ul>` },
        { type: 'goboard', size: 9, title: 'Un groupe vivant : deux yeux', black: 'A3 B3 C3 D3 E3 E2 E1 C2 C1 A2', white: 'A4 B4 C4 D4 E4 F4 F3 F2 F1',
          marks: [{ at: 'A1', t: 'circle', color: '#16a34a' }, { at: 'B1', t: 'circle', color: '#16a34a' }, { at: 'B2', t: 'circle', color: '#16a34a' }, { at: 'D1', t: 'circle', color: '#16a34a' }, { at: 'D2', t: 'circle', color: '#16a34a' }],
          caption: 'Le groupe noir a deux yeux séparés (à gauche et à droite de C1-C2). Même entouré, Blanc ne peut jamais le capturer.' },
        { type: 'text', html: `<h3>L'espace d'yeux</h3><p>Ce qui compte, c'est la forme de l'espace vide à l'intérieur du groupe. Avec trois points en ligne, le joueur qui joue <strong>au milieu</strong> décide de tout : Noir y fait deux yeux, ou Blanc y empêche les deux yeux. C'est le <strong>point vital</strong>.</p>` },
        { type: 'goproblem', size: 9, title: 'Faire deux yeux', toPlay: 'W', goal: 'live', black: 'A3 B3 C3 D3 E3 F3 F2 F1', white: 'A1 A2 B2 C2 D2 E2 E1', target: 'A1', region: 'B1 C1 D1', depth: 10,
          prompt: 'Le groupe blanc est entouré. Joue le coup qui lui donne deux yeux.', hint: 'Coupe l\'espace vide en deux parties séparées.', success: 'Deux yeux séparés : le groupe blanc est vivant pour toujours !' },
        { type: 'goproblem', size: 9, title: 'Empêcher les deux yeux', black: 'A3 B3 C3 D3 E3 F3 F2 F1', white: 'A1 A2 B2 C2 D2 E2 E1', target: 'A1', region: 'B1 C1 D1', depth: 10,
          prompt: 'Même position, mais c\'est Noir qui joue. Tue le groupe blanc.', hint: 'Le point vital est le même pour les deux joueurs.', success: 'Le groupe blanc ne peut plus faire deux yeux : il est mort.' },
        { type: 'callout', variant: 'key', title: 'À retenir', html: '<p>« Le point vital de mon adversaire est mon point vital. » Dans les combats de vie et de mort, le coup qui permet de vivre est presque toujours celui qui permet de tuer.</p>' },
        { type: 'quiz', questions: [
          { q: 'Combien d\'yeux faut-il pour qu\'un groupe soit vivant ?', options: ['1', '2', '3'], answer: 1 },
          { q: 'Pourquoi l\'adversaire ne peut-il pas jouer dans un œil ?', options: ['Ce serait un suicide (sauf s\'il capture)', 'C\'est réservé au propriétaire', 'Il peut, sans restriction'], answer: 0 },
          { q: 'Avec trois points vides en ligne, où est le point vital ?', options: ['Au milieu', 'À une extrémité', 'À l\'extérieur'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'compter', level: 'debutant', duration: '20 min',
      title: 'Finir la partie et compter les points',
      summary: 'Quand s\'arrêter, retirer les pierres mortes, compter et le komi.',
      blocks: [
        { type: 'text', html: `
          <h3>Quand la partie se termine-t-elle ?</h3>
          <p>Quand toutes les frontières entre les territoires sont fermées, il n'y a plus de coup utile : les joueurs <strong>passent</strong>. Les pierres qui ne peuvent pas éviter la capture (les <strong>pierres mortes</strong>) sont retirées sans avoir à les capturer réellement.</p>
          <h3>Deux façons de compter (presque toujours le même résultat)</h3>
          <ul>
            <li><strong>Règles chinoises (par zone)</strong> : chaque joueur compte ses pierres vivantes + les intersections vides qu'il entoure.</li>
            <li><strong>Règles japonaises (par territoire)</strong> : chaque joueur compte les intersections vides qu'il entoure + les pierres qu'il a capturées (y compris les pierres mortes).</li>
          </ul>
          <h3>Le komi</h3>
          <p>Commencer donne un avantage à Noir. Pour compenser, Blanc reçoit des points en plus : le <strong>komi</strong>, en général <strong>6,5 points</strong> (règles japonaises) ou <strong>7,5</strong> (règles chinoises). Le demi-point évite les égalités.</p>` },
        { type: 'goboard', size: 9, title: 'Une partie terminée, comptée par zone', showScore: true, komi: 7.5,
          black: 'F9 F8 H8 E7 F7 E6 E5 D4 E4 D3 D2 D1', white: 'G9 G8 B7 G7 F6 G6 F5 F4 E3 F3 H3 E2 E1', dead: 'H8 B7',
          caption: 'Les pierres transparentes (B7 et H8) sont mortes : elles sont dans le territoire adverse et ne peuvent pas vivre. Les petits carrés montrent à qui appartient chaque intersection. Malgré le komi, Noir gagne de justesse.' },
        { type: 'text', html: `<h3>À vous de jouer</h3><p>Joue une partie complète à deux sur le même écran (ou seul, pour tester des idées). Quand les deux joueurs ont passé, clique sur les groupes morts puis sur « Compter les points ».</p>` },
        { type: 'goplay', mode: 'libre' },
        { type: 'quiz', questions: [
          { q: 'À quoi sert le komi ?', options: ['À compenser l\'avantage de Noir qui commence', 'À punir les fautes', 'À compter les captures'], answer: 0 },
          { q: 'Que fait-on des pierres mortes en fin de partie ?', options: ['On les retire et elles comptent pour l\'adversaire', 'On les laisse sur le plateau sans effet', 'On rejoue la partie'], answer: 0 },
          { q: 'Pourquoi le komi a-t-il souvent un demi-point ?', options: ['Pour éviter les égalités', 'Par tradition sans raison', 'Pour avantager Noir'], answer: 0 }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'echelle-filet', level: 'intermediaire', duration: '25 min',
      title: 'L\'échelle et le filet',
      summary: 'Les deux techniques de capture les plus importantes.',
      blocks: [
        { type: 'text', html: `
          <h3>L'échelle (shicho)</h3>
          <p>L'<strong>échelle</strong> est une suite d'ataris en zigzag : à chaque coup, la chaîne poursuivie ne gagne qu'une liberté, et finit par buter sur le bord.</p>` },
        { type: 'gosequence', size: 9, title: 'Une échelle complète', black: 'E6 F5 D4', white: 'E5',
          moves: 'B:E4 W:D5 B:C5 W:D6 B:D7 W:C6 B:B6 W:C7 B:C8 W:B7 B:A7 W:B8 B:A8 W:B9 B:C9',
          notes: { 0: 'La pierre blanche E5 a deux libertés (D5 et E4).', 1: 'Noir met en atari. Blanc s\'échappe en D5…', 15: 'Arrivée au bord, la chaîne blanche n\'a plus qu\'une liberté (A9) : elle est perdue.' },
          caption: 'Avance coup par coup : la chaîne blanche avance en diagonale sans jamais dépasser deux libertés.' },
        { type: 'callout', variant: 'warn', title: 'Le casse-échelle', html: '<p>Si une pierre blanche se trouve sur le chemin de l\'échelle, la chaîne blanche la rejoint et gagne des libertés : l\'échelle échoue, et Noir se retrouve avec de nombreux points faibles. <strong>Avant de lancer une échelle, suis-la des yeux jusqu\'au bout !</strong></p>' },
        { type: 'goproblem', size: 9, title: 'Choisir le bon côté', black: 'E6 F5 D4', white: 'E5 G3', target: 'E5', region: 'libs', depth: 17,
          prompt: 'Capture la pierre blanche marquée par une échelle. Attention à la pierre blanche en G3 !', hint: 'Une des deux directions mène à G3 : choisis l\'autre.', success: 'L\'échelle part dans la bonne direction, loin de la pierre G3 : Blanc est capturé.' },
        { type: 'text', html: `
          <h3>Le filet (geta)</h3>
          <p>Quand l'échelle ne marche pas, le <strong>filet</strong> est souvent la solution : au lieu de mettre en atari, on joue un coup <strong>en diagonale</strong> qui ferme les sorties. Chaque tentative d'évasion se heurte alors à une impasse.</p>` },
        { type: 'goproblem', size: 9, title: 'Le filet', black: 'D5 E4 D6 F4', white: 'E5 G7', target: 'E5', depth: 11,
          prompt: 'L\'échelle ne marche pas ici (la pierre G7 la casse). Capture quand même la pierre marquée.', hint: 'Ne mets pas en atari : joue en diagonale, à un pas de la pierre blanche.', success: 'Le filet ! Où que Blanc aille, il reste pris.' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qui fait échouer une échelle ?', options: ['Une pierre adverse sur son chemin', 'Le bord du plateau', 'Le komi'], answer: 0 },
          { q: 'Le filet consiste à…', options: ['Jouer en diagonale pour fermer les sorties', 'Mettre en atari plusieurs fois', 'Passer son tour'], answer: 0 },
          { q: 'Que faire avant de lancer une échelle ?', options: ['La lire jusqu\'au bout', 'Rien, elle marche toujours', 'Jouer au centre'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'formes-vitales', level: 'intermediaire', duration: '25 min',
      title: 'Les formes vitales',
      summary: 'Les espaces d\'yeux à connaître : quels groupes vivent, lesquels meurent, et où jouer.',
      blocks: [
        { type: 'text', html: `<p>Un groupe entouré vit ou meurt selon la <strong>forme</strong> de son espace intérieur. Les joueurs forts reconnaissent ces formes instantanément :</p>` },
        { type: 'table', headers: ['Espace d\'yeux', 'Résultat', 'Point vital'], rows: [
          ['2 points', 'Mort (un seul œil possible)', '–'],
          ['3 points (en ligne ou coudé)', 'Vivant si le défenseur joue le point vital, mort si l\'attaquant y joue', 'Le point du milieu'],
          ['4 points en ligne', 'Vivant (deux points vitaux : si l\'un est pris, on joue l\'autre)', '–'],
          ['4 points en carré', 'Mort, quoi qu\'on fasse', '–'],
          ['4 points en T (pyramide)', 'Dépend de qui joue au centre', 'Le centre du T'],
          ['5 points en forme de « bouchon »', 'Dépend de qui joue le point vital', 'Le point central du bloc'],
          ['6 points en rectangle (2×3)', 'Vivant (si les liens extérieurs sont solides)', '–']
        ] },
        { type: 'goproblem', size: 9, title: 'Trois points coudés (attaque)', black: 'A4 B4 C4 C3 D3 D2 D1', white: 'A3 B3 B2 C2 C1', target: 'A3', region: 'A1 A2 B1', depth: 10,
          prompt: 'L\'espace blanc forme un coude de trois points dans le coin. Tue le groupe.', hint: 'Le point du milieu du coude est… dans le coin.', success: 'Le groupe blanc ne peut plus faire deux yeux.' },
        { type: 'goproblem', size: 9, title: 'Trois points coudés (défense)', toPlay: 'W', goal: 'live', black: 'A4 B4 C4 C3 D3 D2 D1', white: 'A3 B3 B2 C2 C1', target: 'A3', region: 'A1 A2 B1', depth: 10,
          prompt: 'Même forme, mais c\'est Blanc qui joue. Fais vivre le groupe.', hint: 'Le point vital de l\'adversaire est le tien.', success: 'Deux yeux : le groupe est vivant.' },
        { type: 'goproblem', size: 9, title: 'La pyramide (attaque)', black: 'A3 B4 C4 D4 E3 F2 F1', white: 'A1 A2 B2 B3 C3 D3 D2 E2 E1', target: 'A1', region: 'B1 C1 D1 C2', depth: 18,
          prompt: 'L\'espace blanc a quatre points en forme de T. Tue le groupe.', hint: 'Cherche le point qui touche les trois autres.', success: 'Au centre de la pyramide, tu empêches tout second œil.' },
        { type: 'goproblem', size: 9, title: 'La pyramide (défense)', toPlay: 'W', goal: 'live', black: 'A3 B4 C4 D4 E3 F2 F1', white: 'A1 A2 B2 B3 C3 D3 D2 E2 E1', target: 'A1', region: 'B1 C1 D1 C2', depth: 18,
          prompt: 'C\'est Blanc qui joue : fais vivre le groupe.', hint: 'Même point vital qu\'en attaque.', success: 'Trois yeux possibles, deux suffisent : vivant !' },
        { type: 'quiz', questions: [
          { q: 'Un espace de 4 points en carré est…', options: ['Toujours mort', 'Toujours vivant', 'Vivant si on joue au centre'], answer: 0 },
          { q: 'Un espace de 4 points en ligne est…', options: ['Vivant', 'Mort', 'Un ko'], answer: 0 },
          { q: 'Dans une pyramide de 4 points, le point vital est…', options: ['Le centre du T', 'Une extrémité', 'Hors de l\'espace'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'connexions', level: 'intermediaire', duration: '15 min',
      title: 'Connecter et couper',
      summary: 'Les formes solides, les points de coupe et les connexions sûres.',
      blocks: [
        { type: 'text', html: `<p>Des pierres séparées sont faibles ; des pierres reliées sont fortes. Mais relier chaque pierre directement est trop lent : les bons joueurs utilisent des <strong>connexions</strong> qui ne peuvent pas être coupées, même si elles ne sont pas encore « collées ».</p>` },
        { type: 'goboard', size: 9, title: 'Le bambou (connexion indestructible)', black: 'C3 C4 E3 E4', marks: [{ at: 'D3', label: 'a' }, { at: 'D4', label: 'b' }],
          caption: 'Si Blanc joue en a, Noir connecte en b, et inversement : ces deux points sont « miai » (équivalents). Le bambou ne peut pas être coupé.' },
        { type: 'goboard', size: 9, title: 'La bouche du tigre (connexion pendante)', black: 'C3 E3 D4', marks: [{ at: 'D3', label: 'a' }],
          caption: 'Si Blanc joue en a, sa pierre est immédiatement en atari et sera capturée. Cette forme protège le point a tout en étant plus rapide qu\'une connexion directe.' },
        { type: 'goboard', size: 9, title: 'Le point de coupe', black: 'D4 E5', white: 'F4 C5', marks: [{ at: 'D5', t: 'x' }, { at: 'E4', t: 'x' }],
          caption: 'Deux pierres en diagonale (D4 et E5) peuvent être coupées en D5 ou en E4… mais pas aux deux à la fois : si Blanc joue l\'un, Noir connecte par l\'autre. Une diagonale est donc solide, sauf si l\'adversaire a déjà une pierre sur l\'un des deux points.' },
        { type: 'goboard', size: 9, title: 'La coupe en croix', black: 'D4 E5', white: 'D5 E4',
          caption: 'Quand chaque joueur occupe une diagonale, les quatre pierres sont séparées : c\'est la coupe en croix, un combat où il faut rendre ses pierres fortes avant l\'adversaire. Un proverbe dit : « Face à une coupe en croix, prolonge. »' },
        { type: 'quiz', questions: [
          { q: 'Pourquoi le bambou est-il incoupable ?', options: ['Il a deux points de connexion équivalents', 'Il touche le bord', 'Il a beaucoup de libertés'], answer: 0 },
          { q: 'Que se passe-t-il si l\'adversaire joue dans la bouche du tigre ?', options: ['Sa pierre est en atari', 'Il coupe le groupe', 'Rien'], answer: 0 },
          { q: 'Deux pierres en diagonale (sans pierre adverse autour) sont…', options: ['Pratiquement connectées', 'Déjà capturées', 'Impossibles à relier'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'ouverture', level: 'intermediaire', duration: '20 min',
      title: 'L\'ouverture (fuseki)',
      summary: 'Coins, bords, puis centre : comment commencer une partie sur 19×19.',
      blocks: [
        { type: 'text', html: `
          <p>Au début de la partie, le plateau est vide et chaque coup compte. Le principe fondamental : <strong>les coins d'abord, puis les bords, puis le centre</strong>.</p>
          <p>Pourquoi ? Pour entourer un territoire, il faut des « murs ». Dans un coin, deux bords du plateau font déjà une partie du travail ; sur un bord, un seul ; au centre, aucun. Le même nombre de pierres y entoure donc beaucoup plus de points.</p>` },
        { type: 'goboard', size: 19, title: 'Les points d\'ouverture dans les coins',
          marks: [{ at: 'R17', label: 'a' }, { at: 'Q16', label: 'b' }, { at: 'R16', label: 'c' }, { at: 'Q17', label: 'c' }, { at: 'Q15', label: 'd' }, { at: 'R15', label: 'e' }, { at: 'P17', label: 'd' }, { at: 'Q18', label: 'e' }],
          caption: 'a : le 3-3 (territoire sûr, peu d\'influence). b : le 4-4 ou hoshi (équilibré, rapide). c : le 3-4 (le plus classique). d : le 4-5 et e : le 3-5 (plus orientés vers le bord et le centre).' },
        { type: 'gosequence', size: 19, title: 'Un début de partie typique',
          moves: 'B:Q16 W:D4 B:Q3 W:D16 B:R5 W:R14',
          notes: ['Plateau vide.', '1 : Noir occupe un coin (4-4).', '2 : Blanc prend un autre coin.', '3 : Noir prend un troisième coin (3-4).', '4 : Blanc prend le dernier coin libre.', '5 : Noir ferme son coin (« shimari ») : ce coin devient difficile à attaquer.', '6 : Blanc s\'approche du coin noir non fermé (« kakari ») pour l\'empêcher d\'être fermé à son tour.'] },
        { type: 'text', html: `
          <h3>Les principes de l'ouverture</h3>
          <ul>
            <li><strong>Ne joue pas trop près des pierres fortes</strong>, ni les tiennes (lent) ni celles de l'adversaire (elles te feraient mal).</li>
            <li><strong>Prolonge le long des bords</strong> depuis tes coins : un écart de 2 à 4 intersections entre deux pierres sur la 3e ligne est solide.</li>
            <li><strong>La 3e ligne</strong> sert à prendre du territoire, <strong>la 4e</strong> à construire de l'influence vers le centre. Évite la 1re et la 2e ligne en début de partie : trop petit.</li>
            <li>Joue les <strong>grands points</strong> (les zones encore vides) tant qu'aucun combat urgent n'existe.</li>
          </ul>` },
        { type: 'quiz', questions: [
          { q: 'Dans quel ordre occupe-t-on le plateau ?', options: ['Coins, bords, centre', 'Centre, bords, coins', 'Bords, centre, coins'], answer: 0 },
          { q: 'Pourquoi les coins sont-ils les plus intéressants ?', options: ['Les bords aident à entourer le territoire', 'Les pierres y sont plus fortes au combat', 'C\'est une règle'], answer: 0 },
          { q: 'Qu\'est-ce qu\'un shimari ?', options: ['Une fermeture de coin', 'Une capture', 'Un ko'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'sente-yose', level: 'intermediaire', duration: '15 min',
      title: 'Sente, gote et fin de partie',
      summary: 'Garder l\'initiative, et jouer les coups de fin de partie dans le bon ordre.',
      blocks: [
        { type: 'text', html: `
          <h3>Sente et gote</h3>
          <ul>
            <li>Un coup est <strong>sente</strong> si l'adversaire doit y répondre (sinon il perd beaucoup) : tu gardes l'initiative et tu rejoues ensuite où tu veux.</li>
            <li>Un coup est <strong>gote</strong> si l'adversaire peut l'ignorer : tu perds l'initiative.</li>
          </ul>
          <p>À valeur égale, un coup sente vaut presque le double d'un coup gote : il rapporte des points <em>et</em> te laisse jouer le coup suivant.</p>
          <h3>La fin de partie (yose)</h3>
          <p>Quand les grandes zones sont décidées, on ferme les frontières. L'ordre compte énormément :</p>
          <ol>
            <li>Les coups <strong>sente des deux côtés</strong> (sente pour celui qui les joue, et sente aussi si l'autre les joue) : priorité absolue.</li>
            <li>Les coups <strong>sente pour toi</strong> (et gote pour l'adversaire).</li>
            <li>Les coups <strong>gote</strong>, du plus gros au plus petit.</li>
          </ol>
          <p>Une partie entre joueurs de même niveau se joue souvent à quelques points : une bonne fin de partie fait gagner beaucoup de parties.</p>` },
        { type: 'callout', variant: 'tip', title: 'Les coups qui finissent la partie', html: '<p>Les derniers coups (les « dame ») ne rapportent rien en règles japonaises mais valent 1 point en règles chinoises. Dans le doute, remplis-les avant de passer : ils ne coûtent jamais rien… sauf si tu remplis une liberté de ton propre groupe !</p>' },
        { type: 'quiz', questions: [
          { q: 'Un coup sente, c\'est…', options: ['Un coup auquel l\'adversaire doit répondre', 'Un coup qui termine la partie', 'Un coup interdit'], answer: 0 },
          { q: 'Quels coups de fin de partie jouer en premier ?', options: ['Les sente des deux côtés', 'Les plus petits gote', 'Les dame'], answer: 0 },
          { q: 'Pourquoi un coup sente vaut-il plus qu\'un gote de même taille ?', options: ['Il garde l\'initiative', 'Il capture toujours', 'Il est plus près du centre'], answer: 0 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'coins', level: 'avance', duration: '20 min',
      title: 'Les coins : fermer, approcher, envahir',
      summary: 'Les idées derrière les séquences de coin (joseki).',
      blocks: [
        { type: 'text', html: `
          <p>Les <strong>joseki</strong> sont des séquences standard dans les coins, considérées comme équilibrées pour les deux joueurs. Il en existe des milliers ; inutile de les apprendre par cœur au début. Il vaut mieux comprendre <strong>les trois situations de base</strong> :</p>
          <ul>
            <li><strong>La fermeture (shimari)</strong> : deux pierres de la même couleur dans un coin, qui sécurisent le territoire.</li>
            <li><strong>L'approche (kakari)</strong> : une pierre adverse posée près d'une pierre de coin seule, pour partager le coin.</li>
            <li><strong>L'invasion</strong> : jouer directement au 3-3 sous une pierre au 4-4, pour vivre dans le coin et voler le territoire.</li>
          </ul>` },
        { type: 'goboard', size: 19, title: 'Fermetures et approches', black: 'Q16 R14 C16 D3', white: 'E17 C5',
          marks: [{ at: 'R14', t: 'tri' }, { at: 'E17', t: 'circle' }, { at: 'C5', t: 'circle' }],
          caption: 'En haut à droite, Noir a fermé son coin (le triangle). En haut à gauche et en bas à gauche, Blanc s\'approche (les cercles) des pierres noires de coin.' },
        { type: 'goboard', size: 19, title: 'L\'invasion au 3-3', black: 'Q16 Q10 K16', white: 'R17', marks: [{ at: 'R17', t: 'circle' }],
          caption: 'Noir a construit autour de son 4-4, mais le coin reste ouvert : Blanc envahit au 3-3. Blanc vivra petit dans le coin, Noir obtiendra un mur puissant vers l\'extérieur. Depuis les intelligences artificielles, cette invasion est jouée beaucoup plus tôt qu\'avant.' },
        { type: 'callout', variant: 'key', title: 'Comment choisir', html: '<p>Un joseki n\'est « bon » que s\'il s\'accorde avec le reste du plateau. Avant de choisir une séquence, demande-toi : de quel côté mon mur sera-t-il utile ? Où mon territoire pourra-t-il s\'étendre ? Le même joseki peut être excellent dans une partie et mauvais dans une autre.</p>' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un kakari ?', options: ['Une approche d\'une pierre de coin adverse', 'Une fermeture de coin', 'Une capture'], answer: 0 },
          { q: 'Que gagne le défenseur quand l\'adversaire envahit au 3-3 ?', options: ['Un mur puissant vers l\'extérieur', 'Le coin entier', 'Rien'], answer: 0 },
          { q: 'Un joseki est…', options: ['Une séquence de coin équilibrée', 'Une règle obligatoire', 'Une erreur classique'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'influence-territoire', level: 'avance', duration: '20 min',
      title: 'Influence et territoire',
      summary: 'Construire un moyo, attaquer les groupes faibles et utiliser son épaisseur.',
      blocks: [
        { type: 'text', html: `
          <p>Il y a deux grandes manières de jouer :</p>
          <ul>
            <li><strong>Le territoire</strong> : prendre des points sûrs, souvent sur la 3e ligne et dans les coins. Solide, mais peut devenir trop petit.</li>
            <li><strong>L'influence</strong> (ou épaisseur) : construire des murs tournés vers le centre. Les points ne sont pas encore acquis, mais ces murs servent à attaquer et à former une grande zone, le <strong>moyo</strong>.</li>
          </ul>
          <p>Un bon joueur équilibre les deux, en fonction de la position.</p>` },
        { type: 'goboard', size: 19, title: 'Un moyo noir', black: 'Q16 Q10 Q4 K16 K4 D16', white: 'D4 C10 R3',
          caption: 'Noir a construit une immense zone sur la droite (le moyo). Blanc doit y entrer rapidement, sinon cette zone deviendra du territoire. Mais toute pierre qui entre sera attaquée.' },
        { type: 'text', html: `
          <h3>Comment utiliser l'influence</h3>
          <ul>
            <li><strong>N'utilise pas tes murs pour faire du territoire juste à côté</strong> : c'est petit. Sers-t'en pour <strong>attaquer</strong>.</li>
            <li><strong>Attaque en poussant les groupes faibles vers tes murs</strong>, pas en essayant de les tuer à tout prix : en se défendant, l'adversaire te donne des points ailleurs.</li>
            <li><strong>Ne joue pas près de l'épaisseur de l'adversaire</strong> : tes pierres y seront faibles.</li>
          </ul>
          <h3>Réduire ou envahir ?</h3>
          <p>Face à un moyo, on peut <strong>envahir</strong> (entrer au fond pour y vivre, risqué) ou <strong>réduire</strong> (rester à la frontière, souvent à la 4e/5e ligne, pour limiter sa taille). Plus le moyo est grand, plus l'invasion est justifiée.</p>` },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un moyo ?', options: ['Une grande zone pas encore fermée', 'Un groupe mort', 'Une technique de capture'], answer: 0 },
          { q: 'À quoi sert surtout un mur épais ?', options: ['À attaquer', 'À faire du territoire juste à côté', 'À passer'], answer: 0 },
          { q: 'Face à un moyo adverse modeste, on préfère souvent…', options: ['Réduire depuis l\'extérieur', 'Envahir au fond à tout prix', 'L\'ignorer complètement'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'techniques', level: 'avance', duration: '20 min',
      title: 'Techniques de capture avancées',
      summary: 'Le sacrifice en retour (snapback), le manque de libertés et la pierre jetée.',
      blocks: [
        { type: 'text', html: `<h3>Le snapback (capture en retour)</h3><p>On sacrifie une pierre à l'intérieur de la forme adverse. L'adversaire la capture… mais en le faisant, il réduit son groupe à une seule liberté, et on reprend aussitôt <strong>tout le groupe</strong>.</p>` },
        { type: 'gosequence', size: 9, title: 'Un snapback', black: 'A1 A2 A3 B3 C3 D3 E2 E1', white: 'B1 B2 C2 D2',
          moves: 'B:C1 W:D1 B:C1',
          notes: ['Le groupe blanc a deux libertés : C1 et D1.', 'Noir joue en C1 : sa pierre est en atari, c\'est un sacrifice.', 'Blanc capture en D1… mais son groupe n\'a plus qu\'une liberté : C1, l\'endroit où se trouvait la pierre capturée.', 'Noir rejoue en C1 et capture cinq pierres d\'un coup. Ce n\'est pas un ko : on capture plusieurs pierres.'] },
        { type: 'text', html: `
          <h3>Le manque de libertés</h3>
          <p>Beaucoup de groupes meurent parce qu'ils <strong>ne peuvent pas se connecter</strong> : chaque tentative de connexion mettrait le groupe en atari. Avant de couper ou de mettre en atari, compte les libertés <strong>après</strong> la connexion de l'adversaire.</p>
          <h3>La pierre jetée</h3>
          <p>Jouer une pierre <strong>qui sera capturée</strong> à l'intérieur de la forme adverse peut détruire un œil (le transformer en « faux œil ») ou réduire les libertés de l'adversaire. Ce sacrifice ne coûte qu'une pierre et gagne souvent un groupe entier.</p>
          <h3>Le combat de libertés (semeai)</h3>
          <p>Quand deux groupes sans yeux s'entourent mutuellement, c'est une course : celui qui a le plus de libertés gagne. Compte les libertés <strong>extérieures</strong> de chacun, et réduis d'abord celles de l'adversaire de l'extérieur. Si aucun des deux ne peut attaquer sans se mettre lui-même en atari, c'est un <strong>seki</strong> : les deux groupes vivent sans territoire.</p>` },
        { type: 'quiz', questions: [
          { q: 'Dans un snapback, on…', options: ['Sacrifie une pierre puis reprend tout le groupe', 'Fait une échelle', 'Gagne un ko'], answer: 0 },
          { q: 'Dans un combat de libertés, qui gagne ?', options: ['Le groupe qui a le plus de libertés', 'Le plus gros groupe', 'Le groupe noir'], answer: 0 },
          { q: 'Qu\'est-ce qu\'un seki ?', options: ['Deux groupes qui vivent sans pouvoir s\'attaquer', 'Une capture en échelle', 'Un ko géant'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'niveaux-handicap', level: 'avance', duration: '10 min',
      title: 'Les niveaux et le handicap',
      summary: 'Kyu, dan, professionnels, et comment jouer à forces inégales.',
      blocks: [
        { type: 'table', headers: ['Niveau', 'Correspond à'], rows: [
          ['30 à 20 kyu', 'Débutant : connaît les règles.'],
          ['19 à 10 kyu', 'Joueur de club débutant : comprend les bases tactiques.'],
          ['9 à 1 kyu', 'Joueur intermédiaire à confirmé.'],
          ['1 à 7 dan (amateur)', 'Joueur fort : les meilleurs amateurs.'],
          ['1 à 9 dan pro', 'Joueurs professionnels (Asie surtout).']
        ] },
        { type: 'text', html: `
          <p>On progresse en descendant les <strong>kyu</strong> (de 30 vers 1), puis en montant les <strong>dan</strong>. L'écart de niveau correspond à peu près au nombre de pierres de handicap nécessaires pour une partie équilibrée.</p>
          <h3>Le handicap</h3>
          <p>Au Go, deux joueurs de forces différentes peuvent avoir une partie passionnante : le plus faible joue Noir et pose <strong>plusieurs pierres d'avance</strong> sur les points marqués du plateau avant que Blanc ne commence. Sans komi, ou presque.</p>` },
        { type: 'goboard', size: 19, title: 'Une partie à 4 pierres de handicap', black: 'D4 Q4 D16 Q16',
          caption: 'Avec 4 pierres de handicap, Noir occupe les quatre coins avant que Blanc ne joue. Plus l\'écart est grand, plus il y a de pierres (jusqu\'à 9).' },
        { type: 'quiz', questions: [
          { q: 'Quel joueur est le plus fort ?', options: ['10 kyu', '2 kyu', '15 kyu'], answer: 1 },
          { q: 'Que fait le joueur le plus faible dans une partie à handicap ?', options: ['Il pose des pierres d\'avance', 'Il joue Blanc', 'Il a plus de temps'], answer: 0 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'strategie', level: 'expert', duration: '20 min',
      title: 'Les grands principes stratégiques',
      summary: 'Miai, aji, direction du jeu, efficacité : penser comme un joueur fort.',
      blocks: [
        { type: 'text', html: `
          <h3>Miai</h3>
          <p>Deux points sont <strong>miai</strong> quand ils sont équivalents : si l'adversaire prend l'un, tu prends l'autre. Inutile de jouer l'un d'eux tant que l'adversaire ne t'y force pas. Reconnaître les miai permet de jouer ailleurs, là où ça compte.</p>
          <h3>Aji (le « goût » d'une position)</h3>
          <p>L'<strong>aji</strong> désigne les possibilités latentes : une pierre morte qui peut encore servir, un point de coupe, une faiblesse. Les joueurs forts <strong>gardent l'aji</strong> de l'adversaire en réserve au lieu de l'utiliser trop tôt (ce qui le ferait disparaître).</p>
          <h3>La direction du jeu</h3>
          <p>Un coup peut être localement bon et globalement faux. Avant de jouer, regarde <strong>le plateau entier</strong> : où sont les groupes faibles ? Quel côté est le plus grand ? Pousser l'adversaire vers ta zone forte, et étendre ta zone dans le sens qui grandit le plus.</p>
          <h3>L'efficacité (tewari)</h3>
          <p>Compare le travail de chaque pierre : une pierre qui ne sert à rien est un coup perdu. Les joueurs forts évitent les coups « lourds » (qui accumulent des pierres sans but) et cherchent les coups <strong>légers</strong>, souples, qui peuvent être sacrifiés.</p>` },
        { type: 'callout', variant: 'key', title: 'Proverbes du Go', html: '<ul><li>« Ton adversaire est ton professeur. »</li><li>« Joue là où l\'adversaire veut jouer. »</li><li>« Ne fais pas de territoire près de ton mur. »</li><li>« Pierres légères, pierres libres : sacrifie les petites pour sauver les grandes. »</li><li>« Celui qui joue sans lire perd. »</li></ul>' },
        { type: 'quiz', questions: [
          { q: 'Deux points miai sont…', options: ['Équivalents : si l\'un est pris, on prend l\'autre', 'Deux points de coupe', 'Deux yeux'], answer: 0 },
          { q: 'L\'aji, c\'est…', options: ['Le potentiel latent d\'une position', 'Une technique de comptage', 'Une ouverture'], answer: 0 },
          { q: 'Un coup « lourd »…', options: ['Accumule des pierres sans but', 'Capture beaucoup de pierres', 'Est toujours le meilleur'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'ia-go', level: 'expert', duration: '10 min',
      title: 'Le Go et l\'intelligence artificielle',
      summary: 'AlphaGo, le coup 37 et comment l\'IA a transformé le jeu.',
      blocks: [
        { type: 'text', html: `
          <p>Pendant des décennies, le Go a résisté aux ordinateurs : le nombre de parties possibles est astronomique, bien plus grand qu'aux échecs, et il est difficile de dire qui mène dans une position. Les meilleurs programmes jouaient au niveau d'un bon amateur.</p>
          <h3>AlphaGo</h3>
          <ul>
            <li><strong>Octobre 2015</strong> : AlphaGo, de DeepMind, bat 5-0 le champion d'Europe Fan Hui. C'est la première fois qu'un programme bat un professionnel sans handicap.</li>
            <li><strong>Mars 2016</strong> : AlphaGo bat <strong>Lee Sedol</strong>, l'un des meilleurs joueurs du monde, <strong>4 victoires à 1</strong> à Séoul. Le <strong>coup 37</strong> de la 2e partie, joué sur la 5e ligne, surprend tous les experts ; dans la 4e partie, Lee Sedol gagne grâce à son célèbre <strong>coup 78</strong>.</li>
            <li><strong>Mai 2017</strong> : AlphaGo bat 3-0 le numéro 1 mondial Ke Jie.</li>
            <li>Ensuite, <strong>AlphaGo Zero</strong> apprend en jouant uniquement contre lui-même, sans aucune partie humaine, et dépasse toutes les versions précédentes.</li>
          </ul>
          <h3>Ce que l'IA a changé</h3>
          <ul>
            <li>Des coups autrefois jugés mauvais sont devenus standard : <strong>l'invasion au 3-3 très tôt</strong>, les contacts rapides avec les pierres adverses.</li>
            <li>Les joueurs étudient désormais avec des programmes gratuits (comme <strong>KataGo</strong>) qui évaluent chaque coup en pourcentage de chances de gain.</li>
            <li>Le jeu humain reste vivant : les tournois, les clubs et les parties en ligne n'ont jamais été aussi populaires.</li>
          </ul>` },
        { type: 'callout', variant: 'tip', title: 'Utiliser l\'IA intelligemment', html: '<p>Analyse tes parties avec une IA <strong>après</strong> les avoir revues toi-même. Concentre-toi sur les gros écarts (les coups qui font chuter fortement tes chances de gain), pas sur chaque petite différence : un coup proposé par l\'IA n\'est utile que si tu en comprends la raison.</p>' },
        { type: 'quiz', questions: [
          { q: 'Contre qui AlphaGo a-t-il gagné 4-1 en 2016 ?', options: ['Lee Sedol', 'Ke Jie', 'Fan Hui'], answer: 0 },
          { q: 'Comment AlphaGo Zero a-t-il appris ?', options: ['En jouant contre lui-même', 'En lisant des livres', 'Avec des professeurs humains'], answer: 0 },
          { q: 'Quelle idée d\'ouverture l\'IA a-t-elle popularisée ?', options: ['L\'invasion au 3-3 très tôt', 'Jouer d\'abord au centre', 'Ne jamais jouer dans les coins'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'progresser', level: 'expert', duration: '10 min',
      title: 'Comment progresser',
      summary: 'Problèmes quotidiens, parties commentées, où jouer et étudier.',
      blocks: [
        { type: 'text', html: `
          <h3>Le programme d'entraînement</h3>
          <ol>
            <li><strong>Des problèmes (tsumego) tous les jours</strong> : 10 à 20 problèmes faciles plutôt qu'un seul difficile. Résous-les de tête, sans poser les pierres, puis vérifie.</li>
            <li><strong>Des parties complètes</strong>, de préférence en 9×9 et 13×13 au début, puis en 19×19. Joue lentement : les parties éclair apprennent peu.</li>
            <li><strong>Revois tes parties</strong>, surtout tes défaites. Cherche les 2 ou 3 moments où la partie a basculé.</li>
            <li><strong>Regarde des parties de professionnels</strong> commentées, en devinant le coup suivant.</li>
          </ol>
          <h3>Où jouer ?</h3>
          <ul>
            <li><strong>En ligne</strong> : OGS (online-go.com), KGS ou Fox Weiqi, avec des joueurs de tous niveaux à toute heure.</li>
            <li><strong>En club</strong> : la Fédération française de go recense les clubs en France ; rien ne remplace une partie en face à face et les conseils d'un joueur plus fort.</li>
            <li><strong>Sur ce site</strong> : refais les problèmes des leçons précédentes jusqu'à les trouver instantanément.</li>
          </ul>` },
        { type: 'callout', variant: 'key', title: 'Le conseil le plus important', html: '<p>« Perds tes 50 premières parties le plus vite possible. » Ne crains pas la défaite : chaque partie perdue t\'apprend quelque chose. Joue beaucoup, regarde ce qui s\'est passé, et recommence.</p>' },
        { type: 'goproblem', size: 9, title: 'Révision : l\'échelle', black: 'E6 F5 D4', white: 'E5 G3', target: 'E5', region: 'libs', depth: 17, prompt: 'Un dernier problème pour la route : capture la pierre marquée.', hint: 'Lis l\'échelle jusqu\'au bout dans les deux directions.', success: 'Parfait ! Tu as lu l\'échelle correctement.' },
        { type: 'quiz', questions: [
          { q: 'Quel est le meilleur rythme pour les problèmes ?', options: ['Beaucoup de problèmes faciles chaque jour', 'Un problème très difficile par mois', 'Jamais de problèmes'], answer: 0 },
          { q: 'Quelles parties faut-il revoir en priorité ?', options: ['Ses défaites', 'Uniquement ses victoires', 'Aucune'], answer: 0 }
        ] }
      ]
    }
  ]
});

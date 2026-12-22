/* Parcours : Piano — de la première note au jeu à deux mains, à l'accompagnement et au blues */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'piano',
  title: 'Piano',
  icon: '🎹',
  color: '#4cc9f0',
  tagline: 'Poser les mains, jouer tes premiers morceaux, puis accompagner et improviser.',
  description: 'Un parcours en 4 niveaux pour jouer du piano, même sans savoir lire la musique au départ : position des mains, doigtés, lecture, jeu à deux mains, accords, gammes, pédale, blues et improvisation. Les morceaux sont guidés : les notes descendent vers les touches et le clavier attend que tu joues la bonne. Tu peux jouer à l\'écran, au clavier de l\'ordinateur ou brancher ton piano numérique.',
  banner: { icon: '🎹', title: 'Clavier libre', text: 'Un piano à l\'écran, à jouer au doigt, au clavier de l\'ordinateur ou avec ton piano numérique branché en USB.', href: '#/piano/clavier' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'La posture, le clavier, les doigts, la lecture et un premier morceau à deux mains.' },
    { id: 'intermediaire', icon: '🎶', title: 'Intermédiaire', description: 'Le rythme, les accords, l\'accompagnement, les gammes et les mesures à trois temps.' },
    { id: 'avance', icon: '🔥', title: 'Avancé', description: 'Les renversements, la technique, les arpèges, la pédale et la Lettre à Élise.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Accords de septième, blues, accompagnement de chansons, improvisation et méthode de travail.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'demarrer', level: 'debutant', duration: '10 min',
      title: 'Bien démarrer',
      summary: 'Quel instrument choisir, comment s\'asseoir et le numéro des doigts.',
      blocks: [
        { type: 'text', html: `
          <h3>Quel instrument ?</h3>
          <ul>
            <li><strong>Le piano acoustique</strong> : le plus beau toucher, mais lourd, cher et à faire accorder une à deux fois par an.</li>
            <li><strong>Le piano numérique</strong> : 88 touches « lourdes » qui imitent le vrai piano, jouable au casque. Le meilleur choix pour débuter sérieusement.</li>
            <li><strong>Le clavier</strong> (61 touches) : léger et abordable. Suffisant pour commencer ; choisis-le avec des touches <strong>sensibles à la vélocité</strong> (le son change selon la force).</li>
          </ul>
          <p>Le piano à l'écran de ce site permet de comprendre et de s'entraîner partout, mais les doigts n'apprennent vraiment que sur de vraies touches.</p>
          <h3>S'asseoir</h3>
          <ul>
            <li>Assis sur la <strong>moitié avant</strong> du siège, dos droit, pieds à plat, face au milieu du clavier.</li>
            <li><strong>Avant-bras à l'horizontale</strong>, à hauteur des touches : règle la hauteur du siège pour ça.</li>
            <li><strong>Doigts arrondis</strong>, comme si tu tenais une petite balle. On joue avec le bout des doigts, le pouce sur le côté.</li>
            <li>Épaules et poignets <strong>détendus</strong>. Si ça fait mal, arrête-toi : on ne joue jamais dans la douleur.</li>
          </ul>
          <h3>Le numéro des doigts</h3>
          <p>Au piano, chaque doigt a un numéro, <strong>le même pour les deux mains</strong>, qui part du pouce :</p>` },
        { type: 'table', headers: ['Doigt', 'Pouce', 'Index', 'Majeur', 'Annulaire', 'Auriculaire'], rows: [['Numéro', '1', '2', '3', '4', '5']] },
        { type: 'callout', variant: 'warn', title: 'Pas comme à la guitare', html: '<p>À la guitare, l\'index est le doigt 1. Au piano, c\'est le <strong>pouce</strong>.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quel doigt porte le numéro 1 au piano ?', options: ['L\'index', 'Le pouce', 'L\'auriculaire'], answer: 1 },
          { q: 'À quelle hauteur doivent être les avant-bras ?', options: ['À l\'horizontale, au niveau des touches', 'Bien au-dessus des touches', 'Plus bas que les touches'], answer: 0 },
          { q: 'Comment tenir les doigts ?', options: ['Bien tendus', 'À plat sur les touches', 'Arrondis'], answer: 2 },
          { q: 'Que veut dire « touches sensibles à la vélocité » ?', options: ['Elles sont plus rapides', 'Le son dépend de la force du jeu', 'Elles s\'allument'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'clavier', level: 'debutant', duration: '15 min',
      title: 'Se repérer sur le clavier',
      summary: 'Les groupes de touches noires, le nom des notes et le do central.',
      blocks: [
        { type: 'pianofree' },
        { type: 'text', html: `
          <p>Le clavier paraît immense, mais c'est toujours <strong>le même motif de 12 touches</strong> qui se répète. Plus on va à droite, plus le son est aigu.</p>
          <ul>
            <li>Les touches noires vont par groupes de <strong>2</strong> et de <strong>3</strong> : ce sont tes repères.</li>
            <li><strong>Do</strong> est juste à gauche du groupe de <strong>2</strong> noires. <strong>Fa</strong> est juste à gauche du groupe de <strong>3</strong>.</li>
            <li>Les blanches se suivent : Do, Ré, Mi, Fa, Sol, La, Si, puis Do à nouveau, une <strong>octave</strong> plus haut.</li>
            <li>Le <strong>do central</strong> est le Do le plus proche du milieu du piano. La main droite joue surtout à sa droite, la gauche à sa gauche.</li>
          </ul>
          <p>Une touche noire se nomme d'après sa voisine : juste à droite de Do, c'est <strong>Do♯</strong> (dièse, plus haut), qui est aussi <strong>Ré♭</strong> (bémol, plus bas).</p>` },
        { type: 'callout', variant: 'info', title: 'Brancher un vrai piano', html: '<p>Si ton piano numérique a une prise USB, relie-le à l\'ordinateur et clique sur « Brancher mon piano (MIDI) » : tes touches jouent alors dans toutes les leçons. Cela marche avec Chrome et Edge, sur ordinateur et sur Android, mais pas sur iPhone.</p>' },
        { type: 'keydrill', title: 'Trouve les touches blanches', prompt: 'Clique sur la touche demandée.', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'] },
        { type: 'keydrill', title: 'Avec les touches noires', prompt: 'Dièse = la touche juste à droite, bémol = la touche juste à gauche.', notes: ['C#4', 'Eb4', 'F#4', 'Ab4', 'Bb4', 'D4', 'G4'] }
      ]
    },
    {
      id: 'main-droite', level: 'debutant', duration: '20 min',
      title: 'La main droite : premières mélodies',
      summary: 'La position de Do, un doigt par touche, et « Au clair de la lune ».',
      blocks: [
        { type: 'text', html: `<p>Pose le <strong>pouce droit sur le do central</strong>, puis un doigt par touche blanche. C'est la <strong>position de Do</strong> : cinq notes sous cinq doigts, sans jamais déplacer la main.</p>` },
        { type: 'pianokeys', title: 'La position de Do, main droite', right: 'C4/1 D4/2 E4/3 F4/4 G4/5', caption: 'Clique sur les touches pour les entendre.' },
        { type: 'callout', variant: 'key', title: 'Comment marchent les morceaux guidés', html: '<p>Les notes descendent vers les touches : plus un bloc est long, plus la note dure. <strong>« Écouter »</strong> joue le morceau. <strong>« À toi de jouer »</strong> attend que tu trouves chaque touche. Moins de 20 % d\'erreurs, et la leçon est validée.</p>' },
        { type: 'pianosong', title: 'Échauffement : monter et descendre', right: 'C4/1 D4/2 E4/3 F4/4 | G4/5 F4/4 E4/3 D4/2 | C4/1*4', bpm: 80, caption: 'Vise un son égal : le pouce ne doit pas taper plus fort, ni le petit doigt disparaître.' },
        { type: 'pianosong', title: 'Au clair de la lune', right: 'C4/1 C4/1 C4/1 D4/2 | E4/3*2 D4/2*2 | C4/1 E4/3 D4/2 D4/2 | C4/1*4', bpm: 100, caption: 'Air traditionnel. Trois doigts suffisent !' },
        { type: 'pianosong', title: 'L\'Ode à la joie, main droite (Beethoven)', right: 'E4/3 E4/3 F4/4 G4/5 | G4/5 F4/4 E4/3 D4/2 | C4/1 C4/1 D4/2 E4/3 | E4/3*1.5 D4/2*0.5 D4/2*2 | E4/3 E4/3 F4/4 G4/5 | G4/5 F4/4 E4/3 D4/2 | C4/1 C4/1 D4/2 E4/3 | D4/2*1.5 C4/1*0.5 C4/1*2', bpm: 100 }
      ]
    },
    {
      id: 'main-gauche', level: 'debutant', duration: '20 min',
      title: 'La main gauche',
      summary: 'La même position en miroir, et les premières basses.',
      blocks: [
        { type: 'text', html: `<p>À gauche, c'est le <strong>petit doigt</strong> qui se pose sur le Do, une octave sous le do central, et le pouce sur le Sol. L'ordre des doigts est inversé, car les mains sont en miroir.</p>` },
        { type: 'pianokeys', title: 'Les deux mains en position de Do', left: 'C3/5 D3/4 E3/3 F3/2 G3/1', right: 'C4/1 D4/2 E4/3 F4/4 G4/5' },
        { type: 'pianosong', title: 'Échauffement main gauche', left: 'C3/5 D3/4 E3/3 F3/2 | G3/1 F3/2 E3/3 D3/4 | C3/5*4', bpm: 70, caption: 'La main gauche est souvent plus faible : accorde-lui plus de temps qu\'à la droite.' },
        { type: 'pianosong', title: 'Au clair de la lune, main gauche', left: 'C3/5 C3/5 C3/5 D3/4 | E3/3*2 D3/4*2 | C3/5 E3/3 D3/4 D3/4 | C3/5*4', bpm: 90 },
        { type: 'pianosong', title: 'Des basses qui sautent', left: 'C3/5*2 G3/1*2 | C3/5*2 G3/1*2 | F3/2*2 G3/1*2 | C3/5*4', bpm: 80, caption: 'Do, Fa et Sol : ces trois basses accompagnent déjà une foule de mélodies.' },
        { type: 'quiz', questions: [
          { q: 'En position de Do, quel doigt gauche joue le Do ?', options: ['Le 1', 'Le 3', 'Le 5'], answer: 2 },
          { q: 'Et quel doigt gauche joue le Sol ?', options: ['Le 1', 'Le 2', 'Le 5'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'lire', level: 'debutant', duration: '25 min',
      title: 'Lire une partition de piano',
      summary: 'Deux portées, deux clés, et la méthode des notes repères.',
      blocks: [
        { type: 'text', html: `
          <p>Une partition de piano a <strong>deux portées reliées</strong>. Celle du haut, en <strong>clé de sol</strong>, est en général pour la main droite ; celle du bas, en <strong>clé de fa</strong>, pour la gauche. Tout ce qui est aligné verticalement se joue <strong>en même temps</strong>.</p>
          <p>Inutile de compter les lignes à chaque note. Apprends quelques <strong>notes repères</strong>, puis lis les autres par rapport à elles : une ligne vers l'interligne voisin, c'est la touche blanche d'à côté.</p>` },
        { type: 'notes', title: 'Repères en clé de sol', notes: ['C4', 'G4', 'C5'], filled: true, caption: 'Do central (sous la portée, avec sa petite ligne), Sol (2e ligne, celle où s\'enroule la clé), Do aigu (3e interligne).' },
        { type: 'notes', title: 'Repères en clé de fa', clef: 'bass', notes: ['C3', 'F3', 'C4'], caption: 'Do grave (2e interligne), Fa (4e ligne, entre les deux points de la clé), do central (au-dessus de la portée).' },
        { type: 'pianoread', title: 'Lire en clé de sol', count: 10, items: [{ clef: 'treble', notes: 'C4 D4 E4 F4 G4 A4 B4 C5' }] },
        { type: 'pianoread', title: 'Lire en clé de fa', count: 10, items: [{ clef: 'bass', notes: 'C3 D3 E3 F3 G3 A3 B3 C4' }] },
        { type: 'pianoread', title: 'Les deux clés mélangées', count: 12, items: [{ clef: 'treble', notes: 'C4 D4 E4 F4 G4 A4 B4 C5' }, { clef: 'bass', notes: 'C3 D3 E3 F3 G3 A3 B3 C4' }] },
        { type: 'callout', variant: 'tip', title: 'Pour aller plus loin', html: '<p>Le thème <a href="#/musique/portee-cle-sol">Musique</a> détaille la portée, les clés, les altérations et les rythmes.</p>' }
      ]
    },
    {
      id: 'deux-mains', level: 'debutant', duration: '30 min',
      title: 'Jouer à deux mains',
      summary: 'La méthode pour assembler les mains, et ton premier morceau complet.',
      blocks: [
        { type: 'text', html: `
          <p>C'est <strong>le</strong> cap du débutant : le cerveau doit gérer deux choses à la fois. Personne n'y arrive du premier coup, mais la méthode est toujours la même :</p>
          <ol>
            <li>Main droite seule, jusqu'à ne plus réfléchir.</li>
            <li>Main gauche seule, pareil.</li>
            <li>Les deux ensemble, <strong>très lentement</strong>, une ou deux mesures seulement.</li>
            <li>On enchaîne les morceaux de phrase, puis on accélère.</li>
          </ol>
          <p>Avec le menu « Mains », tu peux travailler chaque main séparément. Les notes de l'autre sont alors grisées.</p>` },
        { type: 'pianosong', title: '1. Mouvement parallèle', right: 'C4/1 D4/2 E4/3 F4/4 | G4/5 F4/4 E4/3 D4/2 | C4/1*4', left: 'C3/5 D3/4 E3/3 F3/2 | G3/1 F3/2 E3/3 D3/4 | C3/5*4', bpm: 60, caption: 'Les mêmes notes, mais pas les mêmes doigts.' },
        { type: 'pianosong', title: '2. Mouvement contraire', right: 'C4/1 D4/2 E4/3 F4/4 | G4/5 F4/4 E4/3 D4/2 | C4/1*4', left: 'G3/1 F3/2 E3/3 D3/4 | C3/5 D3/4 E3/3 F3/2 | G3/1*4', bpm: 60, caption: 'En miroir : les deux mains utilisent les mêmes doigts en même temps, c\'est plus facile !' },
        { type: 'pianosong', title: '3. L\'Ode à la joie, à deux mains (Beethoven)', right: 'E4/3 E4/3 F4/4 G4/5 | G4/5 F4/4 E4/3 D4/2 | C4/1 C4/1 D4/2 E4/3 | E4/3*1.5 D4/2*0.5 D4/2*2 | E4/3 E4/3 F4/4 G4/5 | G4/5 F4/4 E4/3 D4/2 | C4/1 C4/1 D4/2 E4/3 | D4/2*1.5 C4/1*0.5 C4/1*2', left: 'C3/5*4 | G3/1*4 | C3/5*4 | G3/1*4 | C3/5*4 | G3/1*4 | C3/5*4 | G3/1*2 C3/5*2', bpm: 80, caption: 'La main gauche ne joue qu\'une note par mesure. Tiens-la bien jusqu\'au bout.' }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'rythme', level: 'intermediaire', duration: '20 min',
      title: 'Jouer en rythme',
      summary: 'Compter, le métronome, et un morceau où les mains n\'ont pas le même rythme.',
      blocks: [
        { type: 'text', html: `
          <p>Une fausse note passe souvent inaperçue ; un trou dans le rythme, jamais. Quand tu te trompes, <strong>continue</strong>.</p>
          <ul>
            <li>Compte à voix haute : « 1, 2, 3, 4 » pour les noires, « 1 et 2 et 3 et 4 et » pour les croches.</li>
            <li>Commence au tempo où tu joues <strong>sans aucune erreur</strong>, même s'il est ridiculement lent.</li>
            <li>Augmente de 4 ou 5 battements par minute à chaque réussite.</li>
          </ul>` },
        { type: 'table', headers: ['Figure', 'Durée', 'Sur le site'], rows: [['Ronde', '4 temps', 'un bloc très long'], ['Blanche', '2 temps', 'un bloc long'], ['Noire', '1 temps', 'un bloc moyen'], ['Croche', '½ temps', 'un bloc court'], ['Noire pointée', '1 temps ½', 'souvent suivie d\'une croche']] },
        { type: 'metronome' },
        { type: 'pianosong', title: 'Ah ! vous dirai-je, maman', right: 'C4/1 C4/1 G4/4 G4/4 | A4/5 A4/5 G4/4*2 | F4/4 F4/4 E4/3 E4/3 | D4/2 D4/2 C4/1*2 | G4/5 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2*2 | G4/5 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2*2 | C4/1 C4/1 G4/4 G4/4 | A4/5 A4/5 G4/4*2 | F4/4 F4/4 E4/3 E4/3 | D4/2 D4/2 C4/1*2', left: 'C3/5*4 | F3/2*2 C3/5*2 | F3/2*2 C3/5*2 | G3/1*2 C3/5*2 | C3/5*2 G3/1*2 | C3/5*2 G3/1*2 | C3/5*2 G3/1*2 | C3/5*2 G3/1*2 | C3/5*4 | F3/2*2 C3/5*2 | F3/2*2 C3/5*2 | G3/1*2 C3/5*2', bpm: 90, caption: 'Air traditionnel. La main droite s\'ouvre un peu pour atteindre le La, puis revient en position au début de la 3e mesure (doigt 4 sur Fa).' },
        { type: 'quiz', questions: [
          { q: 'Tu fais une fausse note au milieu du morceau. Tu…', options: ['Recommences du début', 'Continues sans t\'arrêter', 'Ralentis'], answer: 1 },
          { q: 'Combien de temps dure une blanche ?', options: ['1', '2', '4'], answer: 1 },
          { q: 'À quel tempo commencer un morceau ?', options: ['Celui de l\'enregistrement', 'Celui où tu ne fais aucune erreur', 'Toujours 100'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'accords', level: 'intermediaire', duration: '25 min',
      title: 'Les accords',
      summary: 'Majeur et mineur : une recette simple pour tous les trouver.',
      blocks: [
        { type: 'text', html: `
          <p>Un accord de base a trois notes : on en joue une, on en saute une, on en joue une… (doigts <strong>1, 3, 5</strong>). Pour être sûr de sa couleur, on compte les <strong>demi-tons</strong> (chaque touche, noires comprises) :</p>
          <ul>
            <li><strong>Majeur</strong> : fondamentale, <strong>+4</strong>, puis <strong>+3</strong>. Son lumineux.</li>
            <li><strong>Mineur</strong> : fondamentale, <strong>+3</strong>, puis <strong>+4</strong>. Son plus sombre.</li>
          </ul>
          <p>Seule la note du milieu change, d'une seule touche. Sur les partitions de chansons, les accords sont notés avec des lettres : <strong>C</strong> = Do, <strong>D</strong> = Ré, <strong>E</strong> = Mi, <strong>F</strong> = Fa, <strong>G</strong> = Sol, <strong>A</strong> = La, <strong>B</strong> = Si, et un petit <strong>m</strong> pour mineur.</p>` },
        { type: 'pianochords', title: 'Les accords majeurs, main droite', chords: [{ root: 'C4' }, { root: 'F4' }, { root: 'G4' }, { root: 'D4' }, { root: 'E4' }, { root: 'A4' }] },
        { type: 'pianochords', title: 'Les accords mineurs, main droite', chords: [{ root: 'A4', q: 'min' }, { root: 'D4', q: 'min' }, { root: 'E4', q: 'min' }, { root: 'C4', q: 'min' }, { root: 'G4', q: 'min' }, { root: 'F4', q: 'min' }] },
        { type: 'pianochorddrill', title: 'Joue l\'accord : touches blanches seulement', count: 8, chords: [{ root: 'C4' }, { root: 'F4' }, { root: 'G4' }, { root: 'A4', q: 'min' }, { root: 'D4', q: 'min' }, { root: 'E4', q: 'min' }] },
        { type: 'pianochorddrill', title: 'Joue l\'accord : majeur ou mineur, avec les noires', count: 10, chords: [{ root: 'D4' }, { root: 'E4' }, { root: 'A4' }, { root: 'C4', q: 'min' }, { root: 'G4', q: 'min' }, { root: 'F4', q: 'min' }, { root: 'Bb4' }, { root: 'Eb4' }] },
        { type: 'eardrill', kind: 'chord', items: ['maj', 'min'], title: 'À l\'oreille : majeur ou mineur ?' }
      ]
    },
    {
      id: 'accompagner', level: 'intermediaire', duration: '30 min',
      title: 'Accompagner une mélodie',
      summary: 'Trois accords sous la main gauche, sans la déplacer, et « Vive le vent ».',
      blocks: [
        { type: 'text', html: `<p>Sauter d'un accord à l'autre est difficile et sonne haché. L'astuce : jouer <strong>les mêmes accords dans un autre ordre</strong>, pour que la main bouge à peine. Voici les trois accords les plus utiles en Do, tous autour de la même position.</p>` },
        { type: 'pianokeys', title: 'C (Do) : doigts 5-3-1', left: 'C3+E3+G3/531' },
        { type: 'pianokeys', title: 'F (Fa) : doigts 5-2-1', left: 'C3+F3+A3/521', caption: 'Le Do ne bouge pas ; les deux autres doigts montent.' },
        { type: 'pianokeys', title: 'G7 (Sol 7, simplifié) : doigts 5-2-1', left: 'B2+F3+G3/521', caption: 'Le Sol ne bouge pas ; le petit doigt descend d\'une touche. On a enlevé le Ré pour simplifier.' },
        { type: 'pianosong', title: 'Exercice : enchaîner les trois accords', left: 'C3+E3+G3/531*4 | C3+F3+A3/521*4 | C3+E3+G3/531*4 | B2+F3+G3/521*4 | C3+E3+G3/531*4', bpm: 70 },
        { type: 'pianosong', title: 'Vive le vent, le refrain (J. Pierpont, 1857)', right: 'E4/3 E4/3 E4/3*2 | E4/3 E4/3 E4/3*2 | E4/3 G4/5 C4/1*1.5 D4/2*0.5 | E4/3*4 | F4/4 F4/4 F4/4*1.5 F4/4*0.5 | F4/4 E4/3 E4/3 E4/3*0.5 E4/3*0.5 | E4/3 D4/2 D4/2 E4/3 | D4/2*2 G4/5*2 | E4/3 E4/3 E4/3*2 | E4/3 E4/3 E4/3*2 | E4/3 G4/5 C4/1*1.5 D4/2*0.5 | E4/3*4 | F4/4 F4/4 F4/4*1.5 F4/4*0.5 | F4/4 E4/3 E4/3 E4/3*0.5 E4/3*0.5 | G4/5 G4/5 F4/4 D4/2 | C4/1*4', left: 'C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+F3+A3/521*4 | C3+E3+G3/531*4 | B2+F3+G3/521*4 | B2+F3+G3/521*4 | C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+E3+G3/531*4 | C3+F3+A3/521*4 | C3+E3+G3/531*4 | B2+F3+G3/521*4 | C3+E3+G3/531*4', bpm: 120, caption: 'Toute la mélodie tient dans la position de Do. La main gauche plaque un accord par mesure.' }
      ]
    },
    {
      id: 'gammes', level: 'intermediaire', duration: '25 min',
      title: 'Les gammes et le passage du pouce',
      summary: 'Jouer huit notes avec cinq doigts, sans à-coup.',
      blocks: [
        { type: 'text', html: `
          <p>Une gamme a huit notes, et nous cinq doigts. La solution est le <strong>passage du pouce</strong> :</p>
          <ul>
            <li><strong>Main droite, en montant</strong> : 1-2-3, puis le <strong>pouce passe sous</strong> la main pour jouer le Fa, et on finit 2-3-4-5.</li>
            <li><strong>En descendant</strong> : 5-4-3-2-1, puis le <strong>majeur passe par-dessus</strong> le pouce : 3-2-1.</li>
            <li><strong>Main gauche</strong> : l'inverse. 5-4-3-2-1 en montant, puis le 3 passe par-dessus.</li>
          </ul>
          <p>Prépare le pouce à l'avance, dès que le doigt 2 joue, et garde le poignet souple : on ne doit rien entendre.</p>` },
        { type: 'pianosong', title: 'Gamme de Do majeur, main droite', right: 'C4/1 D4/2 E4/3 F4/1 | G4/2 A4/3 B4/4 C5/5 | C5/5 B4/4 A4/3 G4/2 | F4/1 E4/3 D4/2 C4/1', bpm: 80 },
        { type: 'pianosong', title: 'Gamme de Do majeur, main gauche', left: 'C3/5 D3/4 E3/3 F3/2 | G3/1 A3/3 B3/2 C4/1 | C4/1 B3/2 A3/3 G3/1 | F3/2 E3/3 D3/4 C3/5', bpm: 80 },
        { type: 'pianosong', title: 'Gamme de Sol majeur, main droite', right: 'G4/1 A4/2 B4/3 C5/1 | D5/2 E5/3 F#5/4 G5/5 | G5/5 F#5/4 E5/3 D5/2 | C5/1 B4/3 A4/2 G4/1', bpm: 80, caption: 'Un dièse : Fa♯. Les doigtés sont les mêmes qu\'en Do.' },
        { type: 'pianosong', title: 'Gamme de Fa majeur, main droite', right: 'F4/1 G4/2 A4/3 Bb4/4 | C5/1 D5/2 E5/3 F5/4 | F5/4 E5/3 D5/2 C5/1 | Bb4/4 A4/3 G4/2 F4/1', bpm: 80, caption: 'L\'exception ! Pour éviter le pouce sur la touche noire Si♭, on passe après le 4e doigt.' },
        { type: 'table', headers: ['Gamme', 'Altérations', 'Main droite', 'Main gauche'], rows: [['Do', 'aucune', '1 2 3 1 2 3 4 5', '5 4 3 2 1 3 2 1'], ['Sol', 'Fa♯', '1 2 3 1 2 3 4 5', '5 4 3 2 1 3 2 1'], ['Ré', 'Fa♯ Do♯', '1 2 3 1 2 3 4 5', '5 4 3 2 1 3 2 1'], ['La', 'Fa♯ Do♯ Sol♯', '1 2 3 1 2 3 4 5', '5 4 3 2 1 3 2 1'], ['Mi', 'Fa♯ Do♯ Sol♯ Ré♯', '1 2 3 1 2 3 4 5', '5 4 3 2 1 3 2 1'], ['Fa', 'Si♭', '1 2 3 4 1 2 3 4', '5 4 3 2 1 3 2 1']] },
        { type: 'quiz', questions: [
          { q: 'En montant la gamme de Do à droite, où passe le pouce ?', options: ['Sur le Mi', 'Sur le Fa', 'Sur le Sol'], answer: 1 },
          { q: 'Pourquoi la gamme de Fa a-t-elle un autre doigté à droite ?', options: ['Pour éviter le pouce sur une touche noire', 'Parce qu\'elle est plus longue', 'Par tradition'], answer: 0 },
          { q: 'En descendant à droite, quel doigt passe par-dessus le pouce (en Do) ?', options: ['Le 2', 'Le 3', 'Le 5'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'trois-temps', level: 'intermediaire', duration: '25 min',
      title: 'Les morceaux à trois temps',
      summary: 'La mesure 3/4 et « Douce nuit ».',
      blocks: [
        { type: 'text', html: `<p>Dans une mesure à <strong>3/4</strong>, on compte « <strong>1</strong>, 2, 3 » avec un appui sur le premier temps : c'est la valse et les berceuses. Main gauche, on peut tenir un accord par mesure, ou jouer « basse, accord, accord ».</p>` },
        { type: 'pianosong', title: 'La valse à la main gauche', beats: 3, left: 'C3/5 E3+G3/31 E3+G3/31 | C3/5 F3+A3/21 F3+A3/21 | B2/5 F3+G3/21 F3+G3/21 | C3/5 E3+G3/31 E3+G3/31', bpm: 100, caption: 'La basse est appuyée, les deux accords suivants légers.' },
        { type: 'pianosong', title: 'Douce nuit (F. X. Gruber, 1818)', beats: 3, right: 'G4/3*1.5 A4/4*0.5 G4/3 | E4/1*3 | G4/3*1.5 A4/4*0.5 G4/3 | E4/1*3 | D5/5*2 D5/5 | B4/3*3 | C5/4*2 C5/4 | G4/1*3 | A4/2*2 A4/2 | C5/4*1.5 B4/3*0.5 A4/2 | G4/3*1.5 A4/4*0.5 G4/3 | E4/1*3 | A4/2*2 A4/2 | C5/4*1.5 B4/3*0.5 A4/2 | G4/3*1.5 A4/4*0.5 G4/3 | E4/1*3 | D5/3*2 D5/3 | F5/5*1.5 D5/3*0.5 B4/1 | C5/2*3 | E5/4*3 | C5/5*1.5 G4/3*0.5 E4/1 | G4/5*1.5 F4/4*0.5 D4/2 | C4/1*3 | -*3', left: 'C3+E3+G3/531*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | B2+F3+G3/521*3 | B2+F3+G3/521*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | C3+F3+A3/521*3 | C3+F3+A3/521*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | C3+F3+A3/521*3 | C3+F3+A3/521*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | B2+F3+G3/521*3 | B2+F3+G3/521*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | C3+E3+G3/531*3 | B2+F3+G3/521*3 | C3+E3+G3/531*3 | C3/5*3', bpm: 90, caption: 'La main droite se déplace plusieurs fois : profite des notes longues pour préparer la position suivante.' },
        { type: 'quiz', questions: [
          { q: 'Combien de temps dans une mesure à 3/4 ?', options: ['3', '4', '7'], answer: 0 },
          { q: 'Quel temps appuie-t-on dans une valse ?', options: ['Le premier', 'Le deuxième', 'Le troisième'], answer: 0 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'renversements', level: 'avance', duration: '25 min',
      title: 'Les renversements',
      summary: 'Un même accord, trois positions, pour enchaîner sans sauter.',
      blocks: [
        { type: 'text', html: `
          <p>Renverser un accord, c'est prendre sa note la plus grave et la remonter d'une octave. L'accord garde son nom et ses notes, mais change de forme. On distingue l'<strong>état fondamental</strong>, le <strong>1er</strong> et le <strong>2e renversement</strong>.</p>
          <p>Règle d'or : pour passer d'un accord au suivant, <strong>garde les notes communes</strong> et bouge les autres le moins possible.</p>` },
        { type: 'pianochords', title: 'Do majeur et ses renversements, main droite', chords: [{ root: 'C4', inv: 0 }, { root: 'C4', inv: 1 }, { root: 'C4', inv: 2 }] },
        { type: 'pianochords', title: 'Les mêmes, main gauche', chords: [{ root: 'C3', inv: 0, hand: 'L' }, { root: 'C3', inv: 1, hand: 'L' }, { root: 'C3', inv: 2, hand: 'L' }] },
        { type: 'pianosong', title: 'C – G – Am – F sans sauter', right: 'C4+E4+G4/135*4 | B3+D4+G4/125*4 | C4+E4+A4/125*4 | C4+F4+A4/135*4', left: 'C3/1*4 | G2/4*4 | A2/3*4 | F2/5*4', bpm: 70, caption: 'La main gauche joue les fondamentales, la droite bouge à peine. C\'est la grille de très nombreuses chansons pop.' },
        { type: 'pianochorddrill', title: 'Joue le bon renversement', count: 10, chords: [{ root: 'C4', inv: 0 }, { root: 'C4', inv: 1 }, { root: 'C4', inv: 2 }, { root: 'F4', inv: 1 }, { root: 'F4', inv: 2 }, { root: 'G4', inv: 1 }, { root: 'G4', inv: 2 }, { root: 'D4', q: 'min', inv: 1 }, { root: 'E4', q: 'min', inv: 2 }], prompt: 'Attention à la note la plus grave : 1er renversement = la tierce en bas, 2e = la quinte en bas.' }
      ]
    },
    {
      id: 'technique', level: 'avance', duration: '20 min',
      title: 'Technique : des doigts indépendants',
      summary: 'Un exercice à la Hanon, la gamme mineure et les nuances.',
      blocks: [
        { type: 'text', html: `
          <p>Dix minutes de technique par jour suffisent. L'objectif n'est pas la vitesse mais l'<strong>égalité</strong> : même force, même durée pour chaque doigt. Les doigts 4 et 5 sont les plus faibles.</p>
          <p>Varie les façons de jouer : <strong>legato</strong> (notes liées, sans trou), <strong>staccato</strong> (notes piquées), <strong>piano</strong> (doux) et <strong>forte</strong> (fort).</p>` },
        { type: 'pianosong', title: 'Dans l\'esprit de Hanon, exercice n° 1', right: 'C4/1*0.5 E4/2*0.5 F4/3*0.5 G4/4*0.5 A4/5*0.5 G4/4*0.5 F4/3*0.5 E4/2*0.5 | D4/1*0.5 F4/2*0.5 G4/3*0.5 A4/4*0.5 B4/5*0.5 A4/4*0.5 G4/3*0.5 F4/2*0.5 | E4/1*0.5 G4/2*0.5 A4/3*0.5 B4/4*0.5 C5/5*0.5 B4/4*0.5 A4/3*0.5 G4/2*0.5 | C4/1*4', left: 'C3/5*0.5 E3/4*0.5 F3/3*0.5 G3/2*0.5 A3/1*0.5 G3/2*0.5 F3/3*0.5 E3/4*0.5 | D3/5*0.5 F3/4*0.5 G3/3*0.5 A3/2*0.5 B3/1*0.5 A3/2*0.5 G3/3*0.5 F3/4*0.5 | E3/5*0.5 G3/4*0.5 A3/3*0.5 B3/2*0.5 C4/1*0.5 B3/2*0.5 A3/3*0.5 G3/4*0.5 | C3/5*4', bpm: 60, caption: 'Le motif monte d\'une touche à chaque mesure. Sur un vrai piano, continue sur deux octaves.' },
        { type: 'pianosong', title: 'Gamme de La mineur harmonique, à deux mains', right: 'A3/1 B3/2 C4/3 D4/1 | E4/2 F4/3 G#4/4 A4/5 | A4/5 G#4/4 F4/3 E4/2 | D4/1 C4/3 B3/2 A3/1', left: 'A2/5 B2/4 C3/3 D3/2 | E3/1 F3/3 G#3/2 A3/1 | A3/1 G#3/2 F3/3 E3/1 | D3/2 C3/3 B2/4 A2/5', bpm: 60, caption: 'Les pouces ne passent pas au même moment : c\'est toute la difficulté des gammes à deux mains.' },
        { type: 'quiz', questions: [
          { q: 'Quel est le but principal des exercices de technique ?', options: ['La vitesse', 'L\'égalité entre les doigts', 'La force'], answer: 1 },
          { q: 'Que veut dire « legato » ?', options: ['Notes liées', 'Notes piquées', 'Jouer fort'], answer: 0 },
          { q: 'Sur une partition, « p » signifie…', options: ['Pédale', 'Doucement (piano)', 'Pause'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'arpeges-pedale', level: 'avance', duration: '30 min',
      title: 'Les arpèges et la pédale',
      summary: 'Faire couler les accords, lier le son au pied, et le Canon de Pachelbel.',
      blocks: [
        { type: 'text', html: `
          <h3>La pédale de droite (forte)</h3>
          <p>Elle laisse résonner toutes les notes, même doigts levés. Le talon reste au sol, seul l'avant du pied bouge. La technique de base est la <strong>pédale syncopée</strong> :</p>
          <ol>
            <li>Joue le nouvel accord.</li>
            <li>Au même instant, <strong>relève</strong> le pied : l'ancien accord s'éteint.</li>
            <li><strong>Rappuie</strong> juste après, pendant que les doigts tiennent les touches.</li>
          </ol>
          <p>On change donc de pédale <strong>à chaque changement d'accord</strong>, sinon les sons se mélangent. À gauche, la pédale <strong>una corda</strong> adoucit le son. Celle du milieu varie selon les pianos.</p>
          <h3>Les arpèges</h3>
          <p>Jouer les notes d'un accord l'une après l'autre à la main gauche donne tout de suite un accompagnement fluide.</p>` },
        { type: 'pianofree', title: 'Essaie la pédale', from: 'C3', to: 'B4', caption: 'Joue Do – Mi – Sol avec puis sans la pédale, et écoute la différence.' },
        { type: 'pianosong', title: 'D\'après le Canon de Pachelbel (arrangement simplifié en Do)', right: 'E5/3*2 D5/2*2 | C5/1*2 B4/4*2 | A4/3*2 G4/2*2 | A4/3*2 B4/4*2 | E5/3*2 D5/2*2 | C5/1*2 B4/4*2 | A4/3*2 G4/2*2 | A4/3*2 B4/4*2 | C5/5*4', left: 'C3/5*0.5 E3/3*0.5 G3/1*0.5 E3/3*0.5 G2/5*0.5 B2/3*0.5 D3/1*0.5 B2/3*0.5 | A2/5*0.5 C3/3*0.5 E3/1*0.5 C3/3*0.5 E2/5*0.5 G2/3*0.5 B2/1*0.5 G2/3*0.5 | F2/5*0.5 A2/3*0.5 C3/1*0.5 A2/3*0.5 C3/5*0.5 E3/3*0.5 G3/1*0.5 E3/3*0.5 | F2/5*0.5 A2/3*0.5 C3/1*0.5 A2/3*0.5 G2/5*0.5 B2/3*0.5 D3/1*0.5 B2/3*0.5 | C3/5*0.5 E3/3*0.5 G3/1*0.5 E3/3*0.5 G2/5*0.5 B2/3*0.5 D3/1*0.5 B2/3*0.5 | A2/5*0.5 C3/3*0.5 E3/1*0.5 C3/3*0.5 E2/5*0.5 G2/3*0.5 B2/1*0.5 G2/3*0.5 | F2/5*0.5 A2/3*0.5 C3/1*0.5 A2/3*0.5 C3/5*0.5 E3/3*0.5 G3/1*0.5 E3/3*0.5 | F2/5*0.5 A2/3*0.5 C3/1*0.5 A2/3*0.5 G2/5*0.5 B2/3*0.5 D3/1*0.5 B2/3*0.5 | C3+E3+G3/531*4', bpm: 66, caption: 'Les accords : C – G – Am – Em – F – C – F – G. Change de pédale à chaque accord, donc tous les deux temps.' },
        { type: 'quiz', questions: [
          { q: 'Quand change-t-on de pédale ?', options: ['À chaque changement d\'accord', 'Une fois par morceau', 'À chaque note'], answer: 0 },
          { q: 'Avec la pédale syncopée, on relève le pied…', options: ['Avant de jouer l\'accord', 'En jouant le nouvel accord', 'Bien après l\'accord'], answer: 1 },
          { q: 'Que fait la pédale de gauche ?', options: ['Elle prolonge le son', 'Elle adoucit le son', 'Elle change la tonalité'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'lettre-elise', level: 'avance', duration: '40 min',
      title: 'La Lettre à Élise',
      summary: 'Le début du célèbre morceau de Beethoven, phrase par phrase.',
      blocks: [
        { type: 'text', html: `
          <p>Ce thème est plus accessible qu'il n'en a l'air : les deux mains ne jouent presque jamais en même temps, elles <strong>se passent le relais</strong>.</p>
          <ul>
            <li>Mesure à <strong>3/8</strong> : trois croches par mesure. Ici, un temps = une croche.</li>
            <li>Le motif Mi – Ré♯ – Mi – Ré♯ – Mi se joue avec les doigts <strong>5 et 4</strong>, très doucement (<em>pp</em>).</li>
            <li>À gauche, La – Mi – La puis Mi – Mi – Sol♯ : lève le bras vers la position suivante pendant que la droite joue.</li>
          </ul>` },
        { type: 'pianosong', title: 'Étape 1 : le motif de la main droite', beats: 3, pickup: 1, right: 'E5/5*0.5 D#5/4*0.5 | E5/5*0.5 D#5/4*0.5 E5/5*0.5 B4/2*0.5 D5/4*0.5 C5/3*0.5 | A4/1*2', bpm: 100 },
        { type: 'pianosong', title: 'Étape 2 : le relais entre les mains', beats: 3, right: 'A4/1 -*0.5 C4/1*0.5 E4/2*0.5 A4/4*0.5 | B4/5 -*0.5 E4/1*0.5 G#4/2*0.5 B4/4*0.5 | C5/5*3', left: 'A2/5*0.5 E3/2*0.5 A3/1*0.5 -*1.5 | E2/5*0.5 E3/2*0.5 G#3/1*0.5 -*1.5 | A2/5*0.5 E3/2*0.5 A3/1*0.5 -*1.5', bpm: 90 },
        { type: 'pianosong', title: 'Lettre à Élise, le thème (Beethoven)', beats: 3, pickup: 1, right: 'E5/5*0.5 D#5/4*0.5 | E5/5*0.5 D#5/4*0.5 E5/5*0.5 B4/2*0.5 D5/4*0.5 C5/3*0.5 | A4/1 -*0.5 C4/1*0.5 E4/2*0.5 A4/4*0.5 | B4/5 -*0.5 E4/1*0.5 G#4/2*0.5 B4/4*0.5 | C5/5 -*0.5 E4/1*0.5 E5/5*0.5 D#5/4*0.5 | E5/5*0.5 D#5/4*0.5 E5/5*0.5 B4/2*0.5 D5/4*0.5 C5/3*0.5 | A4/1 -*0.5 C4/1*0.5 E4/2*0.5 A4/4*0.5 | B4/5 -*0.5 E4/1*0.5 C5/4*0.5 B4/3*0.5 | A4/2*2', left: '- | -*3 | A2/5*0.5 E3/2*0.5 A3/1*0.5 -*1.5 | E2/5*0.5 E3/2*0.5 G#3/1*0.5 -*1.5 | A2/5*0.5 E3/2*0.5 A3/1*0.5 -*1.5 | -*3 | A2/5*0.5 E3/2*0.5 A3/1*0.5 -*1.5 | E2/5*0.5 E3/2*0.5 G#3/1*0.5 -*1.5 | A2/5*0.5 E3/2*0.5 A3/1', bpm: 110, caption: 'Travaille mesure par mesure, à 50 %. Sur un vrai piano, mets une pédale à chaque basse de la main gauche.' }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'blues', level: 'expert', duration: '35 min',
      title: 'Les septièmes et le blues',
      summary: 'Des accords plus riches, une basse qui marche et la grille de 12 mesures.',
      blocks: [
        { type: 'text', html: `<p>En ajoutant une quatrième note, on obtient un accord de <strong>septième</strong>. Trois types à connaître : <strong>7</strong> (tendu, bluesy), <strong>maj7</strong> (doux, rêveur) et <strong>m7</strong> (velouté).</p>` },
        { type: 'pianochords', title: 'Trois couleurs de septième', chords: [{ root: 'C4', q: 'dom7' }, { root: 'C4', q: 'maj7' }, { root: 'C4', q: 'min7' }, { root: 'F4', q: 'dom7' }, { root: 'G4', q: 'dom7' }, { root: 'D4', q: 'min7' }] },
        { type: 'pianochorddrill', title: 'Joue la septième', count: 8, chords: [{ root: 'C4', q: 'dom7' }, { root: 'F4', q: 'dom7' }, { root: 'G4', q: 'dom7' }, { root: 'C4', q: 'maj7' }, { root: 'F4', q: 'maj7' }, { root: 'D4', q: 'min7' }, { root: 'A4', q: 'min7' }] },
        { type: 'text', html: `
          <h3>Le blues en 12 mesures</h3>
          <p>Trois accords, toujours dans le même ordre : quatre mesures de <strong>C7</strong>, deux de <strong>F7</strong>, deux de <strong>C7</strong>, une de <strong>G7</strong>, une de <strong>F7</strong>, deux de <strong>C7</strong>.</p>
          <p>À droite, deux notes suffisent pour faire sonner chaque accord : la <strong>tierce</strong> et la <strong>septième</strong>. Et elles glissent d'une seule touche d'un accord à l'autre !</p>` },
        { type: 'pianosong', title: 'La basse qui marche, main gauche', left: 'C3/5 E3/3 G3/2 A3/1 | F2/5 A2/3 C3/2 D3/1 | G2/5 B2/3 D3/2 E3/1 | C3/5*4', bpm: 90, caption: 'Le même motif sur C, F et G : fondamentale, tierce, quinte, sixte.' },
        { type: 'pianosong', title: 'Blues en Do, la grille complète', right: 'E4+Bb4/14*3 E4+Bb4/14 | E4+Bb4/14*3 E4+Bb4/14 | E4+Bb4/14*3 E4+Bb4/14 | E4+Bb4/14*3 E4+Bb4/14 | Eb4+A4/14*3 Eb4+A4/14 | Eb4+A4/14*3 Eb4+A4/14 | E4+Bb4/14*3 E4+Bb4/14 | E4+Bb4/14*3 E4+Bb4/14 | F4+B4/14*4 | Eb4+A4/14*4 | E4+Bb4/14*3 E4+Bb4/14 | E4+Bb4/14*4', left: 'C3/5 E3/3 G3/2 A3/1 | C3/5 E3/3 G3/2 A3/1 | C3/5 E3/3 G3/2 A3/1 | C3/5 E3/3 G3/2 A3/1 | F2/5 A2/3 C3/2 D3/1 | F2/5 A2/3 C3/2 D3/1 | C3/5 E3/3 G3/2 A3/1 | C3/5 E3/3 G3/2 A3/1 | G2/5 B2/3 D3/2 E3/1 | F2/5 A2/3 C3/2 D3/1 | C3/5 E3/3 G3/2 A3/1 | C3/5*4', bpm: 110, caption: 'Coche « En boucle » : c\'est l\'accompagnement idéal pour improviser.' }
      ]
    },
    {
      id: 'chansons', level: 'expert', duration: '30 min',
      title: 'Accompagner des chansons',
      summary: 'Lire une grille d\'accords et choisir un style de jeu.',
      blocks: [
        { type: 'text', html: `
          <p>Pour des milliers de chansons, une <strong>grille d'accords</strong> suffit : les paroles avec, au-dessus, des lettres comme C, G, Am, F. Voici comment en faire un accompagnement :</p>
          <ol>
            <li><strong>Main gauche</strong> : la fondamentale, seule ou en octave.</li>
            <li><strong>Main droite</strong> : l'accord, au renversement le plus proche du précédent.</li>
            <li>Un <strong>motif rythmique</strong> que tu gardes toute la chanson.</li>
          </ol>
          <p><strong>G/B</strong> se lit « Sol sur Si » : accord de Sol à droite, Si à la basse.</p>` },
        { type: 'progression', root: 'C4', degrees: [1, 5, 6, 4], title: 'La grille pop : I – V – vi – IV', caption: 'En Do : C – G – Am – F.' },
        { type: 'pianosong', title: 'Style 1 : la ballade', right: 'C4+E4+G4/135 C4+E4+G4/135 C4+E4+G4/135 C4+E4+G4/135 | B3+D4+G4/125 B3+D4+G4/125 B3+D4+G4/125 B3+D4+G4/125 | C4+E4+A4/125 C4+E4+A4/125 C4+E4+A4/125 C4+E4+A4/125 | C4+F4+A4/135 C4+F4+A4/135 C4+F4+A4/135 C4+F4+A4/135', left: 'C3/1*4 | G2/4*4 | A2/3*4 | F2/5*4', bpm: 72, caption: 'Un accord par temps, une basse par mesure, de la pédale : simple et efficace.' },
        { type: 'pianosong', title: 'Style 2 : l\'arpège', right: 'C4/1*0.5 E4/2*0.5 G4/5*0.5 E4/2*0.5 C4/1*0.5 E4/2*0.5 G4/5*0.5 E4/2*0.5 | B3/1*0.5 D4/2*0.5 G4/5*0.5 D4/2*0.5 B3/1*0.5 D4/2*0.5 G4/5*0.5 D4/2*0.5 | C4/1*0.5 E4/2*0.5 A4/5*0.5 E4/2*0.5 C4/1*0.5 E4/2*0.5 A4/5*0.5 E4/2*0.5 | C4/1*0.5 F4/3*0.5 A4/5*0.5 F4/3*0.5 C4/1*0.5 F4/3*0.5 A4/5*0.5 F4/3*0.5', left: 'C3/1*4 | G2/4*4 | A2/3*4 | F2/5*4', bpm: 72 },
        { type: 'pianosong', title: 'Style 3 : le rythme pop', right: 'C4+E4+G4/135*1.5 C4+E4+G4/135*1.5 C4+E4+G4/135 | B3+D4+G4/125*1.5 B3+D4+G4/125*1.5 B3+D4+G4/125 | C4+E4+A4/125*1.5 C4+E4+A4/125*1.5 C4+E4+A4/125 | C4+F4+A4/135*1.5 C4+F4+A4/135*1.5 C4+F4+A4/135', left: 'C3/1*4 | G2/4*4 | A2/3*4 | F2/5*4', bpm: 100, caption: '« 1 2 3, 1 2 3, 1 2 » en croches : ce décalage donne tout de suite du mouvement.' },
        { type: 'quiz', questions: [
          { q: 'Que joue la main gauche sur l\'accord Am ?', options: ['Un Do', 'Un La', 'Un Mi'], answer: 1 },
          { q: 'Que signifie C/E ?', options: ['Do ou Mi au choix', 'Accord de Do avec un Mi à la basse', 'Do puis Mi'], answer: 1 },
          { q: 'Quel renversement choisir à droite ?', options: ['Le plus proche de l\'accord précédent', 'Toujours l\'état fondamental', 'Le plus aigu'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'improviser', level: 'expert', duration: 'Libre',
      title: 'Improviser',
      summary: 'Cinq notes qui sonnent toujours bien, et des jeux pour se lancer.',
      blocks: [
        { type: 'text', html: `
          <p>Le plus sûr moyen de commencer : la <strong>gamme pentatonique</strong>. Sur la grille C – G – Am – F, ses cinq notes (Do, Ré, Mi, Sol, La) ne sonnent presque jamais faux.</p>
          <p>Autre astuce : joue <strong>uniquement les touches noires</strong>. Elles forment aussi une pentatonique (Fa♯ majeur) : impossible de se tromper !</p>` },
        { type: 'pianokeys', title: 'Pentatonique de Do majeur', right: 'C4/1 D4/2 E4/3 G4/1 A4/2 C5/3' },
        { type: 'pianokeys', title: 'Gamme blues de Do', right: 'C4/1 Eb4/2 F4/3 F#4/4 G4/1 Bb4/3 C5/4', caption: 'À essayer sur le blues en 12 mesures de la leçon précédente. Fais « glisser » le Mi♭ vers le Mi.' },
        { type: 'text', html: `
          <h3>Des jeux pour débuter</h3>
          <ul>
            <li><strong>Trois notes seulement</strong> : improvise une minute avec Do, Ré, Mi, en ne variant que le rythme.</li>
            <li><strong>Question – réponse</strong> : une petite phrase qui reste en suspens, une autre qui se termine sur Do.</li>
            <li><strong>Respire</strong> : laisse des silences, comme un chanteur.</li>
            <li><strong>Répète</strong> : une erreur jouée deux fois devient une idée.</li>
          </ul>` },
        { type: 'pianofree', title: 'À toi d\'improviser' },
        { type: 'quiz', questions: [
          { q: 'Quelles sont les notes de la pentatonique de Do majeur ?', options: ['Do Ré Mi Sol La', 'Do Mi Fa Sol Si', 'Do Ré Fa La Si'], answer: 0 },
          { q: 'Sur quelle note finir pour une impression de repos en Do ?', options: ['Fa', 'Si', 'Do'], answer: 2 }
        ] }
      ]
    },
    {
      id: 'progresser', level: 'expert', duration: '15 min',
      title: 'Travailler comme un pro',
      summary: 'Une routine efficace, les pièges classiques et des morceaux à viser.',
      blocks: [
        { type: 'text', html: `
          <h3>Une séance de 30 minutes</h3>
          <ol>
            <li><strong>5 min</strong> : gammes et exercices, lentement.</li>
            <li><strong>5 min</strong> : lecture à vue d'un morceau facile et inconnu.</li>
            <li><strong>15 min</strong> : le morceau en cours, en travaillant d'abord <strong>les passages difficiles</strong>.</li>
            <li><strong>5 min</strong> : rejouer un morceau que tu maîtrises, pour le plaisir.</li>
          </ol>
          <h3>Les pièges classiques</h3>
          <ul>
            <li>Toujours reprendre du début : on connaît alors très bien l'intro… et mal la suite.</li>
            <li>Jouer trop vite trop tôt : on répète ses erreurs, donc on les apprend.</li>
            <li>Changer de doigté à chaque fois : choisis-en un, note-le et garde-le.</li>
            <li>Travailler deux heures le dimanche : 20 minutes par jour sont bien plus efficaces.</li>
          </ul>
          <h3>Des morceaux classiques à viser</h3>` },
        { type: 'table', headers: ['Niveau', 'Morceau', 'Compositeur'], rows: [['Facile', 'Menuet en Sol', 'Petzold (longtemps attribué à Bach)'], ['Facile', 'Album pour la jeunesse (extraits)', 'Schumann'], ['Moyen', 'Prélude n° 1 en Do majeur', 'Bach'], ['Moyen', 'Gymnopédie n° 1', 'Satie'], ['Avancé', 'Clair de lune (Suite bergamasque)', 'Debussy'], ['Avancé', 'Nocturne op. 9 n° 2', 'Chopin']] },
        { type: 'pianoread', title: 'Défi de lecture : deux clés, deux octaves chacune', count: 15, items: [{ clef: 'treble', notes: 'C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5' }, { clef: 'bass', notes: 'E2 F2 G2 A2 B2 C3 D3 E3 F3 G3 A3 B3 C4' }] },
        { type: 'pianochorddrill', title: 'Défi d\'accords', count: 12, chords: [{ root: 'C4' }, { root: 'D4' }, { root: 'E4' }, { root: 'F4' }, { root: 'G4' }, { root: 'A4' }, { root: 'Bb4' }, { root: 'C4', q: 'min' }, { root: 'D4', q: 'min' }, { root: 'E4', q: 'min' }, { root: 'A4', q: 'min' }, { root: 'B4', q: 'min' }, { root: 'G4', q: 'dom7' }, { root: 'B4', q: 'dim' }] },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qui fait le plus progresser ?', options: ['2 heures une fois par semaine', '20 minutes chaque jour', 'Jouer uniquement ses morceaux préférés'], answer: 1 },
          { q: 'Par quoi commencer dans un morceau difficile ?', options: ['Toujours par le début', 'Par les passages difficiles, lentement', 'Au tempo final'], answer: 1 }
        ] }
      ]
    }
  ]
});

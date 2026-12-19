/* Parcours : Guitare — des premiers accords à l'improvisation */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'guitare',
  title: 'Guitare',
  icon: '🎸',
  color: '#f4a261',
  tagline: 'Accorder, gratter tes premiers accords, lire une tablature puis improviser : la guitare pas à pas.',
  description: 'Un parcours en 4 niveaux : accorder sa guitare (avec le micro), lire les diagrammes et les tablatures, les accords ouverts, les rythmiques, les mélodies, les accords barrés, le fingerpicking, les power chords, la gamme pentatonique et l\'improvisation blues. Chaque accord, rythmique et tablature peut être écouté, en boucle et au ralenti.',
  banner: { icon: '🎚️', title: 'Accorde ta guitare', text: 'L\'accordeur écoute ta guitare avec le micro de ton téléphone et t\'indique s\'il faut serrer ou desserrer.', href: '#/guitare/accorder' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'La guitare, l\'accordage, les premiers accords et les premières rythmiques.' },
    { id: 'intermediaire', icon: '🎶', title: 'Intermédiaire', description: 'Mélodies en tablature, notes du manche, accords de septième, barrés et arpèges.' },
    { id: 'avance', icon: '🔥', title: 'Avancé', description: 'Power chords, gamme pentatonique, techniques de jeu et accords enrichis.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Harmonie et capodastre, improvisation blues et programme pour progresser.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'decouvrir', level: 'debutant', duration: '10 min',
      title: 'Découvrir la guitare',
      summary: 'Les types de guitare, les parties de l\'instrument, la posture et les cordes.',
      blocks: [
        { type: 'text', html: `
          <h3>Quelle guitare ?</h3>
          <ul>
            <li><strong>La guitare classique</strong> : cordes en nylon, douces pour les doigts, manche large. Idéale pour le fingerpicking et la musique classique.</li>
            <li><strong>La guitare folk</strong> (acoustique) : cordes en métal, son brillant. La plus courante pour accompagner des chansons.</li>
            <li><strong>La guitare électrique</strong> : cordes fines, faciles à appuyer, mais il faut un amplificateur. Pour le rock, le blues, la pop…</li>
          </ul>
          <p>Ce parcours fonctionne avec les trois : les accords et les notes sont les mêmes.</p>
          <h3>Les parties de la guitare</h3>
          <p>La <strong>tête</strong> porte les mécaniques (pour accorder). Le <strong>manche</strong> est découpé en <strong>cases</strong> par des barrettes métalliques, les <strong>frettes</strong>. Le <strong>sillet</strong> est la petite pièce blanche entre la tête et le manche. Le <strong>corps</strong> porte la rosace (ou les micros) et le chevalet.</p>
          <h3>Les cordes</h3>
          <p>On numérote les cordes <strong>de la plus aiguë (1) à la plus grave (6)</strong>. La corde 6 est la plus épaisse, la plus proche de ton visage quand tu joues. Accordage standard, de la 6 à la 1 :</p>` },
        { type: 'table', headers: ['Corde', '6', '5', '4', '3', '2', '1'], rows: [['Note', 'Mi (E) grave', 'La (A)', 'Ré (D)', 'Sol (G)', 'Si (B)', 'Mi (E) aigu']] },
        { type: 'callout', variant: 'tip', title: 'Pour retenir', html: '<p><strong>Mi La Ré Sol Si Mi</strong>, ou en anglais E A D G B E : « <em>Elle A Donné Grand Bal Électrique</em> ».</p>' },
        { type: 'text', html: `
          <h3>La posture</h3>
          <ul>
            <li>Assis, le corps de la guitare posé sur la cuisse droite (pour un droitier), le manche légèrement relevé.</li>
            <li>La main gauche appuie sur les cordes avec le <strong>bout des doigts</strong>, le pouce derrière le manche, le poignet détendu.</li>
            <li>La main droite gratte au-dessus de la rosace, avec les doigts ou un <strong>médiator</strong> (pick) tenu entre le pouce et l'index.</li>
            <li>Gaucher ? On peut jouer sur une guitare de gaucher, ou apprendre « en droitier » : les deux mains travaillent beaucoup de toute façon.</li>
          </ul>` },
        { type: 'quiz', questions: [
          { q: 'Quelle est la corde n° 1 ?', options: ['La plus aiguë (Mi aigu)', 'La plus grave (Mi grave)', 'La corde du milieu'], answer: 0 },
          { q: 'Quelles sont les notes des cordes, de la 6 à la 1 ?', options: ['Mi La Ré Sol Si Mi', 'Do Ré Mi Fa Sol La', 'Mi Si Sol Ré La Mi'], answer: 0 },
          { q: 'Avec quelle partie des doigts appuie-t-on sur les cordes ?', options: ['Le bout des doigts', 'La pulpe à plat', 'Les ongles'], answer: 0 },
          { q: 'Quelle guitare a des cordes en nylon ?', options: ['La classique', 'La folk', 'L\'électrique'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'accorder', level: 'debutant', duration: '10 min',
      title: 'Accorder sa guitare',
      summary: 'L\'accordeur avec le micro, les notes de référence, et la méthode de la 5e case.',
      blocks: [
        { type: 'text', html: `<p>Une guitare se désaccorde tout le temps (chaleur, humidité, cordes neuves) : on l'accorde <strong>à chaque fois qu'on joue</strong>. Tourne la mécanique d'une corde pour la <strong>tendre</strong> (le son monte) ou la <strong>détendre</strong> (le son descend). Tourne doucement, un petit peu à la fois.</p>` },
        { type: 'guitartuner' },
        { type: 'callout', variant: 'tip', title: 'Astuce', html: '<p>Si la note est trop haute, descends d\'abord un peu en dessous puis remonte jusqu\'à la bonne note : la corde tient mieux l\'accord.</p>' },
        { type: 'text', html: `
          <h3>Sans accordeur : la méthode de la 5e case</h3>
          <p>Si la corde 6 est juste, on peut accorder toutes les autres par rapport à elle :</p>
          <ol>
            <li>Appuie sur la corde 6 en <strong>case 5</strong> : c'est un La. La corde 5 à vide doit sonner pareil.</li>
            <li>Corde 5 en case 5 = Ré = corde 4 à vide.</li>
            <li>Corde 4 en case 5 = Sol = corde 3 à vide.</li>
            <li>Corde 3 en <strong>case 4</strong> (attention, l'exception !) = Si = corde 2 à vide.</li>
            <li>Corde 2 en case 5 = Mi = corde 1 à vide.</li>
          </ol>` },
        { type: 'quiz', questions: [
          { q: 'Pour faire monter le son d\'une corde, on…', options: ['La tend (on serre)', 'La détend', 'Appuie plus fort'], answer: 0 },
          { q: 'Dans la méthode de la 5e case, quelle corde fait exception ?', options: ['La corde 3 (case 4)', 'La corde 6', 'La corde 1'], answer: 0 },
          { q: 'Quand faut-il accorder sa guitare ?', options: ['À chaque fois qu\'on joue', 'Une fois par an', 'Seulement si une corde casse'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'lire', level: 'debutant', duration: '15 min',
      title: 'Lire un diagramme et une tablature',
      summary: 'Les deux façons d\'écrire la guitare, sans solfège.',
      blocks: [
        { type: 'text', html: `
          <h3>Le diagramme d'accord</h3>
          <p>C'est une photo du manche <strong>vu de face, guitare debout</strong> : les lignes verticales sont les cordes (la 6, grave, à gauche), les lignes horizontales les frettes. Le trait épais en haut est le sillet.</p>
          <ul>
            <li>Un <strong>rond plein</strong> : où poser un doigt. Le chiffre indique quel doigt (1 index, 2 majeur, 3 annulaire, 4 auriculaire).</li>
            <li><strong>○</strong> au-dessus : la corde est jouée à vide. <strong>×</strong> : on ne la joue pas.</li>
          </ul>` },
        { type: 'guitarchords', chords: ['Em'], title: 'Exemple : Mi mineur (Em)', caption: 'Doigt 2 sur la corde 5, case 2, et doigt 3 sur la corde 4, case 2. Toutes les cordes sont jouées. Clique pour l\'entendre !' },
        { type: 'text', html: `
          <h3>La tablature</h3>
          <p>La tablature (« tab ») a <strong>6 lignes, une par corde</strong>. La ligne du haut est la corde 1 (aiguë, notée e) : c'est l'inverse de ce qu'on voit en baissant les yeux sur la guitare ! Les chiffres indiquent la <strong>case</strong> à jouer (0 = corde à vide), et on lit de gauche à droite.</p>` },
        { type: 'guitartab', title: 'Une tablature simple', tab: '6.0 5.0 4.0 3.0 2.0 1.0*2 - 1.0 2.0 3.0 4.0 5.0 6.0*2', bpm: 80, caption: 'Les six cordes à vide, de la plus grave à la plus aiguë, puis retour. Clique sur « Écouter » : la colonne jouée s\'allume.' },
        { type: 'quiz', questions: [
          { q: 'Dans une tablature, la ligne du haut représente…', options: ['La corde 1 (Mi aigu)', 'La corde 6 (Mi grave)', 'La 1re case'], answer: 0 },
          { q: 'Un « 3 » sur la deuxième ligne de la tablature signifie…', options: ['Corde 2, case 3', 'Corde 3, case 2', 'Doigt 3 sur la corde 2'], answer: 0 },
          { q: 'Un × au-dessus d\'une corde du diagramme signifie…', options: ['Ne pas jouer cette corde', 'La jouer à vide', 'Mettre le doigt 1'], answer: 0 },
          { q: 'Un « 0 » dans une tablature signifie…', options: ['Corde jouée à vide', 'Silence', 'Corde étouffée'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'premiers-accords', level: 'debutant', duration: '25 min',
      title: 'Les premiers accords : Em, Am, E, A, D',
      summary: 'Cinq accords faciles qui permettent déjà de jouer beaucoup de morceaux.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>accord</strong>, c'est plusieurs notes jouées ensemble. Les accords « ouverts » utilisent des cordes à vide : ce sont les plus faciles et ceux qui sonnent le mieux à la guitare.</p>
          <ul>
            <li>Appuie juste <strong>derrière la frette</strong> (côté corps de la guitare), pas au milieu de la case.</li>
            <li>Garde les doigts <strong>bien arrondis</strong>, pour ne pas toucher les cordes voisines.</li>
            <li>Vérifie chaque accord <strong>corde par corde</strong> : si une corde « frise » ou sonne étouffée, ajuste le doigt.</li>
            <li>Les doigts font mal les premières semaines : c'est normal, la corne se forme. Joue un peu chaque jour plutôt que longtemps.</li>
          </ul>` },
        { type: 'guitarchords', chords: ['Em', 'Am', 'E', 'A', 'D'], title: 'Cinq accords ouverts' },
        { type: 'callout', variant: 'key', title: 'Majeur et mineur', html: '<p>Les accords <strong>majeurs</strong> (E, A, D) sonnent joyeux et lumineux, les accords <strong>mineurs</strong> (Em, Am, notés avec un « m ») plus tristes ou mélancoliques. Compare E et Em : un seul doigt change !</p>' },
        { type: 'guitardrill', chords: ['Em', 'Am', 'E', 'A', 'D'], count: 10, title: 'Reconnais l\'accord', prompt: 'Quel est l\'accord représenté ?' },
        { type: 'guitardrill', mode: 'ear', chords: ['Em', 'Am', 'E', 'A'], count: 8, title: 'Majeur ou mineur ?', prompt: 'Écoute l\'accord : joyeux (majeur) ou triste (mineur) ?' }
      ]
    },
    {
      id: 'g-c-dm', level: 'debutant', duration: '25 min',
      title: 'G, C, Dm et changer d\'accord',
      summary: 'Trois accords indispensables et les astuces pour enchaîner sans couper.',
      blocks: [
        { type: 'guitarchords', chords: ['G', 'C', 'Dm'], title: 'Trois nouveaux accords' },
        { type: 'text', html: `
          <h3>Changer d'accord rapidement</h3>
          <ul>
            <li><strong>Le doigt pivot</strong> : si un doigt est au même endroit dans les deux accords, laisse-le en place. De C à Am, les doigts 1 et 2 ne bougent pas !</li>
            <li><strong>Le doigt guide</strong> : si un doigt reste sur la même corde, fais-le glisser sans le soulever.</li>
            <li><strong>Pose tous les doigts en même temps</strong>, comme une « forme », plutôt qu'un par un.</li>
            <li>Entraîne-toi au changement seul, sans gratter : un accord, l'autre, un accord, l'autre… pendant une minute.</li>
          </ul>` },
        { type: 'guitarstrum', chords: ['C', 'Am', 'C', 'Am'], pattern: 'D-D-D-D-', bpm: 60, title: 'Exercice : C ↔ Am (doigts pivots)', caption: 'Un coup vers le bas sur chaque temps, quatre par accord. Les doigts 1 et 2 ne bougent pas entre les deux accords.' },
        { type: 'guitarstrum', chords: ['G', 'C', 'G', 'D'], pattern: 'D-D-D-D-', bpm: 60, title: 'Exercice : G, C, D' },
        { type: 'guitardrill', chords: ['Em', 'Am', 'E', 'A', 'D', 'G', 'C', 'Dm'], count: 10, title: 'Révision : les 8 accords ouverts' }
      ]
    },
    {
      id: 'rythmique', level: 'debutant', duration: '20 min',
      title: 'Les rythmiques de base',
      summary: 'Gratter en rythme : le mouvement de balancier et la rythmique « passe-partout ».',
      blocks: [
        { type: 'text', html: `
          <p>Le secret d'une bonne rythmique : la main droite fait un <strong>mouvement de balancier continu</strong>, bas-haut-bas-haut, à vitesse constante, comme un pendule. Pour créer un rythme, on <strong>touche ou on ne touche pas</strong> les cordes, mais la main ne s'arrête jamais.</p>
          <p>On compte en croches : « <strong>1 et 2 et 3 et 4 et</strong> ». Les chiffres (les temps) sont des coups vers le bas, les « et » des coups vers le haut.</p>` },
        { type: 'guitarstrum', chords: ['G', 'G'], pattern: 'D-D-D-D-', bpm: 70, title: '1. Les quatre temps', caption: 'Un coup vers le bas sur chaque temps. La main remonte entre les coups sans toucher les cordes.' },
        { type: 'guitarstrum', chords: ['G', 'G'], pattern: 'DUDUDUDU', bpm: 60, title: '2. Les croches', caption: 'Bas-haut sans arrêt. Les coups vers le haut sont plus légers et ne touchent que les cordes aiguës.' },
        { type: 'guitarstrum', chords: ['G', 'C', 'D', 'G'], pattern: 'D-DU-UDU', bpm: 70, title: '3. La rythmique « passe-partout »', caption: 'Bas, bas-haut, haut-bas-haut. Le « · » sur le 3 : la main descend sans toucher les cordes. Cette rythmique accompagne d\'innombrables chansons pop et folk.' },
        { type: 'metronome' },
        { type: 'quiz', questions: [
          { q: 'Que fait la main droite entre deux coups ?', options: ['Elle continue son balancier sans s\'arrêter', 'Elle s\'arrête', 'Elle frappe la caisse'], answer: 0 },
          { q: 'Sur les « et », on gratte généralement…', options: ['Vers le haut', 'Vers le bas', 'Jamais'], answer: 0 },
          { q: 'Comment noter la rythmique « bas, bas-haut, haut-bas-haut » ?', options: ['↓ · ↓ ↑ · ↑ ↓ ↑', '↓ ↓ ↓ ↓', '↑ ↑ ↓ ↓'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'enchainements', level: 'debutant', duration: 'Libre',
      title: 'Tes premiers enchaînements',
      summary: 'Les suites d\'accords les plus utilisées de la musique populaire.',
      blocks: [
        { type: 'text', html: `<p>Une poignée d'<strong>enchaînements d'accords</strong> (des « grilles ») revient dans des milliers de chansons. Avec les accords que tu connais déjà, tu peux en jouer une bonne partie ! Joue chaque grille en boucle jusqu'à ce que les changements soient fluides, puis augmente le tempo.</p>` },
        { type: 'guitarstrum', chords: ['G', 'D', 'Em', 'C'], pattern: 'D-DU-UDU', bpm: 70, title: 'La grille pop : G – D – Em – C', caption: 'Peut-être la suite d\'accords la plus utilisée de la pop moderne : tu la reconnaîtras dans beaucoup de chansons.' },
        { type: 'guitarstrum', chords: ['Am', 'G', 'C', 'Em'], pattern: 'D-DU-UDU', bpm: 70, title: 'Une grille mélancolique : Am – G – C – Em' },
        { type: 'guitarstrum', chords: ['C', 'Am', 'Dm', 'G'], pattern: 'D-D-DUDU', bpm: 70, title: 'La grille « années 50 » : C – Am – Dm – G' },
        { type: 'guitarstrum', chords: ['D', 'A', 'Em', 'G'], pattern: 'D-DU-UDU', bpm: 75, title: 'En Ré : D – A – Em – G' },
        { type: 'quiz', questions: [
          { q: 'Que faire quand un changement d\'accord coince ?', options: ['Le travailler seul, lentement, puis accélérer', 'Jouer plus vite', 'Sauter cet accord'], answer: 0 },
          { q: 'Quand augmenter le tempo ?', options: ['Quand les changements sont fluides', 'Dès le début', 'Jamais'], answer: 0 }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'melodies', level: 'intermediaire', duration: '25 min',
      title: 'Jouer des mélodies en tablature',
      summary: 'Trois mélodies traditionnelles pour apprendre à lire les tabs.',
      blocks: [
        { type: 'text', html: `<p>Jouer une mélodie, c'est jouer <strong>une note à la fois</strong>. Une règle simple pour la main gauche : <strong>un doigt par case</strong>. Dans ces morceaux, case 1 = index, case 2 = majeur, case 3 = annulaire. Commence à 50 % de la vitesse !</p>` },
        { type: 'guitartab', title: 'Au clair de la lune', tab: '5.3 5.3 5.3 4.0 4.2*2 4.0*2 5.3 4.2 4.0 4.0 5.3*4', bpm: 100, caption: 'Do (corde 5, case 3), Ré (corde 4 à vide) et Mi (corde 4, case 2) : trois notes suffisent !' },
        { type: 'guitartab', title: 'Frère Jacques', tab: '5.3*2 4.0*2 4.2*2 5.3*2 5.3*2 4.0*2 4.2*2 5.3*2 4.2*2 4.3*2 3.0*4 4.2*2 4.3*2 3.0*4 3.0 3.2 3.0 4.3 4.2*2 5.3*2 3.0 3.2 3.0 4.3 4.2*2 5.3*2 5.3*2 6.3*2 5.3*4 5.3*2 6.3*2 5.3*4', bpm: 110 },
        { type: 'guitartab', title: 'L\'Ode à la joie (Beethoven)', tab: '4.2*2 4.2*2 4.3*2 3.0*2 3.0*2 4.3*2 4.2*2 4.0*2 5.3*2 5.3*2 4.0*2 4.2*2 4.2*3 4.0 4.0*4 4.2*2 4.2*2 4.3*2 3.0*2 3.0*2 4.3*2 4.2*2 4.0*2 5.3*2 5.3*2 4.0*2 4.2*2 4.0*3 5.3 5.3*4', bpm: 110, caption: 'Le thème de la 9e symphonie. Les chiffres plus espacés indiquent des notes plus longues.' },
        { type: 'quiz', questions: [
          { q: 'Quelle règle pour la main gauche en mélodie ?', options: ['Un doigt par case', 'Toujours l\'index', 'Deux doigts par case'], answer: 0 },
          { q: 'Sur quelle corde et quelle case se trouve le Do de ces mélodies ?', options: ['Corde 5, case 3', 'Corde 6, case 3', 'Corde 4, case 2'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'notes-manche', level: 'intermediaire', duration: '25 min',
      title: 'Les notes du manche',
      summary: 'Se repérer sur le manche : demi-tons, octaves, et les notes des cordes 6 et 5.',
      blocks: [
        { type: 'text', html: `
          <p>Chaque case fait monter la note d'un <strong>demi-ton</strong>. Les 12 notes se suivent ainsi : Do, Do♯, Ré, Ré♯, Mi, Fa, Fa♯, Sol, Sol♯, La, La♯, Si, puis Do à nouveau.</p>
          <p>Attention : il n'y a <strong>pas de dièse entre Mi et Fa, ni entre Si et Do</strong>. Ces notes sont collées (un seul demi-ton).</p>
          <p>À la <strong>case 12</strong>, on retrouve les notes des cordes à vide, une octave plus haut : le manche se répète (d'où le double point).</p>` },
        { type: 'guitarneck', show: 'naturals', frets: 12, title: 'Les notes naturelles (sans dièse) sur le manche', caption: 'Clique sur n\'importe quelle case pour entendre la note. Les dièses (♯) sont entre les notes affichées.' },
        { type: 'callout', variant: 'key', title: 'Pourquoi les cordes 6 et 5 ?', html: '<p>Les accords barrés et les power chords ont leur note la plus grave (la <strong>fondamentale</strong>, qui donne son nom à l\'accord) sur la corde 6 ou 5. Connaître ces deux cordes permet de trouver n\'importe quel accord. Repères : corde 6 : <strong>Sol case 3, La case 5, Do case 8</strong> ; corde 5 : <strong>Do case 3, Ré case 5, Mi case 7</strong>.</p>' },
        { type: 'guitarfretdrill', strings: [6], count: 10, title: 'Les notes de la corde 6' },
        { type: 'guitarfretdrill', strings: [5], count: 10, title: 'Les notes de la corde 5' },
        { type: 'guitarfretdrill', mode: 'find', strings: [6, 5], count: 8, title: 'Trouve la note', prompt: 'Clique sur le manche à l\'endroit demandé.' }
      ]
    },
    {
      id: 'septiemes-blues', level: 'intermediaire', duration: '25 min',
      title: 'Les accords de septième et le blues',
      summary: 'E7, A7, D7, G7, C7, B7 et la grille de blues en 12 mesures.',
      blocks: [
        { type: 'text', html: `<p>Un accord de <strong>septième</strong> (noté 7) ajoute une note qui crée une tension : il « appelle » l'accord suivant. Ce sont les accords du <strong>blues</strong>, et ils sont souvent plus faciles que les accords simples !</p>` },
        { type: 'guitarchords', chords: ['E7', 'A7', 'D7', 'G7', 'C7', 'B7'], title: 'Six accords de septième' },
        { type: 'text', html: `
          <h3>Le blues en 12 mesures</h3>
          <p>La grille la plus célèbre de la musique populaire : <strong>12 mesures et 3 accords</strong>, construits sur les degrés I, IV et V de la tonalité. En La : A7 (I), D7 (IV) et E7 (V).</p>` },
        { type: 'table', headers: ['Mesures', '1', '2', '3', '4'], rows: [['1 à 4', 'A7 (I)', 'A7', 'A7', 'A7'], ['5 à 8', 'D7 (IV)', 'D7', 'A7', 'A7'], ['9 à 12', 'E7 (V)', 'D7', 'A7', 'E7']] },
        { type: 'guitarstrum', chords: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], pattern: 'D-D-D-D-', bpm: 90, title: 'Le blues en La', showChords: true },
        { type: 'guitardrill', chords: ['E7', 'A7', 'D7', 'G7', 'C7', 'B7'], count: 10, title: 'Reconnais l\'accord de septième' }
      ]
    },
    {
      id: 'barres', level: 'intermediaire', duration: '30 min',
      title: 'Les accords barrés',
      summary: 'Le barré, F, Bm, et les formes mobiles qui donnent tous les accords.',
      blocks: [
        { type: 'text', html: `
          <p>Dans un <strong>barré</strong>, l'index appuie sur plusieurs cordes à la fois, comme un sillet mobile. C'est l'étape difficile de tout guitariste : il faut quelques semaines de patience !</p>
          <ul>
            <li>Pose l'index <strong>bien droit, juste derrière la frette</strong>, légèrement tourné sur le côté (le côté osseux, vers le haut du manche).</li>
            <li>La force vient du <strong>bras qui tire légèrement vers toi</strong>, pas seulement du pouce qui serre.</li>
            <li>Commence plus haut sur le manche (case 5), où les cordes sont plus souples, puis redescends.</li>
            <li>Débutant ? Il existe un « petit Fa » sur 4 cordes (Fmaj7, ci-dessous) en attendant.</li>
          </ul>` },
        { type: 'guitarchords', chords: ['F', 'Bm', 'F#m', 'Gm', 'Cm', 'Bb', 'Fmaj7'], title: 'Les barrés les plus courants (et le « petit Fa »)' },
        { type: 'callout', variant: 'key', title: 'Les formes mobiles', html: '<p>Le barré F a la même forme que l\'accord E, décalé d\'une case. On peut donc le déplacer partout : la note sous l\'index, sur la corde 6, donne le nom de l\'accord (case 3 = G, case 5 = A, case 8 = C…). De même, Bm est une forme de Am décalée, avec sa fondamentale sur la corde 5. Deux formes × majeur/mineur = <strong>tous les accords</strong> !</p>' },
        { type: 'guitarstrum', chords: ['C', 'F', 'C', 'F'], pattern: 'D-D-D-D-', bpm: 60, title: 'Exercice : passer de C à F' },
        { type: 'guitarstrum', chords: ['Am', 'Bm', 'C', 'Bm'], pattern: 'D-DU-UDU', bpm: 65, title: 'Exercice avec Bm' },
        { type: 'guitardrill', chords: ['F', 'Bm', 'F#m', 'Gm', 'Cm', 'Bb', 'G', 'Am', 'C', 'D'], count: 10, title: 'Reconnais l\'accord' }
      ]
    },
    {
      id: 'arpeges', level: 'intermediaire', duration: '25 min',
      title: 'Les arpèges et le fingerpicking',
      summary: 'Jouer les notes d\'un accord une par une, avec les doigts.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>arpège</strong>, c'est un accord joué note par note. Avec les doigts (fingerpicking), on utilise la notation <strong>p-i-m-a</strong> :</p>
          <ul>
            <li><strong>p</strong> (pouce) : les cordes graves 6, 5 et 4, pour la basse ;</li>
            <li><strong>i</strong> (index) : la corde 3 ;</li>
            <li><strong>m</strong> (majeur) : la corde 2 ;</li>
            <li><strong>a</strong> (annulaire) : la corde 1.</li>
          </ul>
          <p>La main gauche tient l'accord entier pendant tout l'arpège : laisse les notes résonner.</p>` },
        { type: 'guitartab', title: 'Arpège p-i-m-a-m-i sur C – Am – Fmaj7 – G', tab: '5.3 3.0 2.1 1.0 2.1 3.0 2.1 3.0 5.0 3.2 2.1 1.0 2.1 3.2 2.1 3.2 4.3 3.2 2.1 1.0 2.1 3.2 2.1 3.2 6.3 3.0 2.0 1.3 2.0 3.0 2.0 3.0', bpm: 90, caption: 'Le pouce joue la basse (corde 5, 5, 4 puis 6), puis index, majeur, annulaire, majeur, index… Garde chaque accord en place pendant toute la mesure.' },
        { type: 'guitarchords', chords: ['C', 'Am', 'Fmaj7', 'G'], title: 'Les accords de l\'arpège' },
        { type: 'quiz', questions: [
          { q: 'Que joue le pouce (p) ?', options: ['Les basses (cordes 6, 5, 4)', 'La corde 1', 'Toutes les cordes'], answer: 0 },
          { q: 'Dans la notation p-i-m-a, « m » désigne…', options: ['Le majeur', 'Le médiator', 'La main gauche'], answer: 0 },
          { q: 'Pendant un arpège, la main gauche…', options: ['Tient l\'accord entier', 'Lâche les cordes', 'Change de note à chaque fois'], answer: 0 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'power-chords', level: 'avance', duration: '20 min',
      title: 'Les power chords et le palm mute',
      summary: 'L\'accord du rock : deux doigts, une forme, tout le manche.',
      blocks: [
        { type: 'text', html: `
          <p>Le <strong>power chord</strong> (noté 5 : E5, A5, G5) ne contient que la fondamentale et la quinte : ni majeur, ni mineur. Il sonne puissant, surtout avec de la saturation, et c'est la base du rock et du punk.</p>
          <ul>
            <li>Index sur la fondamentale (corde 6 ou 5), annulaire (et auriculaire) deux cases plus loin sur les cordes suivantes.</li>
            <li>La même forme se déplace partout : la case de l'index donne le nom de l'accord.</li>
            <li>Étouffe les autres cordes avec le dessous des doigts de la main gauche.</li>
          </ul>
          <h3>Le palm mute</h3>
          <p>Pose le tranchant de la main droite <strong>sur les cordes, juste devant le chevalet</strong> : le son devient sourd et percussif (« tchk tchk »). Noté P.M. sur les tablatures.</p>` },
        { type: 'guitarchords', chords: ['E5', 'A5', 'G5'], title: 'Trois power chords' },
        { type: 'guitartab', title: 'Un riff rock', tab: '6.0+5.2 - 6.0+5.2 6.3+5.5 - 6.5+5.7*2 - 6.0+5.2 - 6.0+5.2 6.3+5.5 - 6.6+5.8 6.5+5.7*2 -', bpm: 110, caption: 'Power chords sur la corde 6 : E5 (à vide), G5 (case 3), A5 (case 5), A♯5 (case 6). Les deux chiffres d\'une même colonne se jouent ensemble.' },
        { type: 'quiz', questions: [
          { q: 'Quelles notes contient un power chord ?', options: ['La fondamentale et la quinte', 'Trois notes majeures', 'Uniquement la fondamentale'], answer: 0 },
          { q: 'Un power chord est-il majeur ou mineur ?', options: ['Ni l\'un ni l\'autre', 'Majeur', 'Mineur'], answer: 0 },
          { q: 'Où pose-t-on la main pour le palm mute ?', options: ['Sur les cordes, près du chevalet', 'Sur la tête de la guitare', 'Sous le manche'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'pentatonique', level: 'avance', duration: '30 min',
      title: 'La gamme pentatonique et les techniques de jeu',
      summary: 'La gamme des solos, et les hammer-on, pull-off, slides et bends.',
      blocks: [
        { type: 'text', html: `<p>La <strong>gamme pentatonique mineure</strong> n'a que 5 notes (« penta » = cinq). Elle sonne bien sur presque tout, et c'est la gamme de la majorité des solos de rock et de blues. En La : La, Do, Ré, Mi, Sol. Sa position la plus célèbre (la « boîte ») commence à la <strong>case 5</strong>.</p>` },
        { type: 'guitarneck', scale: { root: 'A', type: 'pentamin' }, range: [5, 8], frets: 12, title: 'La pentatonique de La mineur (position 1)', caption: 'Les notes roses sont les La (la fondamentale). Deux notes par corde : index en case 5, annulaire ou auriculaire en case 7 ou 8.' },
        { type: 'guitartab', title: 'La gamme en montant et en descendant', tab: '6.5 6.8 5.5 5.7 4.5 4.7 3.5 3.7 2.5 2.8 1.5 1.8*2 1.5 2.8 2.5 3.7 3.5 4.7 4.5 5.7 5.5 6.8 6.5*2', bpm: 100 },
        { type: 'table', headers: ['Technique', 'Notation', 'Comment'], rows: [
          ['Hammer-on', '5h7', 'Joue la case 5, puis « frappe » la case 7 avec un autre doigt sans regratter.'],
          ['Pull-off', '7p5', 'L\'inverse : le doigt de la case 7 « tire » la corde en se retirant, la case 5 sonne.'],
          ['Slide (glissé)', '5/7', 'Glisse le doigt de la case 5 à la case 7 en gardant la pression.'],
          ['Bend (tiré)', '7b9', 'Pousse la corde vers le haut pour monter la note (ici d\'un ton, jusqu\'au son de la case 9).']
        ] },
        { type: 'guitartab', title: 'Un petit solo dans la gamme', tab: '2.8 2.5 3.7 3.5h7 3.5 4.7 4.5 5.7 3.7b9*3 3.7 3.5 4.7*4', bpm: 90, caption: 'Un hammer-on (3.5h7) et un bend (7b9). La lecture audio du bend est simplifiée : sur ta guitare, la note doit monter progressivement.' },
        { type: 'quiz', questions: [
          { q: 'Combien de notes a une gamme pentatonique ?', options: ['5', '7', '12'], answer: 0 },
          { q: 'Que signifie « 5h7 » dans une tablature ?', options: ['Hammer-on de la case 5 à la 7', 'Case 5 pendant 7 temps', 'Glisser de 5 à 7'], answer: 0 },
          { q: 'Quelles sont les notes de la pentatonique de La mineur ?', options: ['La Do Ré Mi Sol', 'La Si Do Ré Mi', 'Do Ré Mi Sol La'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'accords-enrichis', level: 'avance', duration: '20 min',
      title: 'Les accords enrichis',
      summary: 'sus2, sus4, add9, maj7, m7 : des couleurs pour sortir des accords simples.',
      blocks: [
        { type: 'text', html: `
          <ul>
            <li><strong>sus2 / sus4</strong> (suspendus) : la tierce est remplacée par la seconde ou la quarte. Ni majeur ni mineur, ils créent une attente. Astuce classique : alterner D, Dsus4, D, Dsus2 pour faire « bouger » un accord.</li>
            <li><strong>maj7</strong> : doux et rêveur (pop, jazz, bossa).</li>
            <li><strong>m7</strong> : mineur adouci, très utilisé en soul et en jazz.</li>
            <li><strong>add9</strong> : un accord majeur avec une note en plus, brillant (Cadd9 se joue souvent à la place de C).</li>
          </ul>` },
        { type: 'guitarchords', chords: ['Dsus2', 'Dsus4', 'Asus2', 'Asus4', 'Esus4', 'Cadd9', 'Cmaj7', 'Am7', 'Em7', 'Dm7'], title: 'Dix accords enrichis' },
        { type: 'guitarstrum', chords: ['D', 'Dsus4', 'D', 'Dsus2'], pattern: 'D-DU-UDU', bpm: 75, title: 'Faire vivre un accord : D – Dsus4 – D – Dsus2' },
        { type: 'guitarstrum', chords: ['Cmaj7', 'Fmaj7', 'Cmaj7', 'Fmaj7'], pattern: 'D-DU-UDU', bpm: 70, title: 'Une ambiance douce : Cmaj7 – Fmaj7' },
        { type: 'guitardrill', chords: ['Dsus2', 'Dsus4', 'Asus2', 'Asus4', 'Cadd9', 'Cmaj7', 'Am7', 'Dm7'], count: 10, title: 'Reconnais l\'accord enrichi' }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'harmonie-capo', level: 'expert', duration: '20 min',
      title: 'L\'harmonie et le capodastre',
      summary: 'Pourquoi certains accords vont ensemble, et comment changer de tonalité.',
      blocks: [
        { type: 'text', html: `
          <p>Dans une tonalité majeure, on peut construire un accord sur chaque note de la gamme. En Do majeur : <strong>C, Dm, Em, F, G, Am, B°</strong>. En Sol majeur : <strong>G, Am, Bm, C, D, Em, F♯°</strong>. On les numérote en chiffres romains (I, ii, iii, IV, V, vi, vii°) : les majuscules sont les accords majeurs.</p>
          <p>Les accords <strong>I, IV, V et vi</strong> sont les plus utilisés. La grille pop G – D – Em – C, c'est I – V – vi – IV en Sol !</p>` },
        { type: 'table', headers: ['Tonalité', 'I', 'ii', 'iii', 'IV', 'V', 'vi'], rows: [
          ['Do', 'C', 'Dm', 'Em', 'F', 'G', 'Am'], ['Sol', 'G', 'Am', 'Bm', 'C', 'D', 'Em'], ['Ré', 'D', 'Em', 'F♯m', 'G', 'A', 'Bm'], ['La', 'A', 'Bm', 'C♯m', 'D', 'E', 'F♯m'], ['Mi', 'E', 'F♯m', 'G♯m', 'A', 'B', 'C♯m']
        ] },
        { type: 'text', html: `
          <h3>Le capodastre</h3>
          <p>Le <strong>capo</strong> est une pince qui fait un barré sur toute une case : il remonte toutes les cordes. Avec le capo en case 2, une forme de G sonne <strong>A</strong> (deux demi-tons plus haut). On garde les accords faciles tout en jouant dans la tonalité d'un chanteur ou d'un enregistrement.</p>` },
        { type: 'quiz', questions: [
          { q: 'Quels sont les accords I, IV et V en Sol majeur ?', options: ['G, C, D', 'G, D, Em', 'C, F, G'], answer: 0 },
          { q: 'En Do majeur, l\'accord vi est…', options: ['Am', 'A', 'Dm'], answer: 0 },
          { q: 'Capo en case 2, une forme de C sonne…', options: ['D', 'C♯', 'E'], answer: 0 },
          { q: 'Capo en case 3, une forme d\'Em sonne…', options: ['Gm', 'Fm', 'Em'], answer: 0 },
          { q: 'G – D – Em – C en degrés, c\'est…', options: ['I – V – vi – IV', 'I – IV – V – I', 'ii – V – I – vi'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'improviser', level: 'expert', duration: 'Libre',
      title: 'Improviser sur un blues',
      summary: 'Utilise la pentatonique pour improviser sur la grille de blues.',
      blocks: [
        { type: 'text', html: `
          <p>Improviser, c'est <strong>parler avec la guitare</strong>. Sur un blues en La, toutes les notes de la pentatonique de La mineur (case 5) fonctionnent. Lance la grille ci-dessous en boucle et joue par-dessus avec ta guitare :</p>
          <ul>
            <li><strong>Joue peu de notes</strong> et laisse des silences : une phrase, une pause, une réponse.</li>
            <li><strong>Répète</strong> une petite idée avec des variations : c'est ce qui donne une impression de mélodie.</li>
            <li><strong>Termine tes phrases sur un La</strong> (la fondamentale) : elles sonneront « finies ».</li>
            <li>Ajoute peu à peu les techniques : bends, slides, hammer-on… et la « blue note » (Mi♭, qui s'écrit aussi Ré♯ : case 6 sur la corde 5 ou case 8 sur la corde 3).</li>
          </ul>` },
        { type: 'guitarstrum', chords: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], pattern: 'D-DUD-DU', bpm: 80, title: 'Fond de blues en La (en boucle)', showChords: false, caption: 'Lance la grille, prends ta guitare et improvise avec la pentatonique ci-dessous.' },
        { type: 'guitarneck', scale: { root: 'A', type: 'blues' }, range: [5, 8], frets: 12, title: 'La gamme blues de La (pentatonique + blue note)' },
        { type: 'quiz', questions: [
          { q: 'Quel est le meilleur conseil pour débuter en improvisation ?', options: ['Jouer peu de notes et laisser des silences', 'Jouer le plus vite possible', 'Ne jamais répéter une idée'], answer: 0 },
          { q: 'Sur quelle note terminer ses phrases sur un blues en La ?', options: ['La', 'Si', 'Fa'], answer: 0 },
          { q: 'Qu\'est-ce que la « blue note » ajoutée à la pentatonique ?', options: ['La quinte diminuée (Mi♭ en La)', 'Une note jouée sur une corde bleue', 'La tierce majeure'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'progresser', level: 'expert', duration: '10 min',
      title: 'Comment progresser',
      summary: 'Une routine d\'entraînement, l\'oreille, et la suite du chemin.',
      blocks: [
        { type: 'text', html: `
          <h3>Une routine de 20 minutes par jour</h3>
          <ol>
            <li><strong>3 min</strong> : accorder et s'échauffer (gammes lentes, un doigt par case).</li>
            <li><strong>5 min</strong> : technique (changements d'accords difficiles, barrés), avec le métronome.</li>
            <li><strong>10 min</strong> : un vrai morceau, en entier, même lentement.</li>
            <li><strong>2 min</strong> : improviser ou jouer pour le plaisir.</li>
          </ol>
          <h3>Les conseils qui font la différence</h3>
          <ul>
            <li><strong>Le métronome est ton meilleur ami</strong> : lentement et proprement, puis +5 à chaque fois que c'est parfait.</li>
            <li><strong>Enregistre-toi</strong> avec ton téléphone : on entend bien mieux ses erreurs en réécoutant.</li>
            <li><strong>Joue avec d'autres</strong> : un ami, un groupe, une jam. C'est la meilleure école de rythme.</li>
            <li><strong>Travaille ton oreille</strong> : essaie de retrouver des mélodies connues à l'oreille sur une seule corde.</li>
          </ul>` },
        { type: 'guitardrill', mode: 'ear', chords: ['C', 'Am', 'G', 'Em', 'D', 'Dm', 'A', 'E'], count: 10, title: 'Défi d\'oreille : majeur ou mineur ?' },
        { type: 'guitarfretdrill', strings: [6, 5, 4], count: 12, title: 'Défi du manche : cordes 6, 5 et 4' },
        { type: 'quiz', questions: [
          { q: 'Comment utiliser le métronome pour progresser ?', options: ['Lentement et proprement, puis augmenter peu à peu', 'Toujours au tempo maximum', 'Ne jamais l\'utiliser'], answer: 0 },
          { q: 'Pourquoi s\'enregistrer ?', options: ['On entend mieux ses erreurs en réécoutant', 'Pour publier en ligne', 'Ça n\'aide pas'], answer: 0 }
        ] }
      ]
    }
  ]
});

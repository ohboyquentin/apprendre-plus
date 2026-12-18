/* Parcours : Musique — du solfège de base à l'harmonie */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'musique',
  title: 'Musique',
  icon: '🎵',
  color: '#f472b6',
  tagline: 'Lire les notes, comprendre les gammes et les accords, et entraîner ton oreille.',
  description: 'Un parcours en 4 niveaux avec du son : portée et clavier interactifs, lecture de notes, rythme, gammes, accords, harmonie et entraînement de l\'oreille. Pense à activer le son !',
  banner: { icon: '🎧', title: 'Entraînement de l\'oreille', text: 'Intervalles, accords, gammes et cadences : des séries d\'exercices sonores pour reconnaître ce que tu entends.', href: '#/musique/oreille' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant : lire la musique', description: 'Les notes, le clavier, la portée, les clés et le rythme.' },
    { id: 'intermediaire', icon: '🎹', title: 'Intermédiaire : gammes et accords', description: 'Tons et demi-tons, gamme majeure, intervalles, tonalités, gammes mineures et accords.' },
    { id: 'avance', icon: '🧠', title: 'Avancé : l\'harmonie', description: 'Accords d\'une tonalité, progressions, septièmes, renversements, modes et rythmes avancés.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Cadences, modulation, harmonie jazz, composition et entraînement de l\'oreille.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'notes', level: 'debutant', duration: '10 min',
      title: 'Les 7 notes',
      summary: 'Do, ré, mi, fa, sol, la, si… et leurs noms anglais.',
      blocks: [
        { type: 'text', html: `
          <p>La musique occidentale utilise <strong>7 notes</strong> qui se répètent en boucle, de plus en plus aiguës :</p>
          <p style="font-size:1.3rem"><strong>Do – Ré – Mi – Fa – Sol – La – Si</strong> – Do – Ré…</p>
          <p>De un Do au Do suivant, on parcourt une <strong>octave</strong> : les deux Do ont le même « nom » car le second vibre exactement deux fois plus vite que le premier. Notre oreille les entend comme la même note, plus aiguë.</p>` },
        { type: 'notes', title: 'La gamme de Do', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], caption: 'Clique sur « Écouter ». Tu peux aussi jouer sur le clavier.' },
        { type: 'table', headers: ['Français', 'Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'], rows: [['Anglais / international', 'C', 'D', 'E', 'F', 'G', 'A', 'B']] },
        { type: 'callout', variant: 'tip', title: 'Pourquoi des lettres ?', html: '<p>Les pays anglophones et germaniques utilisent des lettres, qui commencent au La (A). Tu les retrouveras partout : grilles d\'accords, tablatures de guitare, logiciels de musique. Retiens : <strong>A = La, C = Do</strong>.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle note vient après Sol ?', options: ['Fa', 'La', 'Si'], answer: 1 },
          { q: 'Comment s\'appelle Do en notation anglaise ?', options: ['A', 'C', 'D'], answer: 1 },
          { q: 'Qu\'est-ce qu\'une octave ?', options: ['La distance entre deux notes de même nom', 'Un groupe de 8 musiciens', 'Une note très aiguë'], answer: 0 },
          { q: 'Que vaut « G » ?', options: ['Sol', 'Fa', 'La'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'clavier', level: 'debutant', duration: '10 min',
      title: 'Se repérer sur le clavier',
      summary: 'Touches blanches, touches noires et la position du Do.',
      blocks: [
        { type: 'text', html: `
          <p>Le clavier du piano est la meilleure façon de <strong>voir</strong> la musique. Les touches noires sont groupées par <strong>2</strong> et par <strong>3</strong> :</p>
          <ul>
            <li>Le <strong>Do</strong> est la touche blanche juste à gauche d'un groupe de <strong>2</strong> touches noires.</li>
            <li>Le <strong>Fa</strong> est juste à gauche d'un groupe de <strong>3</strong> touches noires.</li>
            <li>Les touches blanches suivent l'ordre Do, Ré, Mi, Fa, Sol, La, Si, puis ça recommence.</li>
          </ul>
          <p>Le Do au milieu du piano s'appelle le <strong>do central</strong> (Do3 en France, C4 dans la convention internationale).</p>` },
        { type: 'notes', title: 'Les Do sur deux octaves', notes: ['C4', 'C5'], from: 'C4', to: 'B5', caption: 'Repère la position des Do par rapport aux groupes de deux touches noires.' },
        { type: 'keydrill', prompt: 'Clique sur la touche correspondant à la note demandée.', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'] },
        { type: 'quiz', questions: [
          { q: 'Le Do se trouve juste à gauche…', options: ['D\'un groupe de 2 touches noires', 'D\'un groupe de 3 touches noires', 'D\'une touche blanche'], answer: 0 },
          { q: 'Combien de touches (blanches et noires) y a-t-il dans une octave ?', options: ['7', '8', '12'], answer: 2 }
        ] }
      ]
    },
    {
      id: 'portee-cle-sol', level: 'debutant', duration: '20 min',
      title: 'La portée et la clé de sol',
      summary: 'Lire les notes sur les lignes et les interlignes.',
      blocks: [
        { type: 'text', html: `
          <p>La <strong>portée</strong> est composée de <strong>5 lignes</strong> et de <strong>4 interlignes</strong>. Plus la note est haute sur la portée, plus elle est aiguë. Chaque position (ligne ou interligne) correspond à la note suivante.</p>
          <p>La <strong>clé de sol</strong> 𝄞 s'enroule autour de la <strong>2e ligne</strong> (en partant du bas) : cette ligne est le <strong>Sol</strong>. Toutes les autres notes s'en déduisent.</p>
          <h3>Les repères en clé de sol</h3>
          <ul>
            <li>Lignes (de bas en haut) : <strong>Mi – Sol – Si – Ré – Fa</strong>.</li>
            <li>Interlignes : <strong>Fa – La – Do – Mi</strong>.</li>
            <li>Le do central est <strong>sous</strong> la portée, sur une petite ligne supplémentaire.</li>
          </ul>` },
        { type: 'notes', title: 'Les lignes en clé de sol', notes: ['E4', 'G4', 'B4', 'D5', 'F5'], gap: 52 },
        { type: 'notes', title: 'Les interlignes', notes: ['F4', 'A4', 'C5', 'E5'], gap: 52 },
        { type: 'notes', title: 'Du do central au do aigu', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'] },
        { type: 'notedrill', clef: 'treble', from: 'C4', to: 'A5', prompt: 'Lis la note et choisis son nom. Astuce : repère d\'abord le Sol (2e ligne).' },
        { type: 'callout', variant: 'tip', title: 'Pour progresser', html: '<p>Fais une série par jour pendant une semaine. Au début, compte à partir d\'une note repère (Sol, Do central, Do aigu au 3e interligne) ; peu à peu, tu reconnaîtras les notes directement.</p>' }
      ]
    },
    {
      id: 'cle-fa', level: 'debutant', duration: '15 min',
      title: 'La clé de fa',
      summary: 'Lire les notes graves (main gauche du piano, basse, violoncelle).',
      blocks: [
        { type: 'text', html: `
          <p>La <strong>clé de fa</strong> 𝄢 sert aux notes graves. Ses deux points entourent la <strong>4e ligne</strong> : c'est le <strong>Fa</strong> (sous le do central).</p>
          <ul>
            <li>Lignes (de bas en haut) : <strong>Sol – Si – Ré – Fa – La</strong>.</li>
            <li>Interlignes : <strong>La – Do – Mi – Sol</strong>.</li>
            <li>Le do central est <strong>au-dessus</strong> de la portée, sur une ligne supplémentaire.</li>
          </ul>` },
        { type: 'notes', title: 'Les lignes en clé de fa', clef: 'bass', notes: ['G2', 'B2', 'D3', 'F3', 'A3'], gap: 52 },
        { type: 'notes', title: 'Du do grave au do central', clef: 'bass', notes: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'] },
        { type: 'notedrill', clef: 'bass', from: 'E2', to: 'C4', prompt: 'Lis la note en clé de fa.' },
        { type: 'quiz', questions: [
          { q: 'Quelle note est sur la 4e ligne en clé de fa ?', options: ['Sol', 'Fa', 'Do'], answer: 1 },
          { q: 'Où est le do central en clé de fa ?', options: ['Au-dessus de la portée', 'Au milieu', 'Sous la portée'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'rythme', level: 'debutant', duration: '20 min',
      title: 'Le rythme : durées, mesures et tempo',
      summary: 'Ronde, blanche, noire, croche, silences et mesures.',
      blocks: [
        { type: 'table', headers: ['Figure', 'Durée (en temps, mesure à 4/4)', 'Silence équivalent'], rows: [
          ['Ronde', '4 temps', 'Pause'],
          ['Blanche', '2 temps', 'Demi-pause'],
          ['Noire', '1 temps', 'Soupir'],
          ['Croche', '½ temps', 'Demi-soupir'],
          ['Double croche', '¼ de temps', 'Quart de soupir']
        ] },
        { type: 'text', html: `
          <h3>La mesure</h3>
          <p>La musique est découpée en <strong>mesures</strong> de même durée, séparées par des barres. Le <strong>chiffrage</strong> au début de la portée indique :</p>
          <ul>
            <li>le chiffre du haut : le <strong>nombre de temps</strong> par mesure ;</li>
            <li>le chiffre du bas : l'unité de temps (4 = la noire).</li>
          </ul>
          <p><strong>4/4</strong> (le plus courant : pop, rock), <strong>3/4</strong> (la valse), <strong>2/4</strong> (la marche).</p>
          <h3>Le point</h3>
          <p>Un point après une note <strong>ajoute la moitié de sa durée</strong> : une blanche pointée vaut 3 temps, une noire pointée 1 temps et demi.</p>` },
        { type: 'rhythm', title: 'Noires et blanches', pattern: ['q', 'q', 'h', 'q', 'q', 'q', 'q', 'w'], bpm: 80, caption: 'Une mesure de décompte, puis le rythme. Frappe dans tes mains en même temps !' },
        { type: 'rhythm', title: 'Avec des croches', pattern: ['q', 'e', 'e', 'q', 'q', 'e', 'e', 'e', 'e', 'h'], bpm: 80 },
        { type: 'rhythm', title: 'Silences et notes pointées', pattern: ['h.', 'q', 'q', 'qr', 'q', 'qr', 'q.', 'e', 'h'], bpm: 76 },
        { type: 'text', html: `<h3>Le tempo</h3><p>Le <strong>tempo</strong> est la vitesse des temps, en battements par minute (BPM). Entraîne-toi avec le métronome : compte « 1, 2, 3, 4 » en accentuant le premier temps.</p>` },
        { type: 'metronome' },
        { type: 'quiz', questions: [
          { q: 'Combien de noires dans une ronde ?', options: ['2', '4', '8'], answer: 1 },
          { q: 'Combien vaut une blanche pointée ?', options: ['2 temps', '3 temps', '4 temps'], answer: 1 },
          { q: 'En 3/4, combien y a-t-il de temps par mesure ?', options: ['3', '4', '7'], answer: 0 },
          { q: 'Comment s\'appelle le silence d\'un temps ?', options: ['La pause', 'Le soupir', 'Le demi-soupir'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'alterations', level: 'debutant', duration: '15 min',
      title: 'Dièses, bémols et demi-tons',
      summary: 'Les touches noires, les altérations et la distance entre les notes.',
      blocks: [
        { type: 'text', html: `
          <h3>Ton et demi-ton</h3>
          <p>Le <strong>demi-ton</strong> est la plus petite distance entre deux notes : deux touches voisines du clavier (blanche ou noire). Deux demi-tons font un <strong>ton</strong>.</p>
          <p>Entre les touches blanches, il y a un ton… sauf entre <strong>Mi–Fa</strong> et <strong>Si–Do</strong>, où il n'y a qu'un demi-ton (pas de touche noire entre elles).</p>
          <h3>Les altérations</h3>
          <ul>
            <li>Le <strong>dièse ♯</strong> monte la note d'un demi-ton.</li>
            <li>Le <strong>bémol ♭</strong> la baisse d'un demi-ton.</li>
            <li>Le <strong>bécarre ♮</strong> annule une altération.</li>
          </ul>
          <p>Une même touche noire a donc deux noms : <strong>Do♯ = Ré♭</strong>, <strong>Fa♯ = Sol♭</strong>… On parle de notes <strong>enharmoniques</strong>.</p>
          <p>Une altération écrite devant une note reste valable <strong>jusqu'à la fin de la mesure</strong>.</p>` },
        { type: 'notes', title: 'Do, Do♯, Ré, Ré♯, Mi : des demi-tons', notes: ['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4'] },
        { type: 'scale', root: 'C4', scale: 'chromatic', title: 'La gamme chromatique : tous les demi-tons', caption: 'En montant, on utilise plutôt les dièses ; en descendant, les bémols.' },
        { type: 'notedrill', clef: 'treble', from: 'C4', to: 'G5', accidentals: true, title: 'Lis les notes altérées', prompt: 'Attention aux dièses et aux bémols !' },
        { type: 'quiz', questions: [
          { q: 'Entre quelles notes n\'y a-t-il qu\'un demi-ton ?', options: ['Do–Ré et Fa–Sol', 'Mi–Fa et Si–Do', 'Sol–La et La–Si'], answer: 1 },
          { q: 'Quelle note est identique à Sol♭ ?', options: ['Fa♯', 'Sol♯', 'La♭'], answer: 0 },
          { q: 'Combien de temps dure l\'effet d\'un dièse écrit devant une note ?', options: ['Une seule note', 'Jusqu\'à la fin de la mesure', 'Tout le morceau'], answer: 1 }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'gamme-majeure', level: 'intermediaire', duration: '15 min',
      title: 'La gamme majeure',
      summary: 'La formule T T ½ T T T ½ et comment construire n\'importe quelle gamme majeure.',
      blocks: [
        { type: 'text', html: `
          <p>Une gamme majeure suit toujours la même suite d'écarts :</p>
          <p style="font-size:1.25rem;text-align:center"><strong>Ton – Ton – ½ ton – Ton – Ton – Ton – ½ ton</strong></p>
          <p>Sur les touches blanches, cette formule tombe juste en partant de Do. Pour partir d'une autre note, il faut ajouter des altérations. Règle d'écriture : on utilise <strong>chaque lettre une seule fois</strong> (on écrit Si♭ et pas La♯ dans la gamme de Fa).</p>` },
        { type: 'scale', root: 'C4', scale: 'major', caption: 'La formule apparaît sous les noms des notes (T = ton, ½ = demi-ton).' },
        { type: 'scale', root: 'G4', scale: 'major', caption: 'Pour respecter la formule, il faut un Fa♯.' },
        { type: 'scale', root: 'F4', scale: 'major', caption: 'Ici, il faut un Si♭.' },
        { type: 'scale', root: 'D4', scale: 'major', caption: 'Deux dièses : Fa♯ et Do♯.' },
        { type: 'callout', variant: 'key', title: 'Le nom des degrés', html: '<p>Chaque note de la gamme a un numéro (degré) et un nom : I tonique, II sus-tonique, III médiante, IV sous-dominante, <strong>V dominante</strong>, VI sus-dominante, VII sensible (un demi-ton sous la tonique). La tonique, la sous-dominante et la dominante sont les plus importantes.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle est la formule de la gamme majeure ?', options: ['T T ½ T T T ½', 'T ½ T T ½ T T', 'T T T ½ T T ½'], answer: 0 },
          { q: 'Quelle altération contient la gamme de Sol majeur ?', options: ['Si♭', 'Fa♯', 'Do♯'], answer: 1 },
          { q: 'Comment s\'appelle le 5e degré ?', options: ['La tonique', 'La dominante', 'La sensible'], answer: 1 },
          { q: 'Dans la gamme de Fa majeur, on écrit…', options: ['La♯', 'Si♭'], answer: 1, explain: 'Chaque lettre n\'apparaît qu\'une fois : Fa Sol La Si♭ Do Ré Mi.' }
        ] }
      ]
    },
    {
      id: 'intervalles', level: 'intermediaire', duration: '25 min',
      title: 'Les intervalles',
      summary: 'Nommer et reconnaître à l\'oreille la distance entre deux notes.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>intervalle</strong> est la distance entre deux notes. Son nom a deux parties :</p>
          <ul>
            <li>un <strong>nombre</strong> : on compte les lettres, les deux notes comprises (Do→Mi = Do, Ré, Mi = <strong>tierce</strong>) ;</li>
            <li>une <strong>qualité</strong> : majeure, mineure, juste, augmentée ou diminuée, selon le nombre de demi-tons.</li>
          </ul>` },
        { type: 'table', headers: ['Intervalle', 'Demi-tons', 'Exemple depuis Do', 'Un air pour le reconnaître (en montant)'], rows: [
          ['Seconde mineure', '1', 'Do – Ré♭', '« Les Dents de la mer »'],
          ['Seconde majeure', '2', 'Do – Ré', '« Frère Jacques » (1res notes)'],
          ['Tierce mineure', '3', 'Do – Mi♭', 'Ambiance triste'],
          ['Tierce majeure', '4', 'Do – Mi', '« Oh When the Saints »'],
          ['Quarte juste', '5', 'Do – Fa', '« La Marseillaise » (« Allons »)'],
          ['Triton', '6', 'Do – Fa♯', '« Les Simpson » (début)'],
          ['Quinte juste', '7', 'Do – Sol', '« Star Wars » (thème principal)'],
          ['Sixte majeure', '9', 'Do – La', '« My Bonnie »'],
          ['Septième mineure', '10', 'Do – Si♭', '« Star Trek » (série originale)'],
          ['Octave', '12', 'Do – Do', '« Somewhere Over the Rainbow »']
        ] },
        { type: 'notes', title: 'Tierce majeure (Do–Mi) et tierce mineure (Do–Mi♭)', events: [['C4'], ['E4'], ['C4', 'E4'], ['C4'], ['Eb4'], ['C4', 'Eb4']], nameRow: ['Do', 'Mi', 'Do+Mi', 'Do', 'Mi♭', 'Do+Mi♭'], caption: 'La tierce majeure sonne « joyeuse », la tierce mineure « triste ».' },
        { type: 'eardrill', kind: 'interval', items: [4, 7, 12], title: 'Niveau 1 : tierce majeure, quinte, octave' },
        { type: 'eardrill', kind: 'interval', items: [2, 3, 4, 5, 7, 12], title: 'Niveau 2 : secondes, tierces, quarte, quinte, octave' },
        { type: 'quiz', questions: [
          { q: 'Combien de demi-tons dans une quinte juste ?', options: ['5', '7', '8'], answer: 1 },
          { q: 'Do → Mi est une…', options: ['Seconde', 'Tierce', 'Quarte'], answer: 1 },
          { q: 'Quel intervalle partage l\'octave en deux moitiés égales ?', options: ['La quinte', 'Le triton', 'La quarte'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'tonalites', level: 'intermediaire', duration: '20 min',
      title: 'Tonalités, armures et cycle des quintes',
      summary: 'Lire une armure et connaître les 15 tonalités majeures.',
      blocks: [
        { type: 'text', html: `
          <p>Plutôt que d'écrire les mêmes altérations devant chaque note, on les place une fois pour toutes au début de chaque ligne : c'est l'<strong>armure</strong>. Elle indique la <strong>tonalité</strong> du morceau.</p>
          <h3>L'ordre des altérations</h3>
          <ul>
            <li>Dièses : <strong>Fa – Do – Sol – Ré – La – Mi – Si</strong>.</li>
            <li>Bémols : l'ordre inverse, <strong>Si – Mi – La – Ré – Sol – Do – Fa</strong>.</li>
          </ul>
          <h3>Trouver la tonalité</h3>
          <ul>
            <li>Avec des dièses : la tonique est <strong>un demi-ton au-dessus du dernier dièse</strong> (dernier dièse Fa♯ → Sol majeur).</li>
            <li>Avec des bémols : la tonique est <strong>l'avant-dernier bémol</strong> (Si♭, Mi♭ → Si♭ majeur). Exception : 1 bémol = Fa majeur.</li>
          </ul>` },
        { type: 'table', headers: ['Altérations', 'Majeur', 'Mineur relatif', 'Altérations', 'Majeur', 'Mineur relatif'], rows: [
          ['0', 'Do', 'La', '', '', ''],
          ['1♯', 'Sol', 'Mi', '1♭', 'Fa', 'Ré'],
          ['2♯', 'Ré', 'Si', '2♭', 'Si♭', 'Sol'],
          ['3♯', 'La', 'Fa♯', '3♭', 'Mi♭', 'Do'],
          ['4♯', 'Mi', 'Do♯', '4♭', 'La♭', 'Fa'],
          ['5♯', 'Si', 'Sol♯', '5♭', 'Ré♭', 'Si♭'],
          ['6♯', 'Fa♯', 'Ré♯', '6♭', 'Sol♭', 'Mi♭'],
          ['7♯', 'Do♯', 'La♯', '7♭', 'Do♭', 'La♭']
        ] },
        { type: 'callout', variant: 'key', title: 'Le cycle des quintes', html: '<p>En montant de quinte en quinte (Do → Sol → Ré → La…), on ajoute un dièse à chaque fois. En descendant de quinte en quinte (Do → Fa → Si♭ → Mi♭…), on ajoute un bémol. Les tonalités voisines sur ce cycle sonnent proches : c\'est la carte des modulations.</p>' },
        { type: 'keysigdrill', max: 4, title: 'Armures jusqu\'à 4 altérations' },
        { type: 'keysigdrill', max: 7, title: 'Toutes les armures (majeur)' },
        { type: 'quiz', questions: [
          { q: 'Quel est le premier dièse de l\'armure ?', options: ['Do♯', 'Fa♯', 'Sol♯'], answer: 1 },
          { q: 'Armure à 3 bémols : quelle tonalité majeure ?', options: ['Mi♭ majeur', 'La♭ majeur', 'Si♭ majeur'], answer: 0 },
          { q: 'Quel est le relatif mineur de Do majeur ?', options: ['Do mineur', 'La mineur', 'Mi mineur'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'gammes-mineures', level: 'intermediaire', duration: '15 min',
      title: 'Les gammes mineures',
      summary: 'Naturelle, harmonique et mélodique : trois couleurs du mode mineur.',
      blocks: [
        { type: 'text', html: `
          <p>Chaque gamme majeure a une <strong>relative mineure</strong> qui utilise les mêmes notes mais commence au <strong>6e degré</strong> (La mineur pour Do majeur). Elle a donc la même armure.</p>` },
        { type: 'scale', root: 'A3', scale: 'minor', caption: 'Mineure naturelle : les mêmes notes que Do majeur. Formule T ½ T T ½ T T.' },
        { type: 'scale', root: 'A3', scale: 'harmonic', caption: 'Mineure harmonique : le 7e degré est haussé (Sol♯) pour créer une sensible. Le saut Fa–Sol♯ (un ton et demi) lui donne une couleur orientale.' },
        { type: 'scale', root: 'A3', scale: 'melodic', caption: 'Mineure mélodique : 6e et 7e degrés haussés en montant (en musique classique, on redescend souvent avec la mineure naturelle).' },
        { type: 'eardrill', kind: 'scale', items: ['major', 'minor', 'harmonic'], title: 'Majeure ou mineure ?' },
        { type: 'quiz', questions: [
          { q: 'Sur quel degré de la gamme majeure commence sa relative mineure ?', options: ['Le 3e', 'Le 5e', 'Le 6e'], answer: 2 },
          { q: 'Qu\'est-ce qui distingue la mineure harmonique ?', options: ['Le 7e degré haussé', 'Le 3e degré haussé', 'Elle n\'a que 5 notes'], answer: 0 },
          { q: 'Quel est le relatif mineur de Sol majeur ?', options: ['Mi mineur', 'Ré mineur', 'Si mineur'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'accords', level: 'intermediaire', duration: '20 min',
      title: 'Les accords de trois sons',
      summary: 'Majeur, mineur, diminué et augmenté : construire et reconnaître les triades.',
      blocks: [
        { type: 'text', html: `
          <p>Un <strong>accord</strong> est un ensemble de notes jouées ensemble. L'accord de base, la <strong>triade</strong>, empile deux tierces au-dessus d'une note appelée <strong>fondamentale</strong> : fondamentale, tierce, quinte.</p>` },
        { type: 'table', headers: ['Accord', 'Tierces empilées', 'Demi-tons', 'Exemple', 'Symbole'], rows: [
          ['Majeur', 'majeure + mineure', '0 – 4 – 7', 'Do Mi Sol', 'C (Do)'],
          ['Mineur', 'mineure + majeure', '0 – 3 – 7', 'Do Mi♭ Sol', 'Cm (Dom)'],
          ['Diminué', 'mineure + mineure', '0 – 3 – 6', 'Do Mi♭ Sol♭', 'C° / Cdim'],
          ['Augmenté', 'majeure + majeure', '0 – 4 – 8', 'Do Mi Sol♯', 'C+ / Caug']
        ] },
        { type: 'chord', root: 'C4', chord: 'maj' },
        { type: 'chord', root: 'C4', chord: 'min' },
        { type: 'chord', root: 'B3', chord: 'dim', caption: 'L\'accord diminué sonne tendu, instable.' },
        { type: 'chord', root: 'C4', chord: 'aug', caption: 'L\'accord augmenté sonne mystérieux, « en suspens ».' },
        { type: 'eardrill', kind: 'chord', items: ['maj', 'min'], title: 'Majeur ou mineur ?' },
        { type: 'eardrill', kind: 'chord', items: ['maj', 'min', 'dim', 'aug'], title: 'Les 4 triades', arpeggio: true },
        { type: 'quiz', questions: [
          { q: 'Quelles sont les notes de l\'accord de Sol majeur ?', options: ['Sol Si Ré', 'Sol Si♭ Ré', 'Sol La Si'], answer: 0 },
          { q: 'Qu\'est-ce qui différencie l\'accord majeur du mineur ?', options: ['La quinte', 'La tierce', 'La fondamentale'], answer: 1 },
          { q: 'Que signifie « Am » ?', options: ['La majeur', 'La mineur', 'La augmenté'], answer: 1 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'harmonie', level: 'avance', duration: '20 min',
      title: 'Les accords d\'une tonalité',
      summary: 'Les 7 accords diatoniques, leurs fonctions et les progressions célèbres.',
      blocks: [
        { type: 'text', html: `
          <p>En construisant une triade sur chaque degré de la gamme majeure (avec uniquement les notes de la gamme), on obtient toujours le même schéma :</p>
          <p style="text-align:center;font-size:1.15rem"><strong>I – ii – iii – IV – V – vi – vii°</strong></p>
          <p>Majuscule = accord majeur, minuscule = mineur, ° = diminué. Clique sur chaque accord pour l'entendre :</p>` },
        { type: 'chordlist', root: 'C4', scale: 'major', title: 'Les accords de Do majeur' },
        { type: 'text', html: `
          <h3>Les trois fonctions</h3>
          <ul>
            <li><strong>Tonique</strong> (I, vi, iii) : stabilité, repos.</li>
            <li><strong>Sous-dominante</strong> (IV, ii) : éloignement, préparation.</li>
            <li><strong>Dominante</strong> (V, vii°) : tension qui appelle le retour à la tonique.</li>
          </ul>
          <p>Presque toute la musique tonale alterne entre ces trois fonctions : repos → éloignement → tension → repos.</p>` },
        { type: 'progression', root: 'C4', degrees: [1, 5, 6, 4], title: 'I – V – vi – IV : la progression « pop »', caption: 'Utilisée dans des centaines de tubes depuis les années 2000.' },
        { type: 'progression', root: 'C4', degrees: [1, 6, 4, 5], title: 'I – vi – IV – V : la progression des années 50' },
        { type: 'progression', root: 'G4', degrees: [1, 1, 4, 4, 1, 1, 5, 4, 1, 5], step: 0.7, title: 'Le blues de 12 mesures (version simplifiée, en Sol)', caption: 'I I I I – IV IV I I – V IV I V : la structure du blues et du rock\'n\'roll (une mesure par accord, ici condensée).' },
        { type: 'chordlist', root: 'A3', scale: 'minor', title: 'Les accords de La mineur (naturel)', caption: 'En mineur : i – ii° – III – iv – v – VI – VII. En musique classique, on hausse souvent le 7e degré pour obtenir un V majeur.' },
        { type: 'quiz', questions: [
          { q: 'Quel accord est construit sur le 6e degré de Do majeur ?', options: ['La majeur', 'La mineur', 'La diminué'], answer: 1 },
          { q: 'Quelle fonction crée une tension qui appelle la tonique ?', options: ['La tonique', 'La sous-dominante', 'La dominante'], answer: 2 },
          { q: 'Dans une tonalité majeure, combien d\'accords majeurs y a-t-il ?', options: ['2', '3', '4'], answer: 1, explain: 'I, IV et V.' }
        ] }
      ]
    },
    {
      id: 'septiemes-renversements', level: 'avance', duration: '20 min',
      title: 'Accords de septième et renversements',
      summary: 'Ajouter une 4e note, et changer la note de basse.',
      blocks: [
        { type: 'text', html: `
          <h3>Les renversements</h3>
          <p>Un accord n'a pas toujours sa fondamentale à la basse. Si la tierce est en bas, c'est le <strong>1er renversement</strong> ; si c'est la quinte, le <strong>2e renversement</strong>. Les notes sont les mêmes, mais la couleur change et les enchaînements deviennent plus fluides.</p>` },
        { type: 'chord', root: 'C4', chord: 'maj', inversions: true, title: 'Do majeur et ses renversements' },
        { type: 'text', html: `
          <h3>Les accords de septième</h3>
          <p>En ajoutant une tierce de plus au-dessus de la triade, on obtient un accord de <strong>septième</strong> (4 notes).</p>` },
        { type: 'table', headers: ['Accord', 'Notes (sur Do)', 'Symbole', 'Où le trouver'], rows: [
          ['Septième majeure', 'Do Mi Sol Si', 'C7M / Cmaj7', 'I et IV en majeur'],
          ['Septième de dominante', 'Do Mi Sol Si♭', 'C7', 'V en majeur'],
          ['Mineur septième', 'Do Mi♭ Sol Si♭', 'Cm7', 'ii, iii, vi en majeur'],
          ['Demi-diminué', 'Do Mi♭ Sol♭ Si♭', 'Cm7♭5 / Cø', 'vii en majeur'],
          ['Septième diminuée', 'Do Mi♭ Sol♭ Si𝄫', 'C°7', 'vii en mineur harmonique']
        ] },
        { type: 'chord', root: 'G3', chord: 'dom7', inversions: true, title: 'Sol7 (septième de dominante) et ses renversements', caption: 'L\'accord le plus important de l\'harmonie classique : sa tension (le triton Si–Fa) appelle très fortement l\'accord de Do.' },
        { type: 'chordlist', root: 'C4', scale: 'major', sevenths: true, title: 'Les accords de septième de Do majeur' },
        { type: 'eardrill', kind: 'chord', items: ['maj7', 'dom7', 'min7'], title: 'Reconnais les septièmes', arpeggio: true },
        { type: 'quiz', questions: [
          { q: 'Quelle note est à la basse dans le 1er renversement ?', options: ['La fondamentale', 'La tierce', 'La quinte'], answer: 1 },
          { q: 'Sur quel degré trouve-t-on l\'accord de septième de dominante ?', options: ['I', 'IV', 'V'], answer: 2 },
          { q: 'Quelles sont les notes de G7 ?', options: ['Sol Si Ré Fa', 'Sol Si Ré Fa♯', 'Sol Si♭ Ré Fa'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'modes', level: 'avance', duration: '20 min',
      title: 'Les modes',
      summary: 'Sept couleurs à partir des mêmes notes : ionien, dorien, phrygien, lydien…',
      blocks: [
        { type: 'text', html: `
          <p>En jouant les notes de Do majeur mais en partant d'une autre note, on obtient les <strong>7 modes</strong>. Chacun a sa couleur propre, utilisée en jazz, en musique de film, en rock et dans les musiques traditionnelles.</p>` },
        { type: 'table', headers: ['Mode', 'Départ (notes de Do)', 'Formule par rapport au majeur', 'Couleur'], rows: [
          ['Ionien', 'Do', 'majeur', 'Joyeux, stable'],
          ['Dorien', 'Ré', 'mineur avec 6te majeure', 'Mineur lumineux (jazz, funk, folk)'],
          ['Phrygien', 'Mi', 'mineur avec 2de mineure', 'Sombre, espagnol, métal'],
          ['Lydien', 'Fa', 'majeur avec 4te augmentée', 'Rêveur, féerique (musiques de film)'],
          ['Mixolydien', 'Sol', 'majeur avec 7e mineure', 'Rock, blues, celtique'],
          ['Éolien', 'La', 'mineur naturel', 'Triste, mélancolique'],
          ['Locrien', 'Si', 'mineur avec 2de et 5te diminuées', 'Instable, très rare']
        ] },
        { type: 'scale', root: 'D4', scale: 'dorian', caption: 'Le dorien : comme La mineur, mais avec une sixte majeure (Si au lieu de Si♭ si on partait de Ré mineur).' },
        { type: 'scale', root: 'F4', scale: 'lydian', caption: 'Le lydien : la quarte augmentée (Si) donne une couleur flottante.' },
        { type: 'scale', root: 'G4', scale: 'mixolydian', caption: 'Le mixolydien : un majeur avec une septième mineure (Fa).' },
        { type: 'scale', root: 'E4', scale: 'phrygian', caption: 'Le phrygien : la seconde mineure (Fa) donne une couleur sombre et hispanique.' },
        { type: 'eardrill', kind: 'scale', items: ['ionian', 'dorian', 'mixolydian', 'aeolian'], title: 'Reconnais le mode' },
        { type: 'quiz', questions: [
          { q: 'Quel mode est un majeur avec une 7e mineure ?', options: ['Lydien', 'Mixolydien', 'Dorien'], answer: 1 },
          { q: 'Quelle note caractérise le lydien ?', options: ['La 4te augmentée', 'La 2de mineure', 'La 6te majeure'], answer: 0 },
          { q: 'Le mode éolien correspond à…', options: ['La gamme majeure', 'La gamme mineure naturelle', 'La gamme blues'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'rythmes-avances', level: 'avance', duration: '15 min',
      title: 'Rythmes avancés',
      summary: 'Syncopes, triolets, mesures composées et pentatonique/blues.',
      blocks: [
        { type: 'text', html: `
          <h3>La syncope</h3>
          <p>Une note qui commence sur un temps faible (ou une partie faible du temps) et se prolonge sur le temps fort suivant. Elle crée un effet de déséquilibre, essentiel en jazz, funk et pop.</p>` },
        { type: 'rhythm', title: 'Syncopes', pattern: ['e', 'q', 'e', 'e', 'q', 'e', 'e', 'q', 'e', 'q', 'q', 'w'], bpm: 90 },
        { type: 'text', html: `
          <h3>Le triolet</h3>
          <p>Trois notes égales dans la durée de deux : trois croches de triolet occupent un temps.</p>` },
        { type: 'rhythm', title: 'Triolets de croches', pattern: ['q', 't', 't', 't', 'q', 't', 't', 't', 't', 't', 't', 'q', 'h'], bpm: 70 },
        { type: 'text', html: `
          <h3>Les mesures composées</h3>
          <p>En <strong>6/8</strong>, il y a 6 croches par mesure, groupées en <strong>2 temps de 3 croches</strong> (le temps est une noire pointée). On ressent « 1-2-3, 4-5-6 ». Le 6/8 est très courant dans les ballades et les musiques irlandaises. Essaie le métronome en mode 6/8 :</p>` },
        { type: 'metronome' },
        { type: 'text', html: `<h3>Les gammes pentatoniques et blues</h3><p>Avec seulement 5 notes, la <strong>pentatonique</strong> ne contient aucun demi-ton : toutes ses notes sonnent bien ensemble. C'est la gamme d'improvisation n°1 en rock et en blues. La <strong>gamme blues</strong> lui ajoute une « blue note ».</p>` },
        { type: 'scale', root: 'C4', scale: 'pentaMajor' },
        { type: 'scale', root: 'A3', scale: 'pentaMinor' },
        { type: 'scale', root: 'A3', scale: 'blues', caption: 'La blue note (Ré♯ / Mi♭) entre la quarte et la quinte.' },
        { type: 'quiz', questions: [
          { q: 'En 6/8, combien de temps par mesure ?', options: ['6', '2', '3'], answer: 1, explain: '2 temps, chacun d\'une noire pointée (3 croches).' },
          { q: 'Un triolet de croches, c\'est…', options: ['3 croches dans un temps', '3 temps', 'Une croche pointée'], answer: 0 },
          { q: 'Combien de notes dans une gamme pentatonique ?', options: ['5', '6', '7'], answer: 0 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'cadences-modulation', level: 'expert', duration: '20 min',
      title: 'Cadences et modulation',
      summary: 'La ponctuation de la musique et le changement de tonalité.',
      blocks: [
        { type: 'text', html: `
          <p>Les <strong>cadences</strong> sont les fins de phrases musicales, comme la ponctuation d'un texte.</p>` },
        { type: 'table', headers: ['Cadence', 'Enchaînement', 'Effet', 'Équivalent'], rows: [
          ['Parfaite', 'V → I', 'Conclusion nette', 'Le point final'],
          ['Plagale', 'IV → I', 'Conclusion douce (« Amen »)', 'Le point, adouci'],
          ['Demi-cadence', '… → V', 'Suspension, attente', 'La virgule'],
          ['Rompue', 'V → vi', 'Surprise : on attendait I', 'Les points de suspension']
        ] },
        { type: 'progression', root: 'C4', degrees: [1, 4, 5, 1], title: 'Cadence parfaite' },
        { type: 'progression', root: 'C4', degrees: [1, 5, 4, 1], title: 'Cadence plagale' },
        { type: 'progression', root: 'C4', degrees: [1, 4, 1, 5], title: 'Demi-cadence' },
        { type: 'progression', root: 'C4', degrees: [1, 4, 5, 6], title: 'Cadence rompue' },
        { type: 'eardrill', kind: 'cadence', title: 'Reconnais la cadence' },
        { type: 'text', html: `
          <h3>La modulation</h3>
          <p>Moduler, c'est <strong>changer de tonalité</strong> au cours d'un morceau. Les techniques principales :</p>
          <ul>
            <li><strong>Par accord pivot</strong> : un accord commun aux deux tonalités (Lam est vi en Do et ii en Sol) sert de passerelle.</li>
            <li><strong>Par la dominante</strong> : on joue le V de la nouvelle tonalité (Ré7 pour aller en Sol).</li>
            <li><strong>Directe</strong> : on change brutalement, souvent un ton plus haut pour le dernier refrain (« modulation de camionneur »).</li>
          </ul>
          <p>Les modulations les plus naturelles vont vers les tonalités <strong>voisines</strong> du cycle des quintes : dominante, sous-dominante et relatifs.</p>` },
        { type: 'quiz', questions: [
          { q: 'Quelle cadence produit un effet de surprise ?', options: ['Parfaite', 'Rompue', 'Plagale'], answer: 1 },
          { q: 'Une phrase qui s\'arrête sur V se termine par…', options: ['Une demi-cadence', 'Une cadence parfaite', 'Une cadence plagale'], answer: 0 },
          { q: 'Pour moduler de Do vers Sol, quel accord de dominante utiliser ?', options: ['Sol7', 'Ré7', 'Fa7'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'harmonie-jazz', level: 'expert', duration: '20 min',
      title: 'L\'harmonie jazz',
      summary: 'Le ii–V–I, les extensions, les substitutions et l\'improvisation.',
      blocks: [
        { type: 'text', html: `
          <h3>Le ii – V – I</h3>
          <p>L'enchaînement le plus important du jazz : un accord mineur 7 sur le 2e degré, une septième de dominante sur le 5e, puis l'accord de tonique (7M). Des centaines de standards sont construits sur des chaînes de ii–V–I.</p>` },
        { type: 'progression', root: 'C4', degrees: [2, 5, 1, 1], sevenths: true, step: 1.1, title: 'ii7 – V7 – I7M en Do : Rém7 – Sol7 – Do7M' },
        { type: 'text', html: `
          <h3>Les extensions</h3>
          <p>Au-delà de la septième, on peut continuer à empiler des tierces : <strong>9e</strong>, <strong>11e</strong>, <strong>13e</strong>. Elles enrichissent la couleur (Do7M9, Sol13…). Sur l'accord de dominante, on ajoute aussi des <strong>altérations</strong> (♭9, ♯9, ♯11, ♭13) pour plus de tension.</p>
          <h3>La substitution tritonique</h3>
          <p>Un accord de dominante peut être remplacé par celui situé à un triton : <strong>Ré♭7 à la place de Sol7</strong>. Les deux partagent le même triton (Si/Do♭ et Fa), ce qui crée une basse chromatique Ré – Ré♭ – Do.</p>
          <h3>Improviser : les approches</h3>
          <ul>
            <li><strong>Gammes</strong> : dorien sur ii, mixolydien sur V, ionien sur I.</li>
            <li><strong>Notes de l'accord</strong> (arpèges) : viser la tierce et la septième de chaque accord aux temps forts.</li>
            <li><strong>Notes de passage chromatiques</strong> pour relier ces notes cibles.</li>
          </ul>` },
        { type: 'chord', root: 'D4', chord: 'min7', title: 'Rém7 (ii)' },
        { type: 'chord', root: 'G3', chord: 'dom7', title: 'Sol7 (V)' },
        { type: 'chord', root: 'C4', chord: 'maj7', title: 'Do7M (I)' },
        { type: 'quiz', questions: [
          { q: 'En Do majeur, le ii–V–I est…', options: ['Rém7 – Sol7 – Do7M', 'Mim7 – La7 – Ré7M', 'Fa7M – Sol7 – Do7M'], answer: 0 },
          { q: 'Quelle est la substitution tritonique de Sol7 ?', options: ['Do♯7 / Ré♭7', 'Ré7', 'Si♭7'], answer: 0 },
          { q: 'Quelles notes viser en priorité en improvisant ?', options: ['La fondamentale et la quinte', 'La tierce et la septième', 'Les notes au hasard'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'composer', level: 'expert', duration: '15 min',
      title: 'Composer une mélodie',
      summary: 'Motifs, phrases, tension et résolution : les outils des compositeurs.',
      blocks: [
        { type: 'text', html: `
          <h3>1. Partir d'un motif</h3>
          <p>Un <strong>motif</strong> est une idée courte (3 à 6 notes) avec un rythme reconnaissable. Les quatre notes de la 5e symphonie de Beethoven en sont l'exemple le plus célèbre. Une bonne mélodie <strong>répète et transforme</strong> son motif : transposition, inversion, changement de rythme.</p>
          <h3>2. Construire des phrases</h3>
          <p>La forme la plus naturelle est la <strong>question–réponse</strong> : une phrase de 4 mesures qui finit sur une demi-cadence (suspendue), puis une phrase de 4 mesures qui finit sur la tonique (conclusive).</p>
          <h3>3. Le contour</h3>
          <ul>
            <li>Alterne <strong>mouvements conjoints</strong> (notes voisines) et <strong>sauts</strong> ; après un grand saut, reviens par mouvement conjoint dans l'autre sens.</li>
            <li>Place le <strong>point culminant</strong> (la note la plus haute) une seule fois, vers les deux tiers de la phrase.</li>
          </ul>
          <h3>4. Mélodie et harmonie</h3>
          <p>Aux temps forts, utilise plutôt les <strong>notes de l'accord</strong> ; entre elles, des notes de passage. Les notes étrangères à l'accord sur les temps forts (appoggiatures) créent de l'expression, à condition de se résoudre.</p>
          <h3>5. La forme du morceau</h3>
          <p>Couplet – refrain – couplet – refrain – pont – refrain (pop), AABA sur 32 mesures (standards de jazz), forme sonate (classique) : la répétition rend une œuvre mémorable, le contraste la rend intéressante.</p>` },
        { type: 'notes', title: 'Un motif et ses transformations', events: [['C4'], ['E4'], ['G4'], ['E4'], ['D4'], ['F4'], ['A4'], ['F4'], ['G4'], ['E4'], ['C4']], nameRow: ['Do', 'Mi', 'Sol', 'Mi', 'Ré', 'Fa', 'La', 'Fa', 'Sol', 'Mi', 'Do'], caption: 'Le motif Do–Mi–Sol–Mi est répété un degré plus haut (séquence), puis la phrase redescend vers la tonique.', step: 0.4 },
        { type: 'callout', variant: 'tip', title: 'Exercice', html: '<p>Invente un motif de 4 notes sur le clavier ci-dessus, répète-le en le décalant d\'une note vers le haut, puis termine en redescendant sur Do. Tu viens d\'écrire ta première phrase musicale.</p>' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce qu\'un motif ?', options: ['Une idée mélodique courte et reconnaissable', 'Un accord', 'Une tonalité'], answer: 0 },
          { q: 'Une phrase « question » se termine plutôt…', options: ['Sur la tonique', 'Sur une demi-cadence', 'Sur un silence'], answer: 1 },
          { q: 'Après un grand saut, la mélodie revient souvent…', options: ['Par un saut plus grand', 'Par mouvement conjoint, dans l\'autre sens', 'Sur la même note'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'oreille', level: 'expert', duration: 'Libre',
      title: 'Entraînement de l\'oreille',
      summary: 'Toutes les séries d\'entraînement sonore, du plus simple au plus difficile.',
      blocks: [
        { type: 'text', html: `<p>L'oreille s'entraîne comme un muscle : <strong>10 minutes par jour</strong> valent mieux qu'une heure par semaine. Chante les intervalles à voix haute avant de répondre, puis vérifie. Après chaque réponse, clique sur les autres options pour les comparer.</p>` },
        { type: 'eardrill', kind: 'interval', items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], title: 'Tous les intervalles (montants)' },
        { type: 'eardrill', kind: 'interval', items: [3, 4, 5, 7, 8, 9, 12], mode: 'harm', title: 'Intervalles harmoniques (notes ensemble)' },
        { type: 'eardrill', kind: 'interval', items: [2, 3, 4, 5, 7, 12], mode: 'desc', title: 'Intervalles descendants' },
        { type: 'eardrill', kind: 'chord', items: ['maj', 'min', 'dim', 'aug', 'sus4'], title: 'Les triades et l\'accord sus4' },
        { type: 'eardrill', kind: 'chord', items: ['maj7', 'dom7', 'min7', 'hdim', 'dim7'], title: 'Les 5 accords de septième', arpeggio: true },
        { type: 'eardrill', kind: 'scale', items: ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian'], title: 'Les modes' },
        { type: 'eardrill', kind: 'cadence', title: 'Les cadences' },
        { type: 'callout', variant: 'key', title: 'Aller plus loin', html: '<ul><li><strong>Dictée musicale</strong> : écoute une mélodie simple et retrouve ses notes au clavier.</li><li><strong>Solfège chanté</strong> : chante des gammes et des intervalles en nommant les notes.</li><li><strong>Relevé</strong> : retrouve à l\'oreille la grille d\'accords d\'une chanson que tu aimes.</li></ul>' }
      ]
    }
  ]
});

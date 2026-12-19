/* Parcours : Code Morse et alphabet radio */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'morse',
  title: 'Morse & alphabet radio',
  icon: '📡',
  color: '#2ec4b6',
  tagline: 'Épeler comme un pilote, lire et entendre le Morse : un nouveau langage, appris à l\'oreille.',
  description: 'Un parcours en 4 niveaux : l\'alphabet radio (Alfa, Bravo, Charlie…), le principe du Morse, toutes les lettres et les chiffres, l\'écoute, le manipulateur, la méthode Koch, les codes Q et les abréviations des radioamateurs. Avec du vrai son, une lampe qui clignote et des exercices d\'écoute.',
  banner: { icon: '🔦', title: 'Le traducteur Morse', text: 'Écris un message : écoute-le, regarde la lampe clignoter, ou décode du Morse en texte.', href: '#/morse/morse-principe' },
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'L\'alphabet radio, épeler sans erreur, le principe du Morse et les premières lettres.' },
    { id: 'intermediaire', icon: '🎧', title: 'Intermédiaire', description: 'Tout l\'alphabet, les chiffres, l\'écoute de mots et le manipulateur.' },
    { id: 'avance', icon: '📻', title: 'Avancé', description: 'La méthode Koch, les codes Q, les abréviations et un vrai contact radio.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Gagner en vitesse, copier de tête, l\'histoire et les radioamateurs aujourd\'hui.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'alphabet-radio', level: 'debutant', duration: '15 min',
      title: 'L\'alphabet radio (Alfa, Bravo, Charlie…)',
      summary: 'Les 26 mots de code utilisés dans le monde entier pour épeler sans erreur.',
      blocks: [
        { type: 'text', html: `
          <p>Au téléphone ou à la radio, beaucoup de lettres se confondent : <strong>B, D, P, T, V</strong> ou <strong>M et N</strong>. Pour éviter les erreurs, pilotes, marins, militaires, secouristes et services clients utilisent l'<strong>alphabet radio international</strong> (souvent appelé alphabet de l'OTAN) : chaque lettre est remplacée par un mot.</p>
          <p>Il a été adopté en <strong>1956</strong> par l'aviation civile internationale, après des années d'essais avec des locuteurs de nombreuses langues : chaque mot devait être compréhensible et prononçable partout, même avec une mauvaise liaison.</p>` },
        { type: 'natotable', say: true, title: 'Les 26 mots de code',
          caption: 'Clique sur une lettre pour entendre le mot (voix de ton appareil, en anglais). La ligne grise indique la prononciation recommandée : la syllabe en majuscules est accentuée.' },
        { type: 'callout', variant: 'tip', title: 'Attention à l\'orthographe', html: '<p>On écrit <strong>Alfa</strong> (pas Alpha) et <strong>Juliett</strong> (avec deux t) : ces orthographes ont été choisies pour que les non-anglophones les prononcent correctement. Dans la vie courante, « Alpha » et « Juliet » sont bien sûr compris.</p>' },
        { type: 'natodrill', mode: 'letter', count: 10, title: 'Quelle lettre ?', prompt: 'Un mot de code s\'affiche : retrouve la lettre.' },
        { type: 'quiz', questions: [
          { q: 'Quel mot correspond à la lettre W ?', options: ['Whiskey', 'Wagon', 'Washington'], answer: 0 },
          { q: 'Pourquoi utiliser un alphabet radio ?', options: ['Pour éviter de confondre des lettres qui se ressemblent à l\'oral', 'Pour aller plus vite', 'Pour crypter les messages'], answer: 0 },
          { q: 'Quelle lettre est « Quebec » ?', options: ['K', 'Q', 'C'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'epeler', level: 'debutant', duration: '15 min',
      title: 'Épeler comme un pro',
      summary: 'Retenir les 26 mots, dire les chiffres et épeler un nom ou une plaque.',
      blocks: [
        { type: 'text', html: `
          <h3>Des astuces pour mémoriser</h3>
          <ul>
            <li><strong>Des familles</strong> : les danses (Tango, Foxtrot), les villes (Lima, Quebec), les prénoms (Charlie, Juliett, Mike, Oscar, Romeo, Victor), les sports (Golf), les boissons (Whiskey)…</li>
            <li><strong>Une histoire</strong> : « Romeo et Juliett dansent le Tango à l'Hotel de Lima »…</li>
            <li><strong>La pratique</strong> : épelle les plaques d'immatriculation que tu vois, ou ton nom, dans ta tête.</li>
          </ul>
          <h3>Les chiffres</h3>
          <p>Les chiffres se disent en anglais, avec quelques prononciations spéciales : <strong>Tree</strong> (3), <strong>Fife</strong> (5) et <strong>Niner</strong> (9), pour ne pas confondre « five » et « nine » dans le bruit. Les nombres s'annoncent <strong>chiffre par chiffre</strong> : 125 se dit « One Two Fife ».</p>` },
        { type: 'natotable', digits: true, title: 'Les chiffres' },
        { type: 'text', html: `
          <h3>Épeler en pratique</h3>
          <p>On dit souvent « <em>D comme Delta</em> » au téléphone, mais à la radio on dit directement les mots : « Delta Uniform Papa Oscar November Tango » pour DUPONT. Le mot « je répète » s'annonce avant de répéter une information importante.</p>
          <p>En France, un ancien alphabet en prénoms (Anatole, Berthe, Célestin…) est encore parfois utilisé au téléphone, notamment par les anciens services postaux. Il n'est pas compris à l'international.</p>` },
        { type: 'natotable', french: true, title: 'L\'ancien alphabet français', caption: 'Clique sur une lettre pour entendre le prénom (voix française).' },
        { type: 'natodrill', mode: 'word', count: 10, title: 'Quel est le mot de code ?', prompt: 'Écris le mot de code de la lettre affichée (les orthographes « Alpha » et « Juliet » sont acceptées).' },
        { type: 'natodrill', mode: 'spell', count: 5, title: 'Déchiffre l\'épellation', prompt: 'Écoute (ou lis) un mot épelé en alphabet radio, puis écris-le.' }
      ]
    },
    {
      id: 'morse-principe', level: 'debutant', duration: '15 min',
      title: 'Le principe du Morse',
      summary: 'Des sons courts et longs pour chaque lettre, et un rythme bien précis.',
      blocks: [
        { type: 'text', html: `
          <p>Le <strong>code Morse</strong> représente chaque lettre et chaque chiffre par une suite de signaux <strong>courts</strong> (les points) et <strong>longs</strong> (les traits). Il peut être transmis par le son, la lumière, la radio, des coups frappés… N'importe quel signal qu'on peut allumer et éteindre.</p>
          <p>Il a été inventé dans les années 1830-1840 pour le <strong>télégraphe électrique</strong> par Samuel Morse et Alfred Vail. Les lettres les plus fréquentes en anglais ont les codes les plus courts : <strong>E</strong> est un simple point, <strong>T</strong> un simple trait.</p>
          <h3>Dit et dah</h3>
          <p>À l'oral, on ne dit pas « point » et « trait » mais <strong>dit</strong> (court) et <strong>dah</strong> (long). A (•–) se dit « di-dah ». Le Morse est un <strong>langage sonore</strong> : il faut l'apprendre à l'oreille, comme un rythme, et non comme des points dessinés à déchiffrer.</p>` },
        { type: 'morsetrans', text: 'SOS' },
        { type: 'text', html: `
          <h3>Le rythme : tout est une question d'unités</h3>
          <ul>
            <li>un point dure <strong>1 unité</strong>, un trait <strong>3 unités</strong> ;</li>
            <li>entre deux signaux d'une même lettre : <strong>1 unité</strong> de silence ;</li>
            <li>entre deux lettres : <strong>3 unités</strong> ;</li>
            <li>entre deux mots : <strong>7 unités</strong>.</li>
          </ul>
          <p>La vitesse se mesure en <strong>mots par minute</strong> : on prend comme mot de référence « PARIS », qui fait exactement 50 unités avec l'espace qui le suit.</p>` },
        { type: 'morsetiming', text: 'PARIS', caption: 'À 20 mots par minute, une unité dure 60 millisecondes : on peut envoyer « PARIS » 20 fois en une minute.' },
        { type: 'callout', variant: 'key', title: 'SOS', html: '<p>Le signal de détresse <strong>SOS</strong> (••• ––– •••) a été choisi en 1906 parce qu\'il est simple et impossible à confondre. Il n\'est l\'abréviation de rien : on l\'envoie d\'un seul bloc, sans pause entre les lettres.</p>' },
        { type: 'quiz', questions: [
          { q: 'Combien d\'unités dure un trait ?', options: ['1', '2', '3'], answer: 2 },
          { q: 'Quel silence sépare deux mots ?', options: ['3 unités', '7 unités', '10 unités'], answer: 1 },
          { q: 'Quelle lettre est un seul point ?', options: ['E', 'T', 'I'], answer: 0 },
          { q: 'Comment faut-il apprendre le Morse ?', options: ['À l\'oreille, comme un rythme', 'En dessinant les points et traits', 'En comptant les signaux un par un'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'premieres-lettres', level: 'debutant', duration: '20 min',
      title: 'Les premières lettres',
      summary: 'E T I A N M S O : huit lettres simples pour commencer.',
      blocks: [
        { type: 'text', html: `
          <p>Commençons par les lettres les plus courtes. Remarque les paires « opposées » : E (•) et T (–), I (••) et M (––), A (•–) et N (–•), S (•••) et O (–––).</p>
          <p>Écoute chaque lettre plusieurs fois, et répète son rythme à voix haute : « dit », « dah », « di-dit », « dah-dah »…</p>` },
        { type: 'morsetable', keys: 'ETIAMNSO', title: 'Huit lettres pour commencer' },
        { type: 'morseread', chars: 'ETIANMSO', count: 10, title: 'Lis le code', prompt: 'Un code s\'affiche : quelle est la lettre ?' },
        { type: 'morselisten', chars: 'ETIANMSO', count: 12, title: 'Reconnais à l\'oreille', prompt: 'Écoute la lettre, puis choisis-la. Après ta réponse, clique sur une autre lettre pour comparer les sons.' }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'lettres-suite', level: 'intermediaire', duration: '20 min',
      title: 'Huit lettres de plus',
      summary: 'H U D K R G W V : les lettres de 3 et 4 signaux.',
      blocks: [
        { type: 'text', html: `<p>Ces lettres ont 3 ou 4 signaux. Certaines sont faciles à associer : <strong>V</strong> (•••–) est le début de la 5e symphonie de Beethoven, <strong>H</strong> (••••) quatre petits coups rapides, <strong>K</strong> (–•–) signifie « à vous » dans les conversations radio.</p>` },
        { type: 'morsetable', keys: 'HUDKRGWV', title: 'Huit nouvelles lettres' },
        { type: 'morselisten', chars: 'HUDKRGWV', count: 12, title: 'Reconnais les nouvelles lettres' },
        { type: 'morsewrite', chars: 'ETIANMSOHUDKRGWV', count: 10, title: 'Écris le code', prompt: 'Tape le code de la lettre : « . » pour un point, « - » pour un trait (ou utilise les boutons).' }
      ]
    },
    {
      id: 'alphabet-complet', level: 'intermediaire', duration: '25 min',
      title: 'Tout l\'alphabet',
      summary: 'Les 10 dernières lettres, et l\'alphabet complet classé par longueur.',
      blocks: [
        { type: 'morsetable', keys: 'BCFJLPQXYZ', title: 'Les dix dernières lettres' },
        { type: 'morsetable', sortBy: 'length', nato: true, title: 'L\'alphabet complet, classé par longueur', caption: 'Les lettres sont classées du code le plus court au plus long. Le mot de code radio est rappelé sous chaque lettre.' },
        { type: 'morselisten', chars: 'BCFJLPQXYZ', count: 12, title: 'Reconnais les dernières lettres' },
        { type: 'morseread', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', count: 15, title: 'Révision : tout l\'alphabet' }
      ]
    },
    {
      id: 'chiffres', level: 'intermediaire', duration: '15 min',
      title: 'Les chiffres et la ponctuation',
      summary: 'Des chiffres de 5 signaux faciles à retenir, et les signes courants.',
      blocks: [
        { type: 'text', html: `
          <p>Les chiffres ont tous <strong>5 signaux</strong> et suivent une logique simple : 1 commence par un point suivi de traits, chaque chiffre suivant remplace un trait par un point… jusqu'à 5 (•••••), puis on recommence avec des traits devant.</p>` },
        { type: 'morsetable', set: 'digits', title: 'Les chiffres' },
        { type: 'morselisten', chars: '0123456789', count: 12, title: 'Reconnais les chiffres' },
        { type: 'morsetable', keys: '.,?/=+-@', set: 'punct', title: 'La ponctuation utile', caption: 'Le point, la virgule, le point d\'interrogation, la barre oblique, le signe égal (utilisé comme séparateur), le plus, le tiret et l\'arobase (ajoutée en 2004 pour les adresses e-mail).' },
        { type: 'morsetable', set: 'accents', title: 'Les lettres accentuées', caption: 'Ces codes existent pour le français mais sont rarement utilisés : à la radio, on écrit souvent sans accents.' },
        { type: 'quiz', questions: [
          { q: 'Combien de signaux a chaque chiffre ?', options: ['4', '5', '6'], answer: 1 },
          { q: 'Quel chiffre s\'écrit •••••?', options: ['0', '5', '9'], answer: 1 },
          { q: 'Quel chiffre s\'écrit –––––?', options: ['0', '1', '5'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'manipulateur', level: 'intermediaire', duration: 'Libre',
      title: 'Émettre avec le manipulateur',
      summary: 'Envoie toi-même du Morse en appuyant sur une touche.',
      blocks: [
        { type: 'text', html: `
          <p>Le <strong>manipulateur</strong> (ou « pioche ») est l'interrupteur avec lequel on émet le Morse. Ici, appuie sur le gros bouton (ou maintiens la barre Espace sur ordinateur) : appui court = point, appui long = trait.</p>
          <ul>
            <li>Garde un <strong>rythme régulier</strong> : le trait doit durer environ trois fois le point.</li>
            <li>Marque bien les <strong>silences</strong> entre les lettres : c'est l'erreur la plus fréquente des débutants.</li>
            <li>Mieux vaut émettre lentement et proprement que vite et de manière irrégulière.</li>
          </ul>` },
        { type: 'morsekey', title: '📡 Émission libre' },
        { type: 'morsekey', title: '🎯 Émets le mot demandé', targets: ['E', 'T', 'SOS', 'OK', 'MORSE', 'PARIS', 'HELLO', 'RADIO', 'CQ', 'TEST'] },
        { type: 'quiz', questions: [
          { q: 'Quelle est l\'erreur la plus fréquente des débutants à l\'émission ?', options: ['Des silences trop courts entre les lettres', 'Des points trop courts', 'Émettre trop lentement'], answer: 0 },
          { q: 'Un trait dure environ…', options: ['Trois fois un point', 'Deux fois un point', 'Autant qu\'un point'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'ecoute-mots', level: 'intermediaire', duration: '20 min',
      title: 'Écouter des mots entiers',
      summary: 'Passer des lettres isolées aux mots.',
      blocks: [
        { type: 'text', html: `
          <p>Reconnaître des lettres une à une ne suffit pas : en écoute réelle, elles s'enchaînent vite. L'objectif est de <strong>noter chaque lettre dès qu'elle est terminée</strong>, sans réfléchir ni revenir en arrière. Si tu en rates une, laisse un blanc et passe à la suivante.</p>
          <p>Les mots courts et fréquents finissent par être reconnus comme un seul son : c'est ce qui permet ensuite d'aller vite.</p>` },
        { type: 'morselisten', count: 8, title: 'Mots de trois lettres', words: ['THE', 'AND', 'SOS', 'OUI', 'NON', 'AMI', 'SEL', 'MER', 'RUE', 'ETE', 'TOI', 'MOI', 'DIX', 'BUS', 'FIN', 'GOT'] },
        { type: 'morselisten', count: 8, title: 'Mots plus longs', words: ['MORSE', 'RADIO', 'PARIS', 'SIGNAL', 'BATEAU', 'ANTENNE', 'CODE', 'PHARE', 'NUIT', 'ONDE', 'APPEL', 'VITESSE', 'BONJOUR', 'MERCI'] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'methode-koch', level: 'avance', duration: '20 min',
      title: 'Les méthodes Koch et Farnsworth',
      summary: 'Les deux méthodes qui permettent de dépasser le « plateau » des 10 mots par minute.',
      blocks: [
        { type: 'text', html: `
          <p>Beaucoup de débutants apprennent les lettres lentement, en « comptant » les points et les traits… puis bloquent vers 10 mots par minute : à plus grande vitesse, on n'a plus le temps de compter. Deux méthodes évitent ce piège.</p>
          <h3>La méthode Koch</h3>
          <p>Proposée dans les années 1930 par le psychologue allemand Ludwig Koch :</p>
          <ol>
            <li>On écoute directement à <strong>vitesse rapide</strong> (au moins 18-20 mots par minute pour chaque caractère), pour entendre chaque lettre comme un son unique.</li>
            <li>On commence avec <strong>seulement deux caractères</strong> (souvent K et M).</li>
            <li>On ajoute un nouveau caractère quand on en reconnaît <strong>90 %</strong> correctement.</li>
          </ol>
          <h3>L'espacement Farnsworth</h3>
          <p>Les caractères sont envoyés à vitesse rapide, mais les <strong>silences entre les lettres et les mots sont allongés</strong>. On a le temps de réfléchir sans que le son de chaque lettre change. On réduit ensuite progressivement les silences.</p>
          <p>Les exercices de ce site utilisent les deux : choisis par exemple « 18 mots/min (espacé à 10) » dans le menu ⚙️, puis « 20 (espacé à 15) » quand tu progresses.</p>` },
        { type: 'table', headers: ['Étape', 'Caractères (ordre de Koch)'], rows: [
          ['1', 'K M'], ['2 à 5', 'U R E S'], ['6 à 10', 'N A P T L'], ['11 à 15', 'W I . J Z'], ['16 à 20', '= F O Y ,'], ['21 à 25', 'V G 5 / Q'], ['26 à 30', '9 2 H 3 8'], ['31 à 35', 'B ? 4 7 C'], ['36 à 41', '1 D 6 0 X']
        ] },
        { type: 'morselisten', chars: 'KMURES', count: 15, title: 'Méthode Koch : les 6 premiers caractères', prompt: 'Écoute à vitesse rapide, sans compter les points. Réponds instinctivement.' },
        { type: 'quiz', questions: [
          { q: 'Dans la méthode Koch, quand ajoute-t-on un caractère ?', options: ['Quand on reconnaît 90 % correctement', 'Chaque jour', 'Après 100 écoutes'], answer: 0 },
          { q: 'L\'espacement Farnsworth consiste à…', options: ['Allonger les silences entre les lettres', 'Ralentir les caractères eux-mêmes', 'Supprimer les espaces'], answer: 0 },
          { q: 'Pourquoi écouter les caractères à vitesse rapide dès le début ?', options: ['Pour entendre chaque lettre comme un son, sans compter', 'Pour finir plus vite', 'C\'est obligatoire à l\'examen'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'codes-q', level: 'avance', duration: '20 min',
      title: 'Les codes Q et les abréviations',
      summary: 'Le langage des radioamateurs : court, international et efficace.',
      blocks: [
        { type: 'text', html: `<p>Pour aller plus vite et se comprendre quelle que soit sa langue, les opérateurs utilisent des <strong>abréviations</strong> et des <strong>codes Q</strong> : des groupes de trois lettres commençant par Q, qui sont une question lorsqu'ils sont suivis d'un « ? ».</p>` },
        { type: 'table', headers: ['Code', 'Sens', 'Code', 'Sens'], rows: [
          ['QTH', 'Ma position est…', 'QRZ', 'Qui m\'appelle ?'],
          ['QSL', 'J\'accuse réception', 'QSO', 'Un contact radio'],
          ['QRS', 'Transmettez plus lentement', 'QRQ', 'Transmettez plus vite'],
          ['QRM', 'Brouillage (d\'autres stations)', 'QRN', 'Parasites naturels (orages)'],
          ['QRT', 'J\'arrête d\'émettre', 'QRV', 'Je suis prêt']
        ] },
        { type: 'table', headers: ['Abréviation', 'Sens'], rows: [
          ['CQ', 'Appel général (« à toutes les stations »)'],
          ['DE', 'De la part de (avant son indicatif)'],
          ['K', 'À vous (invitation à répondre)'],
          ['R', 'Reçu'],
          ['TU', 'Merci'],
          ['ES', 'Et'],
          ['73', 'Amitiés (formule de politesse)'],
          ['RST 599', 'Report de signal : lisibilité 5, force 9, tonalité 9 (parfait)'],
          ['OM / YL', 'Opérateur (homme) / opératrice']
        ] },
        { type: 'text', html: `
          <h3>Les signaux de procédure</h3>
          <p>Certains codes s'envoient comme <strong>un seul bloc</strong>, sans silence entre les lettres. On les note avec une barre au-dessus, ou entre chevrons :</p>
          <ul>
            <li><strong>&lt;AR&gt;</strong> (•–•–•) : fin de message ;</li>
            <li><strong>&lt;SK&gt;</strong> (•••–•–) : fin du contact ;</li>
            <li><strong>&lt;BT&gt;</strong> (–•••–) : séparation, comme un nouveau paragraphe ;</li>
            <li><strong>&lt;KN&gt;</strong> (–•––•) : à vous, et seulement à vous ;</li>
            <li><strong>&lt;SOS&gt;</strong> (•••–––•••) : détresse.</li>
          </ul>` },
        { type: 'flashcards', title: 'Codes Q et abréviations', cards: [
          { front: 'QTH', back: 'Ma position est…' }, { front: 'QRZ ?', back: 'Qui m\'appelle ?' }, { front: 'QSL', back: 'J\'accuse réception' },
          { front: 'QRS', back: 'Transmettez plus lentement' }, { front: 'QRM', back: 'Brouillage par d\'autres stations' }, { front: 'QRT', back: 'J\'arrête d\'émettre' },
          { front: 'CQ', back: 'Appel général' }, { front: 'DE', back: 'De la part de' }, { front: 'K', back: 'À vous' }, { front: '73', back: 'Amitiés' }, { front: 'TU', back: 'Merci' }
        ] },
        { type: 'morselisten', count: 8, title: 'Écoute les abréviations', words: ['CQ', 'DE', '73', 'QTH', 'QRZ', 'QSL', 'TU', 'RST', 'QRS', 'SOS'] },
        { type: 'quiz', questions: [
          { q: 'Que signifie « QRS » ?', options: ['Transmettez plus lentement', 'Qui m\'appelle ?', 'J\'arrête'], answer: 0 },
          { q: 'Que signifie « 73 » ?', options: ['Amitiés', 'Détresse', 'Fin de message'], answer: 0 },
          { q: 'Un « CQ » est…', options: ['Un appel général', 'Un accusé de réception', 'Une position'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'un-contact', level: 'avance', duration: '15 min',
      title: 'Un contact radio typique',
      summary: 'Comment se déroule un échange en Morse entre deux radioamateurs.',
      blocks: [
        { type: 'text', html: `
          <p>Chaque radioamateur a un <strong>indicatif</strong> unique, attribué par son pays : en France, il commence par F (par exemple F4ABC). Voici un contact minimal entre deux stations fictives :</p>
          <ol>
            <li><code>CQ CQ CQ DE F4ABC F4ABC K</code> — appel général de F4ABC.</li>
            <li><code>F4ABC DE ON4XYZ ON4XYZ K</code> — une station belge répond.</li>
            <li><code>ON4XYZ DE F4ABC GM TU RST 579 NAME PAUL QTH LYON &lt;BT&gt; HW? &lt;AR&gt; ON4XYZ DE F4ABC K</code> — bonjour (« good morning »), merci, report de signal, prénom, position, « comment me recevez-vous ? ».</li>
            <li><code>… R TU PAUL RST 599 NAME ANNE QTH LIEGE …</code> — réponse avec les mêmes informations.</li>
            <li><code>… TU 73 &lt;SK&gt;</code> — remerciements et fin du contact.</li>
          </ol>
          <p>Ce format très codifié permet d'échanger avec quelqu'un dont on ne parle pas la langue, partout dans le monde.</p>` },
        { type: 'morsetrans', text: 'CQ CQ DE F4ABC K', title: '🔊 Écoute un appel général' },
        { type: 'quiz', questions: [
          { q: 'Que signifie « DE » dans « F4ABC DE ON4XYZ » ?', options: ['De la part de', 'Destinataire', 'Danger'], answer: 0 },
          { q: 'Par quelle lettre commencent les indicatifs français ?', options: ['F', 'FR', 'X'], answer: 0 },
          { q: 'Que signifie « RST 599 » ?', options: ['Un signal parfait', 'Un signal très faible', 'Une demande de répétition'], answer: 0 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'vitesse', level: 'expert', duration: '20 min',
      title: 'Gagner en vitesse',
      summary: 'Copier de tête, reconnaître les mots entiers et monter en vitesse.',
      blocks: [
        { type: 'text', html: `
          <h3>Les paliers de vitesse</h3>
          <ul>
            <li><strong>5 à 10 mots/min</strong> : on reconnaît les lettres une par une.</li>
            <li><strong>15 à 20 mots/min</strong> : on note les lettres sans réfléchir ; c'est le niveau des contacts radio courants.</li>
            <li><strong>25 à 30 mots/min</strong> : les mots fréquents sont reconnus d'un bloc ; on commence à <strong>copier de tête</strong>, sans écrire.</li>
            <li><strong>Au-delà de 40</strong> : niveau des compétitions. Des records de plus de 75 mots par minute ont été établis dès 1939.</li>
          </ul>
          <h3>Conseils pour progresser</h3>
          <ul>
            <li><strong>Un peu chaque jour</strong> : 15 minutes par jour valent mieux que 2 heures le dimanche.</li>
            <li>Entraîne-toi <strong>légèrement au-dessus</strong> de ta vitesse confortable : si tu réussis 90 %, monte d'un cran.</li>
            <li>Ne reviens jamais en arrière sur une lettre ratée : <strong>laisse un blanc</strong> et continue.</li>
            <li>Écoute des contacts réels sur les ondes, ou des émissions d'entraînement.</li>
          </ul>` },
        { type: 'morselisten', count: 10, title: 'Défi : écoute à vitesse rapide', prompt: 'Choisis au moins « 20 mots/min » dans le menu ⚙️, puis écris chaque mot entendu.', words: ['TRAIN', 'MAISON', 'SOLEIL', 'NUAGE', 'MONTAGNE', 'JARDIN', 'POISSON', 'FENETRE', 'ORANGE', 'GUITARE', 'CHOCOLAT', 'ETOILE', 'VOYAGE', 'PLAGE', 'ROUTE', 'FORET'] },
        { type: 'quiz', questions: [
          { q: 'Que faire quand on rate une lettre en écoute ?', options: ['Laisser un blanc et continuer', 'S\'arrêter pour réfléchir', 'Tout recommencer'], answer: 0 },
          { q: 'Quelle est la meilleure façon de s\'entraîner ?', options: ['Un peu chaque jour', 'Longtemps une fois par semaine', 'Uniquement à vitesse lente'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'histoire-radioamateurs', level: 'expert', duration: '15 min',
      title: 'L\'histoire et les radioamateurs aujourd\'hui',
      summary: 'Du télégraphe au Titanic, et pourquoi le Morse est toujours vivant.',
      blocks: [
        { type: 'text', html: `
          <h3>Les grandes dates</h3>
          <ul>
            <li><strong>1844</strong> : premier message télégraphique officiel entre Washington et Baltimore.</li>
            <li><strong>1865</strong> : un code Morse international, légèrement différent du code américain d'origine, est adopté en Europe. C'est celui que l'on utilise aujourd'hui.</li>
            <li><strong>Fin du XIXe siècle</strong> : la télégraphie sans fil (la radio) permet d'envoyer le Morse aux navires.</li>
            <li><strong>1906</strong> : SOS est adopté comme signal de détresse international.</li>
            <li><strong>1912</strong> : le Titanic envoie des appels de détresse en Morse ; les navires qui les reçoivent sauvent les survivants.</li>
            <li><strong>Fin des années 1990</strong> : les navires remplacent le Morse par des systèmes satellites. En 1997, la Marine nationale française émet son dernier message en Morse.</li>
          </ul>
          <h3>Le Morse aujourd'hui</h3>
          <ul>
            <li>Les <strong>radioamateurs</strong> l'utilisent toujours dans le monde entier : il passe là où la voix ne passe plus, avec très peu de puissance et du matériel simple.</li>
            <li>Depuis 2003, il n'est plus obligatoire pour obtenir une licence de radioamateur, mais beaucoup l'apprennent par plaisir.</li>
            <li>Les balises de navigation aérienne émettent encore leur identifiant en Morse, et la lumière (lampes de signalisation) sert encore entre navires.</li>
            <li>C'est aussi un moyen de communication pour certaines personnes en situation de handicap, avec un seul bouton ou un clignement des yeux.</li>
          </ul>
          <h3>Devenir radioamateur</h3>
          <p>En France, il faut passer un examen (réglementation et technique) pour obtenir un indicatif. Les <strong>radio-clubs</strong> préparent à l'examen et prêtent souvent du matériel. On peut aussi commencer par <strong>écouter</strong> les ondes avec un simple récepteur, sans licence.</p>` },
        { type: 'callout', variant: 'tip', title: 'Pour continuer', html: '<p>Refais les exercices d\'écoute en augmentant la vitesse, émets des mots avec le manipulateur chaque jour, et utilise le traducteur pour envoyer des messages secrets à tes amis… à la lampe de poche !</p>' },
        { type: 'quiz', questions: [
          { q: 'En quelle année SOS a-t-il été adopté ?', options: ['1844', '1906', '1912'], answer: 1 },
          { q: 'Le Morse est-il encore obligatoire pour être radioamateur ?', options: ['Non, plus depuis 2003', 'Oui, partout', 'Seulement en France'], answer: 0 },
          { q: 'Pourquoi le Morse reste-t-il utilisé à la radio ?', options: ['Il passe quand la voix ne passe plus, avec peu de puissance', 'Il est plus secret', 'C\'est une obligation légale'], answer: 0 }
        ] }
      ]
    }
  ]
});

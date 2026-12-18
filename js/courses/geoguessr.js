/* Parcours : GeoGuessr — se repérer dans le monde, des bases au niveau compétitif */
window.COURSES = window.COURSES || [];
window.COURSES.push({
  id: 'geoguessr',
  title: 'GeoGuessr',
  icon: '🌍',
  color: '#ffb057',
  tagline: 'Apprends à reconnaître un pays en quelques secondes, des indices évidents aux astuces des pros.',
  description: 'Un parcours en 4 niveaux pour lire les indices de Google Street View : routes, langues, panneaux, végétation, « méta » et stratégie compétitive.',
  levels: [
    { id: 'debutant', icon: '🌱', title: 'Débutant', description: 'Les règles du jeu et les indices universels : sens de circulation, soleil, alphabets et langues.' },
    { id: 'intermediaire', icon: '🧭', title: 'Intermédiaire', description: 'Plaques, marquages routiers, panneaux, végétation et voiture Google.' },
    { id: 'avance', icon: '🗺️', title: 'Avancé', description: 'Différencier les pays voisins, continent par continent.' },
    { id: 'expert', icon: '🏆', title: 'Expert', description: 'Stratégie de placement, duels et méthode d\'entraînement des meilleurs joueurs.' }
  ],
  lessons: [
    /* ======================= DÉBUTANT ======================= */
    {
      id: 'comprendre-le-jeu', level: 'debutant', duration: '10 min',
      title: 'Comprendre le jeu',
      summary: 'Modes de jeu, système de points et méthode « en entonnoir ».',
      blocks: [
        { type: 'text', html: `
          <h3>Le principe</h3>
          <p>Tu es placé quelque part dans le monde sur une image <strong>Google Street View</strong>. Tu dois deviner où tu es en posant un repère (« pin ») sur la carte. Plus tu es proche, plus tu marques de points.</p>
          <h3>Le score</h3>
          <ul>
            <li>Une partie classique compte <strong>5 manches</strong>, chacune notée jusqu'à <strong>5 000 points</strong> (25 000 au total).</li>
            <li>Les points baissent avec la distance, et l'échelle dépend de la taille de la carte : sur la carte du monde, se tromper de quelques centaines de kilomètres coûte peu, se tromper de continent coûte presque tout.</li>
          </ul>
          <h3>Les modes de déplacement</h3>
          <ul>
            <li><strong>Moving</strong> : tu peux te déplacer le long des routes. Idéal pour apprendre (chercher un panneau, une ville).</li>
            <li><strong>No Move</strong> : tu peux tourner et zoomer, mais pas avancer.</li>
            <li><strong>NMPZ</strong> (No Move, No Pan, No Zoom) : une seule image figée. Le mode des experts : chaque détail compte.</li>
          </ul>
          <h3>La méthode en entonnoir</h3>
          <p>Raisonne toujours du plus large au plus précis :</p>
          <ol><li><strong>Hémisphère / continent</strong> (sens de circulation, soleil, végétation)</li><li><strong>Pays</strong> (langue, plaques, panneaux, marquages)</li><li><strong>Région</strong> (relief, climat, architecture, indicatifs)</li><li><strong>Lieu exact</strong> (noms de rues, villes sur les panneaux)</li></ol>` },
        { type: 'callout', variant: 'tip', title: 'Conseil de départ', html: '<p>Joue d\'abord en mode <strong>Moving</strong> sans limite de temps : cherche des panneaux, lis-les, puis vérifie sur la carte. Tu apprendras énormément en observant avant de cliquer.</p>' },
        { type: 'quiz', questions: [
          { q: 'Combien de points maximum peut-on marquer sur une manche classique ?', options: ['1 000', '5 000', '25 000'], answer: 1 },
          { q: 'Que signifie NMPZ ?', options: ['No Map, Pin Zero', 'No Move, No Pan, No Zoom', 'New Map Per Zone'], answer: 1 },
          { q: 'Dans la méthode en entonnoir, on commence par…', options: ['Lire les noms de rues', 'Déterminer le continent / l\'hémisphère', 'Poser un pin au hasard'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'sens-circulation', level: 'debutant', duration: '10 min',
      title: 'Le sens de circulation',
      summary: 'L\'indice le plus rapide : de quel côté roulent les voitures ?',
      blocks: [
        { type: 'text', html: `
          <p>La majorité du monde roule à droite. Repérer qu'on <strong>roule à gauche</strong> élimine immédiatement la plupart des pays.</p>
          <h3>Comment le voir ?</h3>
          <ul>
            <li>La position des véhicules qui viennent en face ou qui sont garés.</li>
            <li>Le côté de la route où roule la voiture Google (souvent visible dans son ombre ou sur les routes étroites).</li>
            <li>La face visible des panneaux : ils sont tournés vers le sens de circulation.</li>
            <li>Sur les autoroutes, le sens des voies et des bretelles.</li>
          </ul>` },
        { type: 'table', headers: ['Région', 'Pays qui roulent à gauche (couverts par Street View)'], rows: [
          ['Europe', 'Royaume-Uni, Irlande, Malte, Île de Man, Jersey, Guernesey'],
          ['Afrique', 'Afrique du Sud, Eswatini, Lesotho, Botswana, Kenya, Ouganda'],
          ['Asie', 'Japon, Inde, Sri Lanka, Bangladesh, Bhoutan, Thaïlande, Malaisie, Singapour, Indonésie, Hong Kong, Macao'],
          ['Océanie', 'Australie, Nouvelle-Zélande'],
          ['Amériques', 'Îles Vierges américaines (le reste du continent roule à droite)']
        ] },
        { type: 'flashcards', title: 'Gauche ou droite ?', cards: [
          { front: '🇯🇵 Japon', back: '⬅️ À gauche' },
          { front: '🇿🇦 Afrique du Sud', back: '⬅️ À gauche' },
          { front: '🇧🇷 Brésil', back: '➡️ À droite' },
          { front: '🇹🇭 Thaïlande', back: '⬅️ À gauche' },
          { front: '🇮🇩 Indonésie', back: '⬅️ À gauche' },
          { front: '🇵🇭 Philippines', back: '➡️ À droite' },
          { front: '🇰🇪 Kenya', back: '⬅️ À gauche' },
          { front: '🇳🇬 Nigeria', back: '➡️ À droite' },
          { front: '🇲🇹 Malte', back: '⬅️ À gauche' },
          { front: '🇰🇷 Corée du Sud', back: '➡️ À droite' }
        ] },
        { type: 'quiz', questions: [
          { q: 'Tu vois des voitures rouler à gauche dans un paysage tropical asiatique. Lequel de ces pays est possible ?', options: ['Philippines', 'Vietnam', 'Thaïlande'], answer: 2 },
          { q: 'Quel pays européen continental roule à gauche ?', options: ['Aucun', 'Le Portugal', 'La Suède'], answer: 0, explain: 'En Europe, seuls le Royaume-Uni, l\'Irlande, Malte (et les îles anglo-normandes / Man) roulent à gauche. La Suède est passée à droite en 1967.' },
          { q: 'En Afrique, lequel de ces pays roule à gauche ?', options: ['Sénégal', 'Kenya', 'Ghana'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'soleil-hemisphere', level: 'debutant', duration: '10 min',
      title: 'Le soleil et l\'hémisphère',
      summary: 'Utiliser le soleil, les ombres et la boussole pour savoir où tu es.',
      blocks: [
        { type: 'text', html: `
          <h3>La règle</h3>
          <ul>
            <li>Dans l'<strong>hémisphère Nord</strong> (hors tropiques), le soleil est vers le <strong>sud</strong> en milieu de journée : les ombres pointent vers le nord.</li>
            <li>Dans l'<strong>hémisphère Sud</strong>, le soleil est vers le <strong>nord</strong> : les ombres pointent vers le sud.</li>
            <li>Entre les tropiques, le soleil peut être au nord ou au sud selon la saison : l'indice est alors peu fiable, mais un soleil très haut (ombres courtes) suggère une zone tropicale.</li>
          </ul>
          <h3>Comment l'utiliser</h3>
          <ol>
            <li>Repère la direction du soleil (ou des ombres) dans l'image.</li>
            <li>Regarde la <strong>boussole</strong> de l'interface pour savoir si tu regardes vers le nord ou le sud.</li>
            <li>Déduis l'hémisphère. Attention : tôt le matin et le soir, le soleil est surtout à l'est ou à l'ouest.</li>
          </ol>` },
        { type: 'callout', variant: 'key', title: 'Autres indices climatiques', html: '<ul><li><strong>Neige</strong> : élimine la plupart des zones tropicales (sauf en haute montagne).</li><li>Les saisons sont inversées : un paysage enneigé avec des décorations de Noël est dans l\'hémisphère Nord.</li><li>La végétation d\'hiver (arbres nus) n\'existe pas dans les tropiques humides.</li></ul>' },
        { type: 'quiz', questions: [
          { q: 'Tu regardes vers le nord et le soleil est devant toi à midi. Tu es probablement…', options: ['Dans l\'hémisphère Nord', 'Dans l\'hémisphère Sud', 'Au pôle Nord'], answer: 1 },
          { q: 'Près de l\'équateur, la direction du soleil est…', options: ['Très fiable', 'Peu fiable', 'Toujours au nord'], answer: 1 },
          { q: 'Dans l\'hémisphère Nord (hors tropiques), les ombres de midi pointent vers…', options: ['Le nord', 'Le sud', 'L\'est'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'alphabets', level: 'debutant', duration: '15 min',
      title: 'Reconnaître les alphabets',
      summary: 'Chaque écriture réduit énormément le nombre de pays possibles.',
      blocks: [
        { type: 'text', html: `<p>Même sans comprendre une langue, reconnaître son <strong>écriture</strong> te place souvent dans une poignée de pays.</p>` },
        { type: 'table', headers: ['Écriture', 'Exemple', 'Pays (couverts par Street View)'], rows: [
          ['Cyrillique', 'Москва', 'Russie, Ukraine, Bulgarie, Serbie, Macédoine du Nord, Monténégro, Kazakhstan, Kirghizistan, Mongolie'],
          ['Grec', 'Αθήνα', 'Grèce, Chypre'],
          ['Hébreu', 'ירושלים', 'Israël'],
          ['Arabe', 'عمّان', 'Jordanie, Émirats arabes unis, Qatar, Tunisie, …'],
          ['Thaï', 'กรุงเทพ', 'Thaïlande'],
          ['Khmer', 'ភ្នំពេញ', 'Cambodge'],
          ['Lao', 'ວຽງຈັນ', 'Laos'],
          ['Hangeul (coréen)', '서울', 'Corée du Sud'],
          ['Japonais (kana + kanji)', '東京・とうきょう', 'Japon'],
          ['Chinois traditionnel', '臺北', 'Taïwan, Hong Kong, Macao'],
          ['Devanagari', 'दिल्ली', 'Inde (Nord), Népal'],
          ['Bengali', 'ঢাকা', 'Bangladesh (et Bengale-Occidental en Inde)'],
          ['Cinghalais', 'කොළඹ', 'Sri Lanka (avec le tamoul)'],
          ['Géorgien', 'თბილისი', 'Géorgie'],
          ['Arménien', 'Երևան', 'Arménie']
        ] },
        { type: 'callout', variant: 'tip', title: 'Distinguer les pays cyrilliques', html: '<ul><li><strong>Ukrainien</strong> : lettres <code>і</code>, <code>ї</code>, <code>є</code>.</li><li><strong>Bulgare</strong> : lettre <code>ъ</code> très fréquente au milieu des mots.</li><li><strong>Serbe / macédonien</strong> : lettre <code>ј</code> (j latin) ; le macédonien a aussi <code>ќ</code> et <code>ѓ</code>.</li><li><strong>Kazakh</strong> : <code>ә</code>, <code>ғ</code>, <code>қ</code>, <code>ң</code>, <code>ұ</code>.</li><li><strong>Mongol</strong> : <code>ө</code> et <code>ү</code> fréquents.</li><li><strong>Russe</strong> : <code>ы</code> et <code>э</code>, sans les lettres ci-dessus.</li></ul>' },
        { type: 'flashcards', title: 'Quelle écriture ?', cards: [
          { front: '<span style="font-size:2rem">ภาษาไทย</span>', back: 'Thaï → 🇹🇭 Thaïlande' },
          { front: '<span style="font-size:2rem">한국어</span>', back: 'Hangeul → 🇰🇷 Corée du Sud' },
          { front: '<span style="font-size:2rem">ქართული</span>', back: 'Géorgien → 🇬🇪 Géorgie' },
          { front: '<span style="font-size:2rem">Ελληνικά</span>', back: 'Grec → 🇬🇷 Grèce / Chypre' },
          { front: '<span style="font-size:2rem">עברית</span>', back: 'Hébreu → 🇮🇱 Israël' },
          { front: '<span style="font-size:2rem">ひらがな</span>', back: 'Kana japonais → 🇯🇵 Japon' },
          { front: '<span style="font-size:2rem">বাংলা</span>', back: 'Bengali → 🇧🇩 Bangladesh' },
          { front: '<span style="font-size:2rem">Україна</span>', back: 'Cyrillique avec « ї » → 🇺🇦 Ukraine' },
          { front: '<span style="font-size:2rem">සිංහල</span>', back: 'Cinghalais → 🇱🇰 Sri Lanka' }
        ] },
        { type: 'quiz', questions: [
          { q: 'Tu lis « Київ » sur un panneau. Où es-tu ?', options: ['Russie', 'Ukraine', 'Bulgarie'], answer: 1, explain: 'La lettre « ї » n\'existe qu\'en ukrainien.' },
          { q: 'Une écriture tout en rondeurs avec des petites boucles, dans un pays qui roule à gauche en Asie du Sud-Est :', options: ['Thaïlande', 'Corée du Sud', 'Japon'], answer: 0 },
          { q: 'Des caractères avec des cercles et des barres (ex : 서울) indiquent…', options: ['La Chine', 'Le Japon', 'La Corée du Sud'], answer: 2 }
        ] }
      ]
    },
    {
      id: 'langues-latines', level: 'debutant', duration: '20 min',
      title: 'Les langues à alphabet latin',
      summary: 'Les lettres spéciales qui trahissent une langue (et donc un pays).',
      blocks: [
        { type: 'text', html: `<p>Beaucoup de pays utilisent l'alphabet latin, mais presque chaque langue a ses <strong>lettres ou combinaisons caractéristiques</strong>. Apprends-les : c'est l'un des indices les plus fiables du jeu.</p>` },
        { type: 'table', headers: ['Lettres / indices', 'Langue', 'Pays'], rows: [
          ['ß, ä, ö, ü', 'Allemand', 'Allemagne, Autriche (la Suisse n\'utilise pas le ß)'],
          ['ł, ą, ę, ż, ź, ś, ń', 'Polonais', 'Pologne'],
          ['ř, ů, ě', 'Tchèque', 'Tchéquie'],
          ['ľ, ĺ, ô, ä', 'Slovaque', 'Slovaquie'],
          ['ő, ű, « sz », « gy »', 'Hongrois', 'Hongrie'],
          ['ș, ț, ă, î, â', 'Roumain', 'Roumanie (et Moldavie)'],
          ['ı (i sans point), ğ, ş, ç', 'Turc', 'Turquie'],
          ['æ, ø, å', 'Danois / norvégien', 'Danemark, Norvège'],
          ['å, ä, ö', 'Suédois', 'Suède (et côte de la Finlande)'],
          ['ä, ö, lettres doublées (« aa », « kk »)', 'Finnois', 'Finlande'],
          ['õ, ä, ö, ü', 'Estonien', 'Estonie'],
          ['ā, ē, ī, ū, ķ, ļ, ņ', 'Letton', 'Lettonie'],
          ['ė, ą, į, ų, ū', 'Lituanien', 'Lituanie'],
          ['þ, ð', 'Islandais', 'Islande'],
          ['č, ć, đ, š, ž', 'Croate / serbe latin / bosnien', 'Croatie, Bosnie, Monténégro, Serbie'],
          ['č, š, ž (sans ć ni đ)', 'Slovène', 'Slovénie'],
          ['ħ, ġ, ż', 'Maltais', 'Malte'],
          ['ñ', 'Espagnol', 'Espagne, Amérique latine hispanophone'],
          ['ã, õ, ç, « ção »', 'Portugais', 'Portugal, Brésil'],
          ['ư, ơ, đ + nombreux accents', 'Vietnamien', 'Vietnam'],
          ['« ll », « dd », beaucoup de « w » et « y »', 'Gallois', 'Pays de Galles (Royaume-Uni)']
        ] },
        { type: 'flashcards', title: 'Quelle langue ?', cards: [
          { front: 'Ulica Złota', back: '🇵🇱 Polonais (ł)' },
          { front: 'Náměstí Míru', back: '🇨🇿 Tchèque (ě, í)' },
          { front: 'Strada Ștefan cel Mare', back: '🇷🇴 Roumain (ș)' },
          { front: 'Kirkegårdsveien', back: '🇳🇴 Norvégien ou 🇩🇰 Danois (å)' },
          { front: 'Rauhankatu', back: '🇫🇮 Finnois (« -katu » = rue, voyelles doublées)' },
          { front: 'Reykjavíkurvegur / Þingvellir', back: '🇮🇸 Islandais (þ)' },
          { front: 'Rua da Liberdade', back: '🇵🇹 / 🇧🇷 Portugais (« rua »)' },
          { front: 'Atatürk Caddesi', back: '🇹🇷 Turc (« caddesi » = avenue)' },
          { front: 'Kõrtsi tee', back: '🇪🇪 Estonien (õ)' },
          { front: 'Gedimino prospektas', back: '🇱🇹 Lituanien (terminaisons en -as)' }
        ] },
        { type: 'quiz', questions: [
          { q: 'Tu vois le mot « Główna » sur un panneau.', options: ['Tchéquie', 'Pologne', 'Hongrie'], answer: 1 },
          { q: 'La lettre « ő » est typique du…', options: ['Hongrois', 'Allemand', 'Turc'], answer: 0 },
          { q: 'Un panneau avec « Gyógyszertár »…', options: ['Finlande', 'Hongrie', 'Estonie'], answer: 1, explain: '« gy » et « sz » sont caractéristiques du hongrois.' },
          { q: 'La lettre « ı » (i sans point) indique…', options: ['La Turquie', 'La Roumanie', 'Le Portugal'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'domaines-indicatifs', level: 'debutant', duration: '10 min',
      title: 'Domaines internet et indicatifs téléphoniques',
      summary: 'Les publicités et enseignes donnent souvent le pays directement.',
      blocks: [
        { type: 'text', html: `
          <p>Les enseignes, publicités et camions affichent souvent un <strong>site web</strong> ou un <strong>numéro de téléphone</strong>. C'est un indice quasi certain du pays.</p>
          <ul>
            <li>Les <strong>domaines</strong> : <code>.fr</code>, <code>.de</code>, <code>.pl</code>, <code>.com.br</code>, <code>.co.za</code>, <code>.com.au</code>, <code>.co.nz</code>…</li>
            <li>Les <strong>indicatifs</strong> internationaux (« +33 »), ou le format local des numéros.</li>
          </ul>` },
        { type: 'table', headers: ['Indicatif', 'Pays', 'Indicatif', 'Pays'], rows: [
          ['+1', 'États-Unis, Canada', '+55', 'Brésil'],
          ['+7', 'Russie, Kazakhstan', '+56', 'Chili'],
          ['+27', 'Afrique du Sud', '+57', 'Colombie'],
          ['+33', 'France', '+61', 'Australie'],
          ['+34', 'Espagne', '+62', 'Indonésie'],
          ['+39', 'Italie', '+63', 'Philippines'],
          ['+44', 'Royaume-Uni', '+64', 'Nouvelle-Zélande'],
          ['+48', 'Pologne', '+66', 'Thaïlande'],
          ['+49', 'Allemagne', '+81', 'Japon'],
          ['+52', 'Mexique', '+82', 'Corée du Sud'],
          ['+54', 'Argentine', '+254', 'Kenya']
        ] },
        { type: 'callout', variant: 'tip', title: 'Astuce', html: '<p>Aux États-Unis et au Canada, l\'<strong>indicatif régional</strong> (les 3 premiers chiffres d\'un numéro, ex. 212 pour New York) permet même de trouver l\'État ou la province.</p>' },
        { type: 'quiz', questions: [
          { q: 'Tu lis « www.exemple.co.za » sur un camion.', options: ['Zambie', 'Afrique du Sud', 'Zanzibar'], answer: 1 },
          { q: 'Un numéro commençant par +55 indique…', options: ['Le Brésil', 'Le Mexique', 'L\'Argentine'], answer: 0 },
          { q: 'Le domaine « .com.au » correspond à…', options: ['L\'Autriche', 'L\'Australie'], answer: 1 }
        ] }
      ]
    },

    /* ======================= INTERMÉDIAIRE ======================= */
    {
      id: 'plaques', level: 'intermediaire', duration: '15 min',
      title: 'Les plaques d\'immatriculation',
      summary: 'Couleur, forme et bande : des indices visibles même floutés.',
      blocks: [
        { type: 'text', html: `
          <p>Google floute les plaques, mais leur <strong>couleur</strong>, leur <strong>forme</strong> et la présence d'une <strong>bande colorée</strong> restent souvent visibles.</p>` },
        { type: 'table', headers: ['Indice', 'Où ?'], rows: [
          ['Bande bleue à gauche (UE)', 'La plupart des pays de l\'Union européenne'],
          ['Plaques jaunes à l\'avant et à l\'arrière', 'Pays-Bas, Luxembourg'],
          ['Plaque blanche à l\'avant, jaune à l\'arrière', 'Royaume-Uni'],
          ['Plaques jaunes', 'Israël'],
          ['Pas de bande bleue, plaque blanche', 'Suisse (pays hors UE)'],
          ['Plaque blanche avec bande bleue en haut (format Mercosur)', 'Brésil, Argentine, Uruguay, Paraguay'],
          ['Plaques très variées selon l\'État', 'États-Unis (une seule plaque arrière dans certains États)']
        ] },
        { type: 'callout', variant: 'warn', title: 'Attention', html: '<p>Les plaques étrangères existent partout (touristes, frontaliers) : regarde <strong>plusieurs véhicules</strong> avant de conclure.</p>' },
        { type: 'quiz', questions: [
          { q: 'Tu vois des voitures avec des plaques jaunes à l\'avant ET à l\'arrière en Europe.', options: ['Royaume-Uni', 'Pays-Bas ou Luxembourg', 'Allemagne'], answer: 1 },
          { q: 'Plaque avant blanche, plaque arrière jaune, conduite à gauche :', options: ['Irlande', 'Royaume-Uni', 'Malte'], answer: 1 },
          { q: 'Des plaques avec une bande bleue en haut en Amérique du Sud indiquent…', options: ['Le format Mercosur (Brésil, Argentine…)', 'Le Chili', 'La Colombie'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'marquages-routiers', level: 'intermediaire', duration: '15 min',
      title: 'Les marquages routiers',
      summary: 'Couleur des lignes centrales et des bords de route.',
      blocks: [
        { type: 'text', html: `
          <h3>La ligne centrale</h3>
          <ul>
            <li><strong>Jaune</strong> : États-Unis, Canada, Mexique et une grande partie de l'Amérique latine ; en Europe, la <strong>Norvège</strong> et la <strong>Finlande</strong> ; en Asie, la <strong>Corée du Sud</strong>.</li>
            <li><strong>Blanche</strong> : la grande majorité de l'Europe, ainsi que de nombreux pays d'Asie, d'Afrique et d'Océanie.</li>
          </ul>
          <h3>Les lignes de bord</h3>
          <ul>
            <li><strong>Lignes de bord jaunes</strong> : très typiques de l'<strong>Afrique du Sud</strong> et de ses voisins (Eswatini, Lesotho, Botswana).</li>
            <li>L'absence totale de lignes est fréquente sur les petites routes partout dans le monde : ce n'est pas un indice en soi.</li>
          </ul>
          <h3>Le style des pointillés</h3>
          <p>La longueur des tirets, leur espacement, la présence d'une double ligne ou de lignes de bord continues/discontinues varient d'un pays à l'autre. Par exemple, la Suède utilise souvent des <strong>lignes de bord discontinues</strong> à longs tirets sur les routes principales.</p>` },
        { type: 'callout', variant: 'tip', title: 'Combiner les indices', html: '<p>Ligne centrale jaune + forêts de conifères + écriture latine en Europe → pense <strong>Norvège ou Finlande</strong>, puis regarde la langue (« veg » / « vei » en norvégien, « tie » / « katu » en finnois).</p>' },
        { type: 'quiz', questions: [
          { q: 'Lignes centrales jaunes en Scandinavie :', options: ['Suède', 'Danemark', 'Norvège'], answer: 2 },
          { q: 'Des lignes de bord jaunes dans un pays qui roule à gauche en Afrique :', options: ['Afrique du Sud', 'Nigeria', 'Sénégal'], answer: 0 },
          { q: 'Ligne centrale jaune et écriture coréenne :', options: ['Japon', 'Corée du Sud', 'Taïwan'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'panneaux-bornes', level: 'intermediaire', duration: '20 min',
      title: 'Panneaux, bornes et poteaux',
      summary: 'Le mobilier routier : un vocabulaire visuel propre à chaque pays.',
      blocks: [
        { type: 'text', html: `
          <h3>Les panneaux STOP</h3>
          <p>Le panneau octogonal rouge est quasi universel, mais le mot change :</p>
          <ul>
            <li><strong>STOP</strong> : Europe, Amérique du Nord, beaucoup de pays.</li>
            <li><strong>ALTO</strong> : Mexique et une partie de l'Amérique centrale.</li>
            <li><strong>PARE</strong> : Brésil, Argentine, Chili, Colombie, Pérou…</li>
            <li><strong>ARRÊT</strong> : Québec.</li>
            <li><strong>止まれ</strong> dans un triangle rouge pointe en bas : Japon.</li>
          </ul>
          <h3>Les panneaux de danger</h3>
          <ul>
            <li><strong>Triangle à bord rouge</strong> : la plupart de l'Europe, de l'Afrique et de l'Asie.</li>
            <li><strong>Losange jaune</strong> : Amériques, Australie, Nouvelle-Zélande, Irlande, Japon (avec des variantes).</li>
            <li>Un fond <strong>jaune</strong> à l'intérieur du triangle (au lieu de blanc) se voit dans plusieurs pays (Suède, Finlande, Pologne, Grèce…).</li>
          </ul>
          <h3>Les unités de vitesse</h3>
          <p>Les panneaux en <strong>mph</strong> indiquent les États-Unis ou le Royaume-Uni. L'Irlande, elle, est en km/h : un bon moyen de distinguer les deux pays.</p>
          <h3>Les bornes (bollards) et poteaux électriques</h3>
          <p>Les petites bornes au bord des routes (couleur, forme, bande, réflecteur) et les poteaux électriques (bois, béton, forme des isolateurs) sont <strong>propres à chaque pays</strong>. Ce sont des indices de niveau avancé, indispensables en NMPZ. Ils s'apprennent avec des images : utilise les guides visuels comme <strong>Plonk It</strong> ou <strong>GeoHints</strong>, pays par pays.</p>` },
        { type: 'callout', variant: 'key', title: 'Méthode d\'apprentissage', html: '<p>Quand tu te trompes de pays, ouvre le guide du pays correct et regarde sa borne, son poteau et ses panneaux. En quelques semaines, ta mémoire visuelle fera le travail toute seule.</p>' },
        { type: 'quiz', questions: [
          { q: 'Un panneau « PARE » octogonal signale plutôt…', options: ['Le Mexique', 'Le Brésil ou un pays andin', 'L\'Espagne'], answer: 1 },
          { q: 'Panneaux de danger en losange jaune et conduite à gauche, avec des panneaux en km/h en Europe :', options: ['Royaume-Uni', 'Irlande', 'Malte'], answer: 1 },
          { q: 'Une limite de vitesse en mph, conduite à droite :', options: ['États-Unis', 'Canada', 'Royaume-Uni'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'vegetation-paysage', level: 'intermediaire', duration: '15 min',
      title: 'Végétation, sol et architecture',
      summary: 'Lire un paysage pour deviner climat et région.',
      blocks: [
        { type: 'text', html: `
          <h3>La couleur du sol</h3>
          <ul>
            <li><strong>Terre rouge</strong> : Brésil, nombreux pays d'Afrique de l'Est et australe, Australie (outback), Asie du Sud-Est.</li>
            <li><strong>Sable et désert</strong> : Afrique du Nord, Moyen-Orient, sud-ouest des États-Unis, Mexique du Nord, nord du Chili.</li>
          </ul>
          <h3>La végétation</h3>
          <ul>
            <li><strong>Bouleaux et conifères</strong> : Scandinavie, pays baltes, Russie, Canada.</li>
            <li><strong>Eucalyptus</strong> : Australie, mais aussi plantés massivement au Portugal, en Espagne, au Brésil, en Uruguay, en Afrique du Sud…</li>
            <li><strong>Rizières</strong> : Asie du Sud et du Sud-Est.</li>
            <li><strong>Cactus</strong> : Mexique, sud-ouest des États-Unis.</li>
            <li><strong>Oliviers et cyprès</strong> : bassin méditerranéen.</li>
            <li><strong>Palmiers et végétation luxuriante</strong> : zones tropicales.</li>
          </ul>
          <h3>L'architecture</h3>
          <ul>
            <li><strong>Maisons en bois rouge</strong> : Suède (et une partie de la Norvège et de la Finlande).</li>
            <li><strong>Briques rouges et maisons mitoyennes</strong> : Royaume-Uni, Pays-Bas, Belgique.</li>
            <li><strong>Toits en tuiles terre cuite</strong> : Europe du Sud, Amérique latine.</li>
            <li><strong>Grands immeubles préfabriqués</strong> : ex-URSS et Europe de l'Est.</li>
            <li><strong>Trottoirs pavés noirs et blancs (« calçada »)</strong> : Portugal (et parfois Brésil).</li>
          </ul>` },
        { type: 'callout', variant: 'tip', title: 'Rappel', html: '<p>Le paysage donne une <strong>région du monde</strong>, rarement un pays précis. Combine-le toujours avec un indice « dur » : langue, plaques, panneaux, marquages.</p>' },
        { type: 'quiz', questions: [
          { q: 'Terre rouge, conduite à droite, panneaux en portugais :', options: ['Portugal', 'Brésil', 'Angola'], answer: 1, explain: 'L\'Angola n\'est pas couvert par Street View, et le Portugal n\'a pas ce sol rouge tropical.' },
          { q: 'Des eucalyptus suffisent-ils à affirmer qu\'on est en Australie ?', options: ['Oui', 'Non'], answer: 1 },
          { q: 'Petites maisons en bois rouge et forêts de pins :', options: ['Suède', 'Espagne', 'Grèce'], answer: 0 }
        ] }
      ]
    },
    {
      id: 'meta-voiture', level: 'intermediaire', duration: '15 min',
      title: 'La « méta » : voiture et caméras Google',
      summary: 'Les indices liés à la façon dont Street View a été filmé.',
      blocks: [
        { type: 'text', html: `
          <p>La « méta » regroupe les indices qui ne viennent pas du pays lui-même mais de la <strong>façon dont les images ont été prises</strong>. Ils sont très efficaces, mais peuvent changer quand Google met à jour la couverture.</p>
          <h3>Les générations de caméra</h3>
          <ul>
            <li><strong>Gen 2</strong> : images anciennes, plus floues et basses en résolution. Ne subsistent que dans certains pays ou régions.</li>
            <li><strong>Gen 3</strong> : la génération la plus répandue pendant des années, bonne qualité.</li>
            <li><strong>Gen 4</strong> : la plus récente, images très nettes et lumineuses.</li>
            <li><strong>Trekker</strong> (caméra portée à dos d'homme) : sentiers, monuments, zones sans route.</li>
          </ul>
          <p>Savoir quelle génération est présente dans quel pays permet d'éliminer des candidats.</p>
          <h3>La voiture visible</h3>
          <p>En regardant vers le bas, on voit parfois une partie de la voiture : sa couleur, une galerie de toit, une antenne, un « snorkel » (prise d'air surélevée, célèbre pour le <strong>Kenya</strong>)… Certains pays ont des voitures très reconnaissables.</p>
          <h3>Autres indices de méta</h3>
          <ul>
            <li>La <strong>date de capture</strong> et la saison.</li>
            <li>La présence d'une <strong>voiture d'escorte</strong> ou d'un véhicule qui suit la Google Car dans certains pays.</li>
            <li>Le « flou » particulier de certaines zones ou l'aspect du ciel.</li>
          </ul>` },
        { type: 'callout', variant: 'warn', title: 'Indices fragiles', html: '<p>Les indices de méta évoluent à chaque nouvelle couverture. Vérifie régulièrement les guides à jour (Plonk It, GeoHints) plutôt que de te fier à une liste ancienne.</p>' },
        { type: 'quiz', questions: [
          { q: 'Qu\'est-ce que la « méta » dans GeoGuessr ?', options: ['Les indices liés à la prise de vue Google', 'Le nombre de points', 'La carte du monde'], answer: 0 },
          { q: 'Quelle génération de caméra donne les images les plus nettes ?', options: ['Gen 2', 'Gen 3', 'Gen 4'], answer: 2 },
          { q: 'Pourquoi la méta est-elle un indice « fragile » ?', options: ['Elle change quand Google met à jour la couverture', 'Elle est interdite', 'Elle n\'existe qu\'en NMPZ'], answer: 0 }
        ] }
      ]
    },

    /* ======================= AVANCÉ ======================= */
    {
      id: 'europe', level: 'avance', duration: '25 min',
      title: 'Europe : différencier les voisins',
      summary: 'Les pièges classiques entre pays européens proches.',
      blocks: [
        { type: 'table', headers: ['Pays à distinguer', 'Indices clés'], rows: [
          ['Espagne / Portugal', 'Langue (« calle » vs « rua », ñ vs ã/ç). Calçada noire et blanche au Portugal. Eucalyptus fréquents dans le nord du Portugal.'],
          ['France / Belgique', 'Langue néerlandaise en Flandre, plaques belges à caractères rouges, maisons en briques plus fréquentes en Belgique.'],
          ['Allemagne / Autriche / Suisse', 'Suisse : pas de bande UE sur les plaques, pas de « ß ». Autriche : relief alpin, plaques à bordure rouge-blanc-rouge. Allemagne : plaques avec bande UE et lettres de ville.'],
          ['Royaume-Uni / Irlande', 'Irlande : km/h, panneaux de danger en losange jaune, panneaux bilingues anglais/irlandais. Royaume-Uni : mph, plaques jaunes à l\'arrière.'],
          ['Norvège / Suède / Finlande', 'Norvège : ligne centrale jaune, relief marqué, fjords. Finlande : ligne centrale jaune, langue finnoise, terrain plat et lacs. Suède : lignes blanches, maisons rouges, å/ä/ö.'],
          ['Pays baltes', 'Estonie : õ. Lettonie : macrons (ā, ē, ī) et ķ, ļ. Lituanie : ė, ų, terminaisons en -as/-is.'],
          ['Tchéquie / Slovaquie', 'Tchèque : ř, ů, ě. Slovaque : ľ, ô, ä.'],
          ['Balkans', 'Cyrillique : Serbie, Macédoine du Nord, Bulgarie (distinguer par les lettres spéciales). Latin : Croatie, Slovénie, Bosnie, Monténégro, Albanie (ë, ç).'],
          ['Pologne', 'Langue (ł, ż…), grandes plaines, panneaux de danger à fond jaune.']
        ] },
        { type: 'callout', variant: 'tip', title: 'Exercice conseillé', html: '<p>Joue des parties sur une carte « Europe » et, après chaque manche, note dans un carnet l\'indice qui t\'aurait permis de trouver le bon pays. Révise ce carnet chaque semaine.</p>' },
        { type: 'quiz', questions: [
          { q: 'Panneau « Rua », trottoir pavé noir et blanc :', options: ['Espagne', 'Portugal', 'Italie'], answer: 1 },
          { q: 'Plaque sans bande bleue UE, langue allemande, montagnes :', options: ['Autriche', 'Suisse', 'Allemagne'], answer: 1 },
          { q: 'Panneau bilingue avec de l\'irlandais, vitesse en km/h :', options: ['Royaume-Uni', 'Irlande'], answer: 1 },
          { q: 'Ligne centrale jaune, terrain plat avec des lacs, mots en « -tie » :', options: ['Norvège', 'Finlande', 'Suède'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'ameriques', level: 'avance', duration: '20 min',
      title: 'Les Amériques',
      summary: 'Du Canada à la Patagonie : langues, panneaux et paysages.',
      blocks: [
        { type: 'text', html: `
          <h3>Amérique du Nord</h3>
          <ul>
            <li><strong>États-Unis</strong> : mph, lignes centrales jaunes, boîtes aux lettres au bord des routes, immense diversité de paysages. Les plaques et les panneaux varient par État.</li>
            <li><strong>Canada</strong> : km/h, panneaux bilingues au Nouveau-Brunswick et « ARRÊT » au Québec, forêts boréales.</li>
            <li><strong>Mexique</strong> : « ALTO », espagnol, topes (dos d'âne), paysages désertiques au nord et tropicaux au sud.</li>
          </ul>
          <h3>Amérique du Sud</h3>
          <ul>
            <li><strong>Brésil</strong> : portugais, terre rouge, plaques Mercosur, végétation tropicale, poteaux en béton.</li>
            <li><strong>Argentine</strong> : espagnol, plaines immenses (pampa), Patagonie au sud, plaques Mercosur.</li>
            <li><strong>Uruguay</strong> : plat et vert, eucalyptus, plaques Mercosur.</li>
            <li><strong>Chili</strong> : pays très étroit entre les Andes et l'océan, désert au nord, forêts et lacs au sud.</li>
            <li><strong>Pays andins</strong> (Pérou, Bolivie, Équateur, Colombie) : montagnes, altitude, marchés colorés. La Colombie est très verte et vallonnée.</li>
          </ul>` },
        { type: 'callout', variant: 'key', title: 'Méthode pour les grands pays', html: '<p>Dans les pays immenses (États-Unis, Brésil, Canada, Argentine, Russie, Australie), deviner le bon pays ne suffit pas : apprends à reconnaître les <strong>grandes régions</strong> (climat, relief, végétation) pour viser juste à quelques centaines de kilomètres près.</p>' },
        { type: 'quiz', questions: [
          { q: 'Panneau octogonal « ALTO » :', options: ['Mexique', 'Brésil', 'Argentine'], answer: 0 },
          { q: 'Où voit-on des panneaux « ARRÊT » ?', options: ['Au Québec', 'En Louisiane', 'En Haïti uniquement'], answer: 0 },
          { q: 'Plaines immenses, plaques Mercosur, espagnol :', options: ['Brésil', 'Argentine', 'Chili'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'asie-oceanie-afrique', level: 'avance', duration: '25 min',
      title: 'Asie, Océanie et Afrique',
      summary: 'Les indices principaux des pays les plus fréquents.',
      blocks: [
        { type: 'table', headers: ['Pays', 'Indices clés'], rows: [
          ['Japon', 'Conduite à gauche, kana/kanji, routes étroites et très propres, miroirs aux carrefours, poteaux électriques omniprésents.'],
          ['Corée du Sud', 'Conduite à droite, hangeul, ligne centrale jaune, grands ensembles d\'immeubles.'],
          ['Taïwan', 'Conduite à droite, caractères chinois traditionnels, nombreux scooters.'],
          ['Thaïlande', 'Conduite à gauche, écriture thaïe, végétation tropicale.'],
          ['Indonésie / Malaisie', 'Conduite à gauche, alphabet latin (« Jalan », « Jl. »). La Malaisie a plus d\'influences anglaises et chinoises dans les enseignes.'],
          ['Philippines', 'Conduite à droite, anglais et filipino, jeepneys et tricycles motorisés.'],
          ['Inde', 'Conduite à gauche, devanagari et autres écritures régionales, circulation dense.'],
          ['Australie', 'Conduite à gauche, terre rouge, eucalyptus, losanges jaunes, grandes distances.'],
          ['Nouvelle-Zélande', 'Conduite à gauche, très vert et vallonné, moutons, panneaux en losange jaune.'],
          ['Afrique du Sud', 'Conduite à gauche, lignes de bord jaunes, anglais et afrikaans (« straat », « weg »).'],
          ['Kenya / Ouganda', 'Conduite à gauche, terre rouge, anglais et swahili (Kenya).'],
          ['Ghana / Nigeria', 'Conduite à droite, anglais, terre rouge, végétation tropicale.'],
          ['Sénégal', 'Conduite à droite, français, paysage sec et sableux.']
        ] },
        { type: 'callout', variant: 'tip', title: 'Astuce Japon', html: '<p>Les numéros affichés sur les poteaux électriques, les miroirs convexes orange aux intersections et l\'extrême propreté des routes sont des signes immédiats du Japon.</p>' },
        { type: 'quiz', questions: [
          { q: 'Jeepneys colorés, conduite à droite, anglais :', options: ['Indonésie', 'Philippines', 'Malaisie'], answer: 1 },
          { q: 'Conduite à gauche, très vert, vallonné, panneaux en losange jaune :', options: ['Nouvelle-Zélande', 'Kenya', 'Thaïlande'], answer: 0 },
          { q: 'Conduite à droite, langue française, Afrique de l\'Ouest :', options: ['Sénégal', 'Ghana', 'Botswana'], answer: 0 }
        ] }
      ]
    },

    /* ======================= EXPERT ======================= */
    {
      id: 'strategie-placement', level: 'expert', duration: '15 min',
      title: 'Stratégie de placement et gestion du risque',
      summary: 'Maximiser ses points même quand on n\'est pas sûr.',
      blocks: [
        { type: 'text', html: `
          <h3>Le placement « de couverture » (hedging)</h3>
          <p>Quand tu hésites entre deux pays <strong>voisins</strong>, placer ton pin <strong>entre les deux</strong> (près de la frontière) garantit un score correct dans les deux cas, au lieu de risquer un très mauvais score.</p>
          <p>Quand les candidats sont <strong>éloignés</strong> (ex. Argentine ou Nouvelle-Zélande), il faut au contraire choisir : un pin au milieu de l'océan ne rapporte rien.</p>
          <h3>Viser le centre de gravité</h3>
          <p>Dans un pays dont tu ne connais pas la région, vise la zone où se trouve <strong>la majeure partie de la couverture Street View</strong> (souvent les régions peuplées), pas le centre géographique.</p>
          <h3>Gérer son temps</h3>
          <ul>
            <li>Commence par un tour d'horizon rapide (360°) à la recherche d'indices forts.</li>
            <li>En mode Moving, ne roule pas indéfiniment : fixe-toi une limite et avance vers les intersections ou les villes.</li>
            <li>Si tu as trouvé le pays avec certitude, utilise le temps restant pour la région.</li>
          </ul>` },
        { type: 'callout', variant: 'key', title: 'Penser en espérance de points', html: '<p>Les meilleurs joueurs ne cherchent pas à « avoir raison », mais à maximiser leur score moyen. Un pin prudent à 3 500 points vaut mieux qu\'un pari à 50 % entre 5 000 et 500.</p>' },
        { type: 'quiz', questions: [
          { q: 'Tu hésites entre la Belgique et les Pays-Bas. Où placer ton pin ?', options: ['Au centre de la Belgique', 'Près de la frontière entre les deux', 'En Allemagne'], answer: 1 },
          { q: 'Tu hésites entre le Chili et la Nouvelle-Zélande. Placer le pin au milieu…', options: ['Est une bonne idée', 'Ne rapporte presque rien'], answer: 1 },
          { q: 'Dans un grand pays inconnu, vise plutôt…', options: ['Le centre géographique', 'La zone qui concentre la couverture Street View', 'La capitale systématiquement'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'duels-competition', level: 'expert', duration: '15 min',
      title: 'Duels et jeu compétitif',
      summary: 'Les spécificités du jeu en face-à-face et en classement.',
      blocks: [
        { type: 'text', html: `
          <h3>Le fonctionnement des duels</h3>
          <ul>
            <li>Chaque joueur commence avec des <strong>points de vie</strong>.</li>
            <li>À chaque manche, celui qui a le moins bon score perd des points de vie égaux à la <strong>différence de score</strong> (avec un multiplicateur qui augmente au fil des manches).</li>
            <li>Dès qu'un joueur a validé, un <strong>compte à rebours</strong> se lance pour l'autre : la vitesse est une arme.</li>
          </ul>
          <h3>Adapter sa stratégie</h3>
          <ul>
            <li><strong>Si tu mènes largement</strong> : joue la sécurité, vise un score correct et évite les erreurs de continent.</li>
            <li><strong>Si tu es mené</strong> : prends des risques, vise précis pour récupérer des points.</li>
            <li><strong>Guess rapide</strong> : quand tu es sûr du pays, valide vite pour mettre ton adversaire sous pression.</li>
          </ul>
          <h3>Le NMPZ, le format roi</h3>
          <p>Sans mouvement ni zoom, il ne reste que l'image : bornes, poteaux, couleur des lignes, végétation, génération de caméra, voiture. C'est le format qui récompense le plus la <strong>connaissance visuelle</strong> fine.</p>` },
        { type: 'callout', variant: 'tip', title: 'Apprendre des meilleurs', html: '<p>Regarde des parties commentées de joueurs professionnels : observe <strong>où leurs yeux vont en premier</strong> (le sol, les poteaux, le ciel) et à quelle vitesse ils éliminent les pays.</p>' },
        { type: 'quiz', questions: [
          { q: 'En duel, combien de points de vie perd le joueur le moins précis ?', options: ['Toujours 1 000', 'La différence de score (multipliée selon la manche)', 'La totalité'], answer: 1 },
          { q: 'Tu mènes largement à la dernière manche. Meilleure stratégie ?', options: ['Prendre un gros risque', 'Jouer la sécurité', 'Ne pas répondre'], answer: 1 },
          { q: 'Quel format exige le plus de connaissances visuelles fines ?', options: ['Moving', 'NMPZ', 'Partie classique sans limite'], answer: 1 }
        ] }
      ]
    },
    {
      id: 'plan-entrainement-geo', level: 'expert', duration: '15 min',
      title: 'Plan d\'entraînement vers le top',
      summary: 'Outils, routine et méthode pour progresser durablement.',
      blocks: [
        { type: 'table', headers: ['Outil', 'Utilité'], rows: [
          ['Plonk It', 'Guide très complet, pays par pays, avec images des bornes, poteaux, plaques et indices.'],
          ['GeoHints', 'Fiches visuelles et comparatives (panneaux, bornes, poteaux, langues…).'],
          ['Seterra', 'Quiz de géographie pour connaître les régions, provinces et capitales.'],
          ['Cartes communautaires', 'Cartes d\'entraînement ciblées (un pays, un type d\'indice, des bornes uniquement…).'],
          ['Google Maps', 'Pour vérifier après coup et explorer une région en Street View.']
        ] },
        { type: 'text', html: `
          <h3>Une routine efficace</h3>
          <ol>
            <li><strong>1 pays (ou 1 région) par semaine</strong> : étudie son guide, puis joue une carte dédiée.</li>
            <li><strong>Joue en NMPZ</strong> régulièrement pour entraîner l'œil, même si c'est difficile au début.</li>
            <li><strong>Revois tes erreurs</strong> : à chaque mauvaise réponse, identifie l'indice manqué et ajoute-le à tes notes.</li>
            <li><strong>Utilise des cartes mémoire</strong> (répétition espacée) pour les bornes, poteaux et langues.</li>
            <li><strong>Joue en compétition</strong> (duels classés) pour apprendre à décider vite sous pression.</li>
          </ol>
          <h3>Les étapes de progression</h3>
          <ul>
            <li><strong>Niveau 1</strong> : continent fiable grâce au sens de circulation, au soleil et aux écritures.</li>
            <li><strong>Niveau 2</strong> : pays fiable grâce aux langues, plaques et marquages.</li>
            <li><strong>Niveau 3</strong> : pays reconnu en quelques secondes grâce aux bornes, poteaux et à la méta.</li>
            <li><strong>Niveau 4</strong> : région précise dans les grands pays, jeu rapide et stratégique en duel.</li>
          </ul>` },
        { type: 'callout', variant: 'key', title: 'Le secret des meilleurs', html: '<p>Ce n\'est pas une mémoire exceptionnelle mais un <strong>volume énorme de parties</strong> combiné à une <strong>revue systématique des erreurs</strong>. Chaque erreur analysée est un indice que tu ne rateras plus.</p>' },
        { type: 'quiz', questions: [
          { q: 'Quelle habitude fait le plus progresser ?', options: ['Jouer beaucoup sans regarder ses erreurs', 'Analyser chaque erreur et noter l\'indice manqué', 'Jouer uniquement en mode Moving'], answer: 1 },
          { q: 'Pourquoi jouer en NMPZ même quand on débute ?', options: ['Pour entraîner l\'observation fine', 'Parce que c\'est plus facile', 'Pour gagner plus de points'], answer: 0 },
          { q: 'Quel outil sert à apprendre les régions et provinces ?', options: ['Seterra', 'Stockfish', 'Chessable'], answer: 0 }
        ] }
      ]
    }
  ]
});

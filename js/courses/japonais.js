/* Parcours : Japonais — des kanas aux premières phrases */
(function () {
  const SALUTS = [
    { jp: 'おはようございます', r: 'ohayō gozaimasu', fr: 'Bonjour (le matin)' },
    { jp: 'こんにちは', r: 'konnichiwa', fr: 'Bonjour (la journée)' },
    { jp: 'こんばんは', r: 'konbanwa', fr: 'Bonsoir' },
    { jp: 'さようなら', r: 'sayōnara', fr: 'Au revoir (pour longtemps)' },
    { jp: 'またね', r: 'mata ne', fr: 'À plus ! (familier)' },
    { jp: 'ありがとうございます', r: 'arigatō gozaimasu', fr: 'Merci (poli)' },
    { jp: 'すみません', r: 'sumimasen', fr: 'Excusez-moi' },
    { jp: 'ごめんなさい', r: 'gomen nasai', fr: 'Pardon, désolé' },
    { jp: 'はい', r: 'hai', fr: 'Oui' },
    { jp: 'いいえ', r: 'iie', fr: 'Non' },
    { jp: 'おねがいします', r: 'onegai shimasu', fr: 'S\'il vous plaît' },
    { jp: 'はじめまして', r: 'hajimemashite', fr: 'Enchanté (première rencontre)' },
    { jp: 'いただきます', r: 'itadakimasu', fr: 'Formule avant de manger' },
    { jp: 'ごちそうさまでした', r: 'gochisōsama deshita', fr: 'Formule après le repas' },
    { jp: 'おやすみなさい', r: 'oyasumi nasai', fr: 'Bonne nuit' }
  ];
  const NOMBRES = [
    { jp: 'いち', k: '一', fr: '1' }, { jp: 'に', k: '二', fr: '2' }, { jp: 'さん', k: '三', fr: '3' }, { jp: 'よん', k: '四', fr: '4' },
    { jp: 'ご', k: '五', fr: '5' }, { jp: 'ろく', k: '六', fr: '6' }, { jp: 'なな', k: '七', fr: '7' }, { jp: 'はち', k: '八', fr: '8' },
    { jp: 'きゅう', k: '九', fr: '9' }, { jp: 'じゅう', k: '十', fr: '10' }, { jp: 'ひゃく', k: '百', fr: '100' }, { jp: 'せん', k: '千', fr: '1 000' },
    { jp: 'まん', k: '万', fr: '10 000' }
  ];
  const KATAKANA_MOTS = [
    { jp: 'コーヒー', fr: 'café' }, { jp: 'テレビ', fr: 'télévision' }, { jp: 'パソコン', fr: 'ordinateur' }, { jp: 'アイスクリーム', fr: 'glace' },
    { jp: 'ホテル', fr: 'hôtel' }, { jp: 'レストラン', fr: 'restaurant' }, { jp: 'フランス', fr: 'France' }, { jp: 'カメラ', fr: 'appareil photo' },
    { jp: 'ゲーム', fr: 'jeu vidéo' }, { jp: 'バス', fr: 'bus' }, { jp: 'タクシー', fr: 'taxi' }, { jp: 'ジュース', fr: 'jus de fruits' },
    { jp: 'パン', fr: 'pain' }, { jp: 'トイレ', fr: 'toilettes' }
  ];
  const QUOTIDIEN = [
    { jp: 'ひと', k: '人', fr: 'personne' }, { jp: 'ともだち', k: '友達', fr: 'ami(e)' }, { jp: 'せんせい', k: '先生', fr: 'professeur' },
    { jp: 'がくせい', k: '学生', fr: 'étudiant(e)' }, { jp: 'かぞく', k: '家族', fr: 'famille' }, { jp: 'こども', k: '子供', fr: 'enfant' },
    { jp: 'みず', k: '水', fr: 'eau' }, { jp: 'おちゃ', k: 'お茶', fr: 'thé' }, { jp: 'ごはん', k: 'ご飯', fr: 'riz cuit ; repas' },
    { jp: 'さかな', k: '魚', fr: 'poisson' }, { jp: 'にく', k: '肉', fr: 'viande' }, { jp: 'やさい', k: '野菜', fr: 'légumes' },
    { jp: 'いえ', k: '家', fr: 'maison' }, { jp: 'がっこう', k: '学校', fr: 'école' }, { jp: 'えき', k: '駅', fr: 'gare' },
    { jp: 'みせ', k: '店', fr: 'magasin' }, { jp: 'きょう', k: '今日', fr: 'aujourd\'hui' }, { jp: 'あした', k: '明日', fr: 'demain' },
    { jp: 'きのう', k: '昨日', fr: 'hier' }, { jp: 'いま', k: '今', fr: 'maintenant' }, { jp: 'ほん', k: '本', fr: 'livre' },
    { jp: 'くるま', k: '車', fr: 'voiture' }, { jp: 'でんしゃ', k: '電車', fr: 'train' }, { jp: 'いぬ', k: '犬', fr: 'chien' },
    { jp: 'ねこ', k: '猫', fr: 'chat' }, { jp: 'でんわ', k: '電話', fr: 'téléphone' }
  ];
  const KANJI1 = [
    { k: '日', jp: 'ひ', fr: 'soleil, jour', r: 'hi ; nichi' }, { k: '月', jp: 'つき', fr: 'lune, mois', r: 'tsuki ; getsu' },
    { k: '火', jp: 'ひ', fr: 'feu', r: 'hi ; ka' }, { k: '水', jp: 'みず', fr: 'eau', r: 'mizu ; sui' },
    { k: '木', jp: 'き', fr: 'arbre', r: 'ki ; moku' }, { k: '金', jp: 'かね', fr: 'or, argent', r: 'kane ; kin' },
    { k: '土', jp: 'つち', fr: 'terre', r: 'tsuchi ; do' }, { k: '人', jp: 'ひと', fr: 'personne', r: 'hito ; jin' },
    { k: '山', jp: 'やま', fr: 'montagne', r: 'yama ; san' }, { k: '川', jp: 'かわ', fr: 'rivière', r: 'kawa ; sen' },
    { k: '口', jp: 'くち', fr: 'bouche', r: 'kuchi ; kō' }, { k: '大', jp: 'おおきい', fr: 'grand', r: 'ōkii ; dai' },
    { k: '小', jp: 'ちいさい', fr: 'petit', r: 'chiisai ; shō' }, { k: '上', jp: 'うえ', fr: 'dessus, haut', r: 'ue ; jō' },
    { k: '下', jp: 'した', fr: 'dessous, bas', r: 'shita ; ka' }, { k: '中', jp: 'なか', fr: 'intérieur, milieu', r: 'naka ; chū' },
    { k: '本', jp: 'ほん', fr: 'livre ; origine', r: 'hon ; moto' }, { k: '年', jp: 'とし', fr: 'année', r: 'toshi ; nen' }
  ];
  const JOURS = [
    { jp: 'げつようび', k: '月曜日', fr: 'lundi (jour de la lune)' }, { jp: 'かようび', k: '火曜日', fr: 'mardi (jour du feu)' },
    { jp: 'すいようび', k: '水曜日', fr: 'mercredi (jour de l\'eau)' }, { jp: 'もくようび', k: '木曜日', fr: 'jeudi (jour du bois)' },
    { jp: 'きんようび', k: '金曜日', fr: 'vendredi (jour du métal)' }, { jp: 'どようび', k: '土曜日', fr: 'samedi (jour de la terre)' },
    { jp: 'にちようび', k: '日曜日', fr: 'dimanche (jour du soleil)' }
  ];
  const ALL_KANJI_WORDS = KANJI1.map(w => ({ k: w.k, jp: w.jp, fr: w.fr, r: w.r }));

  window.COURSES = window.COURSES || [];
  window.COURSES.push({
    id: 'japonais',
    title: 'Japonais',
    icon: '⛩️',
    color: '#ef476f',
    tagline: 'Lire les kanas, se présenter, conjuguer : les bases du japonais, avec la prononciation.',
    description: 'Un parcours en 4 niveaux : les hiragana et les katakana, les salutations, les nombres, la structure des phrases et les particules, la conjugaison des verbes et des adjectifs, les premiers kanjis et la politesse. Chaque mot et chaque phrase peut être écouté, et les exercices valident ta progression.',
    banner: { icon: 'あ', title: 'Commence par les hiragana', text: 'Le premier alphabet japonais, avec un tableau sonore et des exercices de lecture.', href: '#/japonais/hiragana-1' },
    levels: [
      { id: 'debutant', icon: '🌱', title: 'Débutant : lire', description: 'Les trois écritures, les hiragana, les katakana et les salutations.' },
      { id: 'intermediaire', icon: '🗣️', title: 'Intermédiaire : les phrases', description: 'Les nombres, « X は Y です », les particules, les verbes polis et le vocabulaire du quotidien.' },
      { id: 'avance', icon: '📚', title: 'Avancé : la conjugaison', description: 'La forme en て, les formes neutres, les adjectifs.' },
      { id: 'expert', icon: '🏯', title: 'Expert', description: 'Les premiers kanjis, la politesse et comment progresser.' }
    ],
    lessons: [
      /* ======================= DÉBUTANT ======================= */
      {
        id: 'decouvrir', level: 'debutant', duration: '10 min',
        title: 'Découvrir le japonais',
        summary: 'Trois écritures, une prononciation simple et des phrases « à l\'envers ».',
        blocks: [
          { type: 'text', html: `
            <h3>Trois écritures mélangées</h3>
            <ul>
              <li><strong>Les hiragana</strong> (ひらがな) : 46 signes arrondis, un par syllabe. Ils servent aux mots grammaticaux et aux terminaisons. C'est par eux qu'on commence.</li>
              <li><strong>Les katakana</strong> (カタカナ) : les mêmes 46 syllabes, en signes anguleux. Ils servent surtout aux mots étrangers : コーヒー (kōhī, café).</li>
              <li><strong>Les kanjis</strong> (漢字) : des caractères venus de Chine, qui représentent une idée. Il en faut environ 2 000 pour lire un journal.</li>
            </ul>
            <p>Une même phrase mélange les trois : <strong>私はコーヒーを飲みます</strong> (« je bois du café ») contient des kanjis (私, 飲), des hiragana (は, を, みます) et des katakana (コーヒー). Les hiragana et les katakana sont appelés ensemble les <strong>kanas</strong>.</p>
            <h3>Une prononciation facile pour un francophone</h3>
            <ul>
              <li>Seulement <strong>5 voyelles</strong> : a, i, u (entre « ou » et « u »), e (« é »), o. Elles se prononcent toujours pareil.</li>
              <li>Chaque syllabe a la même durée, sans accent tonique fort.</li>
              <li>Les <strong>voyelles longues</strong> (ō, ū…) durent deux fois plus longtemps et changent le sens : おばさん (obasan, tante) et おばあさん (obāsan, grand-mère).</li>
            </ul>
            <h3>Le verbe à la fin</h3>
            <p>L'ordre de la phrase est <strong>sujet – complément – verbe</strong> : « Je café bois ». Des petits mots appelés <strong>particules</strong> indiquent le rôle de chaque mot (sujet, objet, lieu…). Il n'y a ni article, ni genre, ni pluriel, et le verbe ne change pas selon la personne.</p>` },
          { type: 'callout', variant: 'key', title: 'Le rōmaji', html: '<p>Le <strong>rōmaji</strong> est l\'écriture du japonais en lettres latines (ex. <em>sushi</em>). Il aide au début, mais les Japonais ne l\'utilisent presque jamais : apprends les kanas dès le départ, ça prend seulement quelques jours pour les hiragana !</p>' },
          { type: 'quiz', questions: [
            { q: 'Quelle écriture sert surtout aux mots étrangers ?', options: ['Les hiragana', 'Les katakana', 'Les kanjis'], answer: 1 },
            { q: 'Où se place le verbe dans la phrase japonaise ?', options: ['Au début', 'Au milieu', 'À la fin'], answer: 2 },
            { q: 'Combien de voyelles en japonais ?', options: ['5', '7', '12'], answer: 0 },
            { q: 'Par quoi commence-t-on à apprendre l\'écriture ?', options: ['Les kanjis', 'Les hiragana', 'Le rōmaji uniquement'], answer: 1 }
          ] }
        ]
      },
      {
        id: 'hiragana-1', level: 'debutant', duration: '25 min',
        title: 'Les hiragana (1/3) : あ か さ た な',
        summary: 'Les 25 premiers hiragana.',
        blocks: [
          { type: 'text', html: `<p>Les kanas sont rangés dans un tableau de 5 colonnes (a, i, u, e, o) : chaque ligne ajoute une consonne. Attention aux trois exceptions : <strong>し = shi</strong>, <strong>ち = chi</strong> et <strong>つ = tsu</strong>.</p>
            <p>Pour mémoriser, invente une image pour chaque signe : <strong>く</strong> (ku) ressemble à un bec de coucou, <strong>し</strong> (shi) à un hameçon, <strong>つ</strong> (tsu) à une vague de tsunami.</p>` },
          { type: 'kanatable', rows: 'a k s t n', title: 'Les lignes a, k, s, t, n' },
          { type: 'kanadrill', rows: 'a k s t n', count: 15, title: 'Lis les hiragana', prompt: 'Choisis la bonne lecture.' },
          { type: 'kanadrill', rows: 'a k s t n', count: 10, mode: 'type', title: 'Écris la lecture', prompt: 'Tape la lecture en rōmaji (ex. « ka »).' }
        ]
      },
      {
        id: 'hiragana-2', level: 'debutant', duration: '25 min',
        title: 'Les hiragana (2/3) : は ま や ら わ ん',
        summary: 'La fin du tableau de base : les 46 hiragana au complet.',
        blocks: [
          { type: 'text', html: `<p>Exceptions de ce groupe : <strong>ふ = fu</strong> (un son entre « f » et « h »), la ligne <strong>r</strong> se prononce entre « r » et « l » (la langue touche le palais une fois), et <strong>を</strong> se prononce « o » : il ne sert qu'à une particule. <strong>ん</strong> (n) est le seul son sans voyelle.</p>
            <p>Attention aux paires qui se ressemblent : <strong>ぬ / め</strong>, <strong>ね / れ / わ</strong>, <strong>る / ろ</strong>, <strong>は / ほ</strong>.</p>` },
          { type: 'kanatable', rows: 'h m y r w nn', title: 'Les lignes h, m, y, r, w et ん' },
          { type: 'kanadrill', rows: 'h m y r w nn', count: 12, title: 'Lis les nouveaux hiragana' },
          { type: 'kanatable', set: 'base', title: 'Les 46 hiragana' },
          { type: 'kanadrill', set: 'base', count: 20, title: 'Révision : les 46 hiragana' }
        ]
      },
      {
        id: 'hiragana-3', level: 'debutant', duration: '25 min',
        title: 'Les hiragana (3/3) : les sons modifiés',
        summary: 'Les accents ゛ et ゜, les sons combinés, le petit っ et les voyelles longues.',
        blocks: [
          { type: 'text', html: `
            <h3>Le dakuten ゛ et le handakuten ゜</h3>
            <p>Deux petits traits <strong>゛</strong> rendent la consonne « sonore » : か (ka) → が (ga), さ → ざ, た → だ, は → ば. Un petit rond <strong>゜</strong> sur la ligne h donne des « p » : は → ぱ (pa).</p>` },
          { type: 'kanatable', set: 'daku', title: 'Les sons sonores (25)', caption: 'じ et ぢ se prononcent tous deux « ji », ず et づ « zu » : on utilise presque toujours じ et ず.' },
          { type: 'text', html: `
            <h3>Les sons combinés (yōon)</h3>
            <p>Une syllabe en « i » suivie d'un <strong>petit</strong> ゃ, ゅ ou ょ forme un seul son : き + ゃ = <strong>きゃ</strong> (kya), し + ょ = <strong>しょ</strong> (sho). Compare <em>きや</em> (ki-ya, deux syllabes) et <em>きゃ</em> (kya, une seule).</p>` },
          { type: 'kanatable', set: 'yoon', title: 'Les sons combinés (33)' },
          { type: 'text', html: `
            <h3>Le petit っ : doubler la consonne</h3>
            <p>Un <strong>petit っ</strong> marque une courte pause et double la consonne suivante : きて (kite, viens) / きって (kitte, timbre). Il ne se prononce pas, il se « tient ».</p>
            <h3>Les voyelles longues</h3>
            <p>On allonge une voyelle en ajoutant une voyelle : おかあさん (okāsan, mère), おにいさん (onīsan, grand frère). Les sons « o » longs s'écrivent le plus souvent avec <strong>う</strong> : がっこう (gakkō, école), ありがとう (arigatō). On voit aussi « gakkou » en rōmaji.</p>` },
          { type: 'kanadrill', set: 'daku', count: 12, title: 'Lis les sons sonores' },
          { type: 'kanadrill', set: 'yoon', count: 12, title: 'Lis les sons combinés' }
        ]
      },
      {
        id: 'katakana', level: 'debutant', duration: '30 min',
        title: 'Les katakana',
        summary: 'Le second alphabet, pour les mots étrangers.',
        blocks: [
          { type: 'text', html: `
            <p>Les katakana représentent <strong>exactement les mêmes sons</strong> que les hiragana, avec des signes plus anguleux. Ils servent aux mots étrangers, aux noms de pays et de personnes étrangères, aux onomatopées et à mettre un mot en valeur (comme notre italique).</p>
            <p>Une nouveauté : le trait <strong>ー</strong> allonge la voyelle : コーヒー (kōhī). Pour les sons qui n'existent pas en japonais, on utilise de petites voyelles : ファ (fa), ティ (ti), ウィ (wi)…</p>
            <p>Pièges classiques : <strong>シ</strong> (shi) / <strong>ツ</strong> (tsu), <strong>ソ</strong> (so) / <strong>ン</strong> (n). Les traits de シ et ン sont plutôt horizontaux et remontent depuis le bas ; ceux de ツ et ソ sont plutôt verticaux et descendent.</p>` },
          { type: 'kanatable', set: 'base', script: 'kata', both: true, title: 'Les 46 katakana', caption: 'Le bouton en haut permet de comparer avec les hiragana. Clique sur un signe pour l\'entendre.' },
          { type: 'kanadrill', set: 'base', script: 'kata', count: 20, title: 'Lis les katakana' },
          { type: 'vocab', title: 'Des mots en katakana : devine-les !', words: KATAKANA_MOTS, caption: 'Lis chaque mot à voix haute : c\'est souvent un mot anglais ou français « à la japonaise ». Clique pour vérifier.' },
          { type: 'vocabdrill', words: KATAKANA_MOTS, count: 10, title: 'Lis les mots en katakana' }
        ]
      },
      {
        id: 'salutations', level: 'debutant', duration: '15 min',
        title: 'Saluer et remercier',
        summary: 'Les expressions indispensables de tous les jours.',
        blocks: [
          { type: 'phrases', title: 'Les expressions de base', items: SALUTS.map(s => ({ jp: s.jp, r: s.r, fr: s.fr })) },
          { type: 'callout', variant: 'tip', title: 'Bon à savoir', html: '<ul><li>Dans こんにちは et こんばんは, le は final se prononce <strong>wa</strong> : c\'est en fait une particule (voir plus loin).</li><li><strong>すみません</strong> sert à tout : s\'excuser, attirer l\'attention d\'un serveur, et même remercier quelqu\'un qui s\'est donné du mal.</li><li>On salue souvent en s\'inclinant légèrement plutôt qu\'en se serrant la main.</li></ul>' },
          { type: 'vocabdrill', words: SALUTS, count: 10, title: 'Que veut dire cette expression ?' },
          { type: 'vocabdrill', words: SALUTS, count: 8, mode: 'fr-jp', title: 'Et dans l\'autre sens ?' }
        ]
      },

      /* ======================= INTERMÉDIAIRE ======================= */
      {
        id: 'nombres', level: 'intermediaire', duration: '20 min',
        title: 'Les nombres',
        summary: 'Compter de 1 à 10 000, l\'heure et l\'âge.',
        blocks: [
          { type: 'vocab', title: 'Les nombres', words: NOMBRES },
          { type: 'text', html: `
            <p>Les nombres se construisent comme un calcul : 11 = 10 + 1 = <strong>じゅういち</strong> (jūichi), 20 = 2 × 10 = <strong>にじゅう</strong> (nijū), 35 = 3 × 10 + 5 = <strong>さんじゅうご</strong>.</p>
            <ul>
              <li>4 et 7 ont deux lectures : <strong>よん / し</strong> et <strong>なな / しち</strong>. On préfère よん et なな, car し rappelle le mot « mort ».</li>
              <li>9 se dit <strong>きゅう</strong> (et parfois く).</li>
              <li>Quelques sons changent : 300 = <strong>さんびゃく</strong>, 600 = <strong>ろっぴゃく</strong>, 800 = <strong>はっぴゃく</strong>, 3 000 = <strong>さんぜん</strong>.</li>
              <li>Les grands nombres se comptent par <strong>dizaines de milliers</strong> (まん) : 50 000 = ごまん (« 5 dix-mille »).</li>
            </ul>
            <h3>L'heure, l'âge, le prix</h3>
            <p>On ajoute un mot après le nombre : <strong>じ</strong> pour l'heure (しちじ, 7 h ; attention : 4 h = よじ), <strong>さい</strong> pour l'âge (にじゅうさい, 20 ans), <strong>えん</strong> pour les yens (ひゃくえん, 100 yens).</p>` },
          { type: 'phrases', items: [
            { jp: 'いま なんじですか。', r: 'ima nan-ji desu ka', fr: 'Quelle heure est-il ?' },
            { jp: 'しちじです。', r: 'shichi-ji desu', fr: 'Il est 7 h.' },
            { jp: 'これは いくらですか。', r: 'kore wa ikura desu ka', fr: 'Combien coûte ceci ?' },
            { jp: 'さんびゃくえんです。', r: 'sanbyaku-en desu', fr: 'C\'est 300 yens.' }
          ] },
          { type: 'vocabdrill', words: NOMBRES, count: 10, title: 'Les nombres', mode: 'jp-fr' },
          { type: 'vocabdrill', words: NOMBRES, count: 10, title: 'Les nombres à l\'oreille', mode: 'listen' }
        ]
      },
      {
        id: 'phrases-desu', level: 'intermediaire', duration: '20 min',
        title: 'Se présenter : « X は Y です »',
        summary: 'La première structure de phrase, les questions et la négation.',
        blocks: [
          { type: 'text', html: `
            <p>La phrase la plus utile du japonais : <strong>X は Y です</strong> = « X, c'est Y ». La particule <strong>は</strong> (prononcée <strong>wa</strong>) indique le <strong>thème</strong> : ce dont on parle. <strong>です</strong> (desu, le « u » est presque muet) termine la phrase poliment.</p>
            <ul>
              <li><strong>Question</strong> : on ajoute <strong>か</strong> à la fin, comme un point d'interrogation parlé.</li>
              <li><strong>Négation</strong> : です devient <strong>ではありません</strong> (ou じゃないです, plus courant à l'oral).</li>
              <li><strong>Possession</strong> : <strong>の</strong> relie deux noms : わたしの ほん = mon livre (« le livre de moi »).</li>
              <li>On omet souvent le sujet quand il est évident : « がくせいです » suffit pour dire « je suis étudiant ».</li>
            </ul>` },
          { type: 'phrases', title: 'Exemples', items: [
            { jp: 'わたしは マリーです。', r: 'watashi wa Marī desu', fr: 'Je suis Marie.' },
            { jp: 'わたしは フランスじんです。', r: 'watashi wa furansu-jin desu', fr: 'Je suis français(e).', note: 'じん (人) après un pays = la nationalité.' },
            { jp: 'がくせいですか。', r: 'gakusei desu ka', fr: 'Es-tu étudiant(e) ?' },
            { jp: 'いいえ、がくせいではありません。', r: 'iie, gakusei dewa arimasen', fr: 'Non, je ne suis pas étudiant(e).' },
            { jp: 'これは なんですか。', r: 'kore wa nan desu ka', fr: 'Qu\'est-ce que c\'est ?' },
            { jp: 'これは わたしの ほんです。', r: 'kore wa watashi no hon desu', fr: 'C\'est mon livre.' },
            { jp: 'よろしく おねがいします。', r: 'yoroshiku onegai shimasu', fr: 'Ravi(e) de faire votre connaissance.' }
          ], caption: 'Les espaces sont ajoutés ici pour t\'aider : en japonais, on n\'écrit pas d\'espace entre les mots.' },
          { type: 'text', html: '<p><strong>これ / それ / あれ</strong> = ceci (près de moi) / cela (près de toi) / cela là-bas (loin de nous deux). Et <strong>どれ</strong> = lequel ?</p>' },
          { type: 'quiz', questions: [
            { q: 'Comment se prononce は quand c\'est une particule ?', options: ['ha', 'wa', 'ba'], answer: 1 },
            { q: 'Comment transformer une phrase en question ?', options: ['Ajouter か à la fin', 'Inverser les mots', 'Ajouter は au début'], answer: 0 },
            { q: '« わたしの ほん » veut dire…', options: ['mon livre', 'je suis un livre', 'le livre est à moi ?'], answer: 0 },
            { q: 'Quelle est la forme négative de です ?', options: ['ではありません', 'ですか', 'でした'], answer: 0 },
            { q: 'Que veut dire あれ ?', options: ['Cela, là-bas (loin de nous deux)', 'Ceci (près de moi)', 'Lequel ?'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'particules', level: 'intermediaire', duration: '25 min',
        title: 'Les particules',
        summary: 'Les petits mots qui indiquent le rôle de chaque mot dans la phrase.',
        blocks: [
          { type: 'table', headers: ['Particule', 'Rôle', 'Exemple'], rows: [
            ['は (wa)', 'Le thème : ce dont on parle', 'わたし<strong>は</strong> がくせいです (Moi, je suis étudiant)'],
            ['が (ga)', 'Le sujet (info nouvelle, ou avec ある/いる, すき…)', 'ねこ<strong>が</strong> います (Il y a un chat)'],
            ['を (o)', 'Le complément d\'objet direct', 'すし<strong>を</strong> たべます (Je mange des sushis)'],
            ['に (ni)', 'Le moment précis, la destination, le lieu où l\'on se trouve', 'しちじ<strong>に</strong> おきます (Je me lève à 7 h)'],
            ['で (de)', 'Le lieu d\'une action, le moyen', 'でんしゃ<strong>で</strong> いきます (J\'y vais en train)'],
            ['へ (e)', 'La direction', 'にほん<strong>へ</strong> いきます (Je vais au Japon)'],
            ['と (to)', '« et » (entre noms), « avec »', 'ともだち<strong>と</strong> (avec un ami)'],
            ['も (mo)', '« aussi » (remplace は, が ou を)', 'わたし<strong>も</strong> (moi aussi)'],
            ['の (no)', 'La possession, le lien entre deux noms', 'にほん<strong>の</strong> くるま (une voiture japonaise)'],
            ['か (ka)', 'La question (à la fin de la phrase)', 'いきます<strong>か</strong> (Tu y vas ?)']
          ] },
          { type: 'phrases', title: 'Des phrases complètes', items: [
            { jp: 'すしを たべます。', r: 'sushi o tabemasu', fr: 'Je mange des sushis.' },
            { jp: 'がっこうに いきます。', r: 'gakkō ni ikimasu', fr: 'Je vais à l\'école.' },
            { jp: 'いえで べんきょうします。', r: 'ie de benkyō shimasu', fr: 'J\'étudie à la maison.' },
            { jp: 'ともだちと えいがを みます。', r: 'tomodachi to eiga o mimasu', fr: 'Je regarde un film avec un ami.' },
            { jp: 'へやに ねこが います。', r: 'heya ni neko ga imasu', fr: 'Il y a un chat dans la chambre.' },
            { jp: 'わたしも いきます。', r: 'watashi mo ikimasu', fr: 'J\'y vais aussi.' }
          ] },
          { type: 'callout', variant: 'warn', title: 'は ou が ?', html: '<p>C\'est la question la plus difficile du japonais débutant ! En simplifiant : <strong>は</strong> présente le thème (« quant à… »), souvent déjà connu ; <strong>が</strong> met l\'accent sur le sujet, souvent une information nouvelle. « だれ<strong>が</strong> きましたか » (Qui est venu ?) → « マリー<strong>が</strong> きました » (C\'est Marie qui est venue).</p>' },
          { type: 'quiz', questions: [
            { q: 'すし ＿ たべます (je mange des sushis) : quelle particule ?', options: ['を', 'に', 'で'], answer: 0 },
            { q: 'でんしゃ ＿ いきます (j\'y vais en train) : quelle particule ?', options: ['で', 'を', 'が'], answer: 0 },
            { q: 'しちじ ＿ おきます (je me lève à 7 h) : quelle particule ?', options: ['に', 'で', 'の'], answer: 0 },
            { q: 'Que veut dire わたしも ?', options: ['Moi aussi', 'Mon', 'Avec moi'], answer: 0 },
            { q: 'いえ ＿ べんきょうします (j\'étudie à la maison) : quelle particule ?', options: ['で', 'を', 'へ'], answer: 0 },
            { q: 'Comment se prononce la particule を ?', options: ['o', 'wo obligatoirement', 'wa'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'verbes-masu', level: 'intermediaire', duration: '25 min',
        title: 'Les verbes à la forme polie (～ます)',
        summary: 'Les trois groupes de verbes et les quatre formes polies.',
        blocks: [
          { type: 'text', html: `
            <p>Bonne nouvelle : les verbes japonais <strong>ne changent pas selon la personne</strong> (je, tu, il…). Ils changent selon le temps (présent/futur ou passé), l'affirmatif ou le négatif, et le niveau de politesse.</p>
            <h3>Les trois groupes</h3>
            <ul>
              <li><strong>Groupe 2 (ichidan)</strong> : verbes en <strong>-iru / -eru</strong> (たべる, みる). On enlève る : たべ + ます.</li>
              <li><strong>Groupe 1 (godan)</strong> : tous les autres. Le dernier son passe de la colonne u à la colonne i : のむ → のみます, かく → かきます. Quelques verbes en -iru/-eru en font partie : かえる (rentrer), はいる (entrer)…</li>
              <li><strong>Irréguliers</strong> : する (faire) → します, くる (venir) → きます. する se combine avec des noms : べんきょう (étude) + する = étudier.</li>
            </ul>
            <h3>Les quatre formes polies</h3>
            <p>～<strong>ます</strong> (présent ou futur), ～<strong>ません</strong> (négatif), ～<strong>ました</strong> (passé), ～<strong>ませんでした</strong> (passé négatif).</p>` },
          { type: 'conjtable', verbs: ['たべる', 'みる', 'のむ', 'かく', 'いく', 'かえる', 'する', 'くる'], forms: ['masu', 'masen', 'mashita', 'masendeshita'], title: 'Huit verbes essentiels' },
          { type: 'conjdrill', verbs: ['たべる', 'みる', 'おきる', 'ねる', 'のむ', 'よむ', 'かく', 'はなす', 'まつ', 'かう', 'いく', 'かえる', 'する', 'くる', 'べんきょうする'], forms: ['masu', 'masen', 'mashita', 'masendeshita'], count: 12, title: 'Conjugue à la forme polie' }
        ]
      },
      {
        id: 'vocabulaire', level: 'intermediaire', duration: '25 min',
        title: 'Le vocabulaire du quotidien',
        summary: 'Personnes, nourriture, lieux, temps et objets : 26 mots courants.',
        blocks: [
          { type: 'vocab', title: '26 mots du quotidien', words: QUOTIDIEN, caption: 'Les mots sont écrits en kanjis avec leur lecture en hiragana. Clique sur une carte pour voir le sens, sur 🔊 pour l\'entendre.' },
          { type: 'callout', variant: 'tip', title: 'Une méthode efficace', html: '<p>Apprends 5 à 10 mots par jour et revois-les le lendemain, puis 3 jours après, puis une semaine après : c\'est la <strong>répétition espacée</strong>. Les applications de cartes mémoire (comme Anki) l\'automatisent.</p>' },
          { type: 'vocabdrill', words: QUOTIDIEN, count: 15, title: 'Japonais → français' },
          { type: 'vocabdrill', words: QUOTIDIEN, count: 10, mode: 'listen', title: 'Compréhension à l\'oreille' }
        ]
      },

      /* ======================= AVANCÉ ======================= */
      {
        id: 'forme-te', level: 'avance', duration: '25 min',
        title: 'La forme en て',
        summary: 'La forme la plus utile : demander, enchaîner, dire ce qu\'on est en train de faire.',
        blocks: [
          { type: 'text', html: `
            <p>La forme en て sert à :</p>
            <ul>
              <li><strong>demander poliment</strong> : ～てください (« s'il vous plaît, faites… ») : まってください (Attendez, s'il vous plaît) ;</li>
              <li><strong>dire ce qu'on fait en ce moment</strong> : ～ています : たべています (je suis en train de manger) ;</li>
              <li><strong>enchaîner des actions</strong> : おきて、たべて、いきます (je me lève, je mange et je pars).</li>
            </ul>
            <h3>Les règles</h3>
            <ul>
              <li><strong>Groupe 2</strong> : る → て (たべる → たべて).</li>
              <li><strong>Irréguliers</strong> : する → して, くる → きて.</li>
              <li><strong>Groupe 1</strong> : selon la dernière syllabe (une petite chanson aide beaucoup) :</li>
            </ul>` },
          { type: 'table', headers: ['Terminaison', 'Forme en て', 'Exemple'], rows: [
            ['う, つ, る', '～って', 'かう → かって, まつ → まって, かえる → かえって'],
            ['む, ぶ, ぬ', '～んで', 'のむ → のんで, あそぶ → あそんで, しぬ → しんで'],
            ['く', '～いて', 'かく → かいて'],
            ['ぐ', '～いで', 'およぐ → およいで'],
            ['す', '～して', 'はなす → はなして'],
            ['Exception : いく', 'いって', 'いく → いって (et non いいて)']
          ] },
          { type: 'conjtable', verbs: ['かう', 'まつ', 'かえる', 'のむ', 'あそぶ', 'かく', 'およぐ', 'はなす', 'いく', 'たべる', 'する', 'くる'], forms: ['dict', 'te'], title: 'La forme en て' },
          { type: 'phrases', items: [
            { jp: 'ちょっと まってください。', r: 'chotto matte kudasai', fr: 'Attendez un instant, s\'il vous plaît.' },
            { jp: 'ゆっくり はなしてください。', r: 'yukkuri hanashite kudasai', fr: 'Parlez lentement, s\'il vous plaît.' },
            { jp: 'いま ごはんを たべています。', r: 'ima gohan o tabete imasu', fr: 'Je suis en train de manger.' }
          ] },
          { type: 'conjdrill', verbs: ['かう', 'まつ', 'かえる', 'わかる', 'のむ', 'よむ', 'あそぶ', 'かく', 'およぐ', 'はなす', 'いく', 'たべる', 'みる', 'する', 'くる'], forms: ['te'], count: 12, title: 'Trouve la forme en て' }
        ]
      },
      {
        id: 'forme-neutre', level: 'avance', duration: '25 min',
        title: 'Les formes neutres (langage familier)',
        summary: 'Parler entre amis : ～ない, ～た et ～なかった.',
        blocks: [
          { type: 'text', html: `
            <p>Entre amis, en famille, et dans beaucoup de constructions grammaticales, on utilise les <strong>formes neutres</strong> au lieu de ～ます :</p>
            <ul>
              <li><strong>Présent</strong> : la forme du dictionnaire (たべる, いく).</li>
              <li><strong>Négatif ～ない</strong> : groupe 2 : る → ない (たべない). Groupe 1 : colonne u → colonne a + ない (のむ → のまない). Attention : う → <strong>わ</strong>ない (かう → かわない). Irréguliers : しない, こない. Exception : ある → <strong>ない</strong>.</li>
              <li><strong>Passé ～た</strong> : prends la forme en て et remplace て par た, で par だ (のんで → のんだ).</li>
              <li><strong>Passé négatif ～なかった</strong> : ない → なかった (たべなかった).</li>
            </ul>` },
          { type: 'conjtable', verbs: ['たべる', 'のむ', 'かう', 'かく', 'いく', 'ある', 'する', 'くる'], forms: ['dict', 'nai', 'ta', 'nakatta'], title: 'Les formes neutres' },
          { type: 'phrases', items: [
            { jp: 'あした いく？', r: 'ashita iku?', fr: 'Tu y vas demain ? (familier : l\'intonation montante suffit)' },
            { jp: 'ううん、いかない。', r: 'uun, ikanai', fr: 'Non, je n\'y vais pas.' },
            { jp: 'きのう なにを した？', r: 'kinō nani o shita?', fr: 'Qu\'est-ce que tu as fait hier ?' },
            { jp: 'えいがを みた。', r: 'eiga o mita', fr: 'J\'ai regardé un film.' }
          ] },
          { type: 'conjdrill', verbs: ['たべる', 'みる', 'ねる', 'のむ', 'よむ', 'かく', 'はなす', 'まつ', 'かう', 'いく', 'かえる', 'わかる', 'ある', 'する', 'くる'], forms: ['nai', 'ta', 'nakatta'], count: 15, title: 'Conjugue aux formes neutres' }
        ]
      },
      {
        id: 'adjectifs', level: 'avance', duration: '25 min',
        title: 'Les adjectifs en い et en な',
        summary: 'Deux familles d\'adjectifs, qui se conjuguent eux aussi.',
        blocks: [
          { type: 'text', html: `
            <p>En japonais, les adjectifs <strong>se conjuguent</strong> (négatif, passé…). Il en existe deux familles :</p>
            <ul>
              <li><strong>Adjectifs en い</strong> (たかい, おいしい) : on remplace le い final. Négatif ～<strong>くない</strong>, passé ～<strong>かった</strong>, passé négatif ～<strong>くなかった</strong>.</li>
              <li><strong>Adjectifs en な</strong> (しずか, げんき) : ils se comportent comme des noms. Négatif ～<strong>じゃない</strong>, passé ～<strong>だった</strong>. Devant un nom, ils prennent な : しずか<strong>な</strong> へや (une chambre calme).</li>
            </ul>
            <p>Pour être poli, on ajoute <strong>です</strong> : たかくないです, たかかったです. Pour les adjectifs en な : しずかでした (passé poli).</p>` },
          { type: 'callout', variant: 'warn', title: 'Deux pièges', html: '<ul><li><strong>いい</strong> (bon) devient よ- quand il se conjugue : よくない, よかった.</li><li><strong>きれい</strong> (beau, propre) finit par い mais c\'est un adjectif en な : きれいじゃない (et non きれくない).</li></ul>' },
          { type: 'conjtable', adjs: ['たかい', 'おいしい', 'いい', 'しずか', 'きれい', 'げんき'], forms: ['desu', 'neg', 'past', 'negpast'], title: 'Six adjectifs conjugués' },
          { type: 'vocab', title: 'Quelques adjectifs courants', words: [
            { jp: 'たかい', k: '高い', fr: 'cher ; haut' }, { jp: 'やすい', k: '安い', fr: 'bon marché' }, { jp: 'おおきい', k: '大きい', fr: 'grand' },
            { jp: 'ちいさい', k: '小さい', fr: 'petit' }, { jp: 'おいしい', fr: 'délicieux' }, { jp: 'あたらしい', k: '新しい', fr: 'nouveau' },
            { jp: 'さむい', k: '寒い', fr: 'froid (temps)' }, { jp: 'たのしい', k: '楽しい', fr: 'amusant' }, { jp: 'しずか', k: '静か', fr: 'calme' },
            { jp: 'きれい', fr: 'beau ; propre' }, { jp: 'げんき', k: '元気', fr: 'en forme' }, { jp: 'ゆうめい', k: '有名', fr: 'célèbre' }
          ] },
          { type: 'conjdrill', adjs: ['たかい', 'やすい', 'おおきい', 'おいしい', 'さむい', 'たのしい', 'いい', 'しずか', 'きれい', 'げんき', 'ゆうめい', 'べんり'], forms: ['neg', 'past', 'negpast'], count: 12, title: 'Conjugue les adjectifs' }
        ]
      },

      /* ======================= EXPERT ======================= */
      {
        id: 'kanji', level: 'expert', duration: '30 min',
        title: 'Les premiers kanjis',
        summary: 'Comment fonctionnent les kanjis, et 18 caractères de base.',
        blocks: [
          { type: 'text', html: `
            <p>Les <strong>kanjis</strong> sont des caractères qui représentent un sens. Beaucoup sont nés de dessins simplifiés : <strong>山</strong> (montagne) montre trois sommets, <strong>川</strong> (rivière) de l'eau qui coule, <strong>木</strong> (arbre) un tronc avec des branches et des racines, <strong>人</strong> (personne) quelqu'un qui marche.</p>
            <h3>Deux lectures</h3>
            <ul>
              <li><strong>La lecture japonaise (kun'yomi)</strong> : souvent utilisée quand le kanji est seul. 山 = やま (yama).</li>
              <li><strong>La lecture chinoise (on'yomi)</strong> : souvent utilisée dans les mots composés de plusieurs kanjis. 山 = さん (san), comme dans ふじさん 富士山 (le mont Fuji).</li>
            </ul>
            <p>Les kanjis se combinent : 日 (soleil) + 本 (origine) = <strong>日本</strong> (にほん, « l'origine du soleil » : le Japon !). 大 (grand) + 学 (étude) = <strong>大学</strong> (だいがく, université).</p>` },
          { type: 'vocab', title: '18 kanjis de base', words: KANJI1, caption: 'Sur chaque carte retournée : le sens, puis la lecture japonaise ; la lecture chinoise. Le 🔊 lit la lecture japonaise.' },
          { type: 'vocab', title: 'Les jours de la semaine', words: JOURS, caption: 'Les jours portent le nom des astres et des éléments, comme les noms latins des jours en français (lundi = jour de la Lune).' },
          { type: 'vocabdrill', words: ALL_KANJI_WORDS, count: 15, hideReading: true, title: 'Que veut dire ce kanji ?' }
        ]
      },
      {
        id: 'politesse', level: 'expert', duration: '15 min',
        title: 'La politesse et la culture',
        summary: 'Les niveaux de langue, les suffixes -san et les règles de savoir-vivre.',
        blocks: [
          { type: 'text', html: `
            <h3>Les niveaux de langue</h3>
            <ul>
              <li><strong>Le langage familier</strong> (formes neutres) : amis, famille.</li>
              <li><strong>Le langage poli</strong> (～です, ～ます) : avec les inconnus, les collègues, les commerçants. C'est celui à utiliser par défaut.</li>
              <li><strong>Le keigo</strong> (langage honorifique) : avec les clients, les supérieurs. On élève l'autre (いらっしゃいます au lieu de います) et on se rabaisse soi-même (おります). Tu l'entendras dans tous les magasins : いらっしゃいませ ! (Bienvenue !)</li>
            </ul>
            <h3>Les suffixes après les noms</h3>
            <ul>
              <li><strong>～さん</strong> : le plus courant, pour tout le monde (田中さん, M./Mme Tanaka). <strong>Jamais pour soi-même !</strong></li>
              <li><strong>～さま</strong> : très respectueux (clients).</li>
              <li><strong>～くん</strong> : garçons, ou jeunes collègues masculins.</li>
              <li><strong>～ちゃん</strong> : enfants, proches, avec affection.</li>
              <li><strong>～せんせい</strong> : professeurs, médecins.</li>
            </ul>
            <h3>Quelques usages</h3>
            <ul>
              <li>On appelle les gens par leur <strong>nom de famille</strong>, et on ne dit presque jamais « tu » (あなた) : on répète le nom de la personne.</li>
              <li>On enlève ses chaussures en entrant dans une maison.</li>
              <li>On ne plante pas ses baguettes verticalement dans le riz (geste réservé aux rites funéraires).</li>
              <li>Le pourboire ne se fait pas : il peut même gêner.</li>
            </ul>` },
          { type: 'phrases', title: 'Expressions utiles en voyage', items: [
            { jp: 'これを ください。', r: 'kore o kudasai', fr: 'Je voudrais ceci, s\'il vous plaît.' },
            { jp: 'トイレは どこですか。', r: 'toire wa doko desu ka', fr: 'Où sont les toilettes ?' },
            { jp: 'えいごが はなせますか。', r: 'eigo ga hanasemasu ka', fr: 'Parlez-vous anglais ?' },
            { jp: 'わかりません。', r: 'wakarimasen', fr: 'Je ne comprends pas.' },
            { jp: 'もう いちど おねがいします。', r: 'mō ichido onegai shimasu', fr: 'Encore une fois, s\'il vous plaît.' },
            { jp: 'おかいけい おねがいします。', r: 'okaikei onegai shimasu', fr: 'L\'addition, s\'il vous plaît.' }
          ] },
          { type: 'quiz', questions: [
            { q: 'Peut-on dire « マリーさん » pour parler de soi-même ?', options: ['Non, jamais', 'Oui, c\'est poli', 'Seulement au travail'], answer: 0 },
            { q: 'Quel niveau de langue utiliser par défaut avec un inconnu ?', options: ['Le langage poli (～です, ～ます)', 'Le langage familier', 'Le keigo uniquement'], answer: 0 },
            { q: 'Que dit-on en entrant dans un magasin ?', options: ['Le vendeur dit « いらっしゃいませ »', 'Le client dit « いただきます »', 'Personne ne parle'], answer: 0 },
            { q: 'Quel suffixe est affectueux, pour les enfants ou les proches ?', options: ['～ちゃん', '～さま', '～せんせい'], answer: 0 }
          ] }
        ]
      },
      {
        id: 'progresser', level: 'expert', duration: '10 min',
        title: 'Comment progresser',
        summary: 'Le JLPT, les méthodes et les ressources pour continuer.',
        blocks: [
          { type: 'text', html: `
            <h3>Le JLPT</h3>
            <p>Le <strong>JLPT</strong> (Japanese-Language Proficiency Test) est l'examen international de japonais, en 5 niveaux : du <strong>N5</strong> (débutant : kanas, environ 100 kanjis, 800 mots) au <strong>N1</strong> (avancé : environ 2 000 kanjis, 10 000 mots). Il a lieu deux fois par an, y compris en France. Ce parcours couvre une bonne partie de la grammaire du N5.</p>
            <h3>Une routine efficace</h3>
            <ol>
              <li><strong>Vocabulaire</strong> : 10 nouveaux mots par jour avec des cartes à répétition espacée.</li>
              <li><strong>Kanjis</strong> : 3 à 5 par jour, toujours dans des mots (pas seuls).</li>
              <li><strong>Écoute</strong> : des séries, des chaînes de japonais pour débutants, des podcasts lents. Remets les sous-titres japonais dès que possible.</li>
              <li><strong>Lecture</strong> : des textes simplifiés (les sites d'actualités en japonais facile, les livres pour enfants, les mangas avec furigana, les petits kanas au-dessus des kanjis).</li>
              <li><strong>Parler</strong> : des échanges linguistiques en ligne avec des Japonais qui apprennent le français.</li>
            </ol>` },
          { type: 'callout', variant: 'key', title: 'Le conseil le plus important', html: '<p>Un peu <strong>chaque jour</strong> vaut bien mieux que beaucoup une fois par semaine. 20 minutes par jour pendant un an suffisent pour lire des textes simples et tenir une conversation de base.</p>' },
          { type: 'kanadrill', set: 'base', script: 'mix', count: 20, title: 'Révision finale : hiragana et katakana mélangés' },
          { type: 'quiz', questions: [
            { q: 'Quel est le niveau le plus facile du JLPT ?', options: ['N5', 'N1', 'N10'], answer: 0 },
            { q: 'Comment apprendre les kanjis le plus efficacement ?', options: ['Dans des mots, quelques-uns par jour', 'Tous d\'un coup', 'Seulement leur dessin'], answer: 0 },
            { q: 'Que sont les furigana ?', options: ['De petits kanas au-dessus des kanjis pour donner la lecture', 'Des kanjis très anciens', 'Des formules de politesse'], answer: 0 }
          ] }
        ]
      }
    ]
  });
})();

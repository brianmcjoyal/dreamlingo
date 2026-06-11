// Top 10 most spoken/studied languages worldwide
const LANGUAGES = [
    { id: 'es', name: 'Spanish',    emoji: '🇪🇸', voice: 'es-ES' },
    { id: 'zh', name: 'Mandarin',   emoji: '🇨🇳', voice: 'zh-CN' },
    { id: 'fr', name: 'French',     emoji: '🇫🇷', voice: 'fr-FR' },
    { id: 'ar', name: 'Arabic',     emoji: '🇸🇦', voice: 'ar-SA' },
    { id: 'hi', name: 'Hindi',      emoji: '🇮🇳', voice: 'hi-IN' },
    { id: 'pt', name: 'Portuguese', emoji: '🇧🇷', voice: 'pt-BR' },
    { id: 'de', name: 'German',     emoji: '🇩🇪', voice: 'de-DE' },
    { id: 'ja', name: 'Japanese',   emoji: '🇯🇵', voice: 'ja-JP' },
    { id: 'ko', name: 'Korean',     emoji: '🇰🇷', voice: 'ko-KR' },
    { id: 'it', name: 'Italian',    emoji: '🇮🇹', voice: 'it-IT' },
];

const WORD_CATEGORIES = [
    { id: 'bedtime',    name: 'Bedtime Words',   emoji: '🌙' },
    { id: 'animals',    name: 'Animals',          emoji: '🐾' },
    { id: 'nature',     name: 'Nature',           emoji: '🌿' },
    { id: 'family',     name: 'Family',           emoji: '💛' },
    { id: 'colors',     name: 'Colors',           emoji: '🎨' },
    { id: 'food',       name: 'Food',             emoji: '🍎' },
    { id: 'feelings',   name: 'Feelings',         emoji: '😊' },
    { id: 'counting',   name: 'Counting',         emoji: '✨' },
];

const PHRASE_CATEGORIES = [
    { id: 'bedtime_phrases',  name: 'Bedtime',         emoji: '🛏️' },
    { id: 'greetings',        name: 'Greetings',       emoji: '👋' },
    { id: 'kindness',         name: 'Kind Words',      emoji: '💕' },
    { id: 'daily',            name: 'Daily Life',      emoji: '🌤️' },
    { id: 'nature_phrases',   name: 'About Nature',    emoji: '🌈' },
    { id: 'affirmations',     name: 'Affirmations',    emoji: '⭐' },
];

const AMBIENT_SOUNDS = [
    { id: 'rain',       name: 'Gentle Rain',   emoji: '🌧️' },
    { id: 'ocean',      name: 'Ocean Waves',   emoji: '🌊' },
    { id: 'forest',     name: 'Night Forest',  emoji: '🌲' },
    { id: 'whitenoise', name: 'White Noise',   emoji: '☁️' },
    { id: 'lullaby',    name: 'Soft Melody',   emoji: '🎵' },
    { id: 'silence',    name: 'Silence',        emoji: '🤫' },
];

const TIMER_OPTIONS = [
    { id: 15, name: '15 min' },
    { id: 30, name: '30 min' },
    { id: 45, name: '45 min' },
    { id: 60, name: '60 min' },
];

// Vocabulary — each word has all 10 languages
// Using romanized pronunciations for non-Latin scripts
const WORDS = {
    bedtime: [
        { en: 'Moon',        emoji: '🌙',  es: 'Luna',          zh: 'Yuèliàng',      fr: 'Lune',          ar: 'Qamar',         hi: 'Chaand',        pt: 'Lua',           de: 'Mond',          ja: 'Tsuki',         ko: 'Dal',           it: 'Luna' },
        { en: 'Star',        emoji: '⭐',  es: 'Estrella',      zh: 'Xīngxīng',      fr: 'Étoile',        ar: 'Najma',         hi: 'Taara',         pt: 'Estrela',       de: 'Stern',         ja: 'Hoshi',         ko: 'Byeol',         it: 'Stella' },
        { en: 'Sleep',       emoji: '😴',  es: 'Dormir',        zh: 'Shuìjiào',      fr: 'Dormir',        ar: 'Nawm',          hi: 'Neend',         pt: 'Dormir',        de: 'Schlafen',      ja: 'Nemuru',        ko: 'Jamjada',       it: 'Dormire' },
        { en: 'Dream',       emoji: '💭',  es: 'Sueño',         zh: 'Mèng',          fr: 'Rêve',          ar: 'Hulm',          hi: 'Sapna',         pt: 'Sonho',         de: 'Traum',         ja: 'Yume',          ko: 'Kkum',          it: 'Sogno' },
        { en: 'Night',       emoji: '🌃',  es: 'Noche',         zh: 'Yèwǎn',         fr: 'Nuit',          ar: 'Layl',          hi: 'Raat',          pt: 'Noite',         de: 'Nacht',         ja: 'Yoru',          ko: 'Bam',           it: 'Notte' },
        { en: 'Pillow',      emoji: '🛏️', es: 'Almohada',      zh: 'Zhěntou',        fr: 'Oreiller',      ar: 'Wisaada',       hi: 'Takiya',        pt: 'Travesseiro',   de: 'Kissen',        ja: 'Makura',        ko: 'Begae',         it: 'Cuscino' },
        { en: 'Blanket',     emoji: '🧸',  es: 'Manta',         zh: 'Tǎnzi',         fr: 'Couverture',    ar: 'Battaniyya',    hi: 'Kambal',        pt: 'Cobertor',      de: 'Decke',         ja: 'Moufu',         ko: 'Damnyo',        it: 'Coperta' },
        { en: 'Good night',  emoji: '🌙',  es: 'Buenas noches', zh: 'Wǎn ān',        fr: 'Bonne nuit',    ar: 'Tusbih ala khayr', hi: 'Shubh raatri', pt: 'Boa noite',  de: 'Gute Nacht',    ja: 'Oyasumi',       ko: 'Jaljayo',       it: 'Buonanotte' },
        { en: 'Lullaby',     emoji: '🎵',  es: 'Canción de cuna', zh: 'Yáolán qǔ',   fr: 'Berceuse',      ar: 'Tahweedat nawm',hi: 'Loriyaan',      pt: 'Canção de ninar',de: 'Schlaflied',   ja: 'Komoriuta',     ko: 'Jajangga',      it: 'Ninnananna' },
        { en: 'Cloud',       emoji: '☁️',  es: 'Nube',          zh: 'Yún',            fr: 'Nuage',         ar: 'Sahaba',        hi: 'Baadal',        pt: 'Nuvem',         de: 'Wolke',         ja: 'Kumo',          ko: 'Gureum',        it: 'Nuvola' },
        { en: 'Quiet',       emoji: '🤫',  es: 'Silencio',      zh: 'Ānjìng',         fr: 'Calme',         ar: 'Hadee',         hi: 'Shaant',        pt: 'Silêncio',      de: 'Stille',        ja: 'Shizuka',       ko: 'Joyonghi',      it: 'Silenzio' },
        { en: 'Cozy',        emoji: '🧶',  es: 'Acogedor',      zh: 'Shūshì',         fr: 'Douillet',      ar: 'Daafi',         hi: 'Aaram dayak',   pt: 'Aconchegante', de: 'Gemütlich',     ja: 'Kokochi yoi',   ko: 'Aaneukhan',     it: 'Accogliente' },
    ],
    animals: [
        { en: 'Dog',      emoji: '🐶', es: 'Perro',     zh: 'Gǒu',       fr: 'Chien',     ar: 'Kalb',      hi: 'Kutta',     pt: 'Cachorro',  de: 'Hund',      ja: 'Inu',       ko: 'Gae',       it: 'Cane' },
        { en: 'Cat',      emoji: '🐱', es: 'Gato',      zh: 'Māo',        fr: 'Chat',      ar: 'Qitta',     hi: 'Billi',     pt: 'Gato',      de: 'Katze',     ja: 'Neko',      ko: 'Goyangi',   it: 'Gatto' },
        { en: 'Bird',     emoji: '🐦', es: 'Pájaro',    zh: 'Niǎo',       fr: 'Oiseau',    ar: 'Tayr',      hi: 'Pakshi',    pt: 'Pássaro',   de: 'Vogel',     ja: 'Tori',      ko: 'Sae',       it: 'Uccello' },
        { en: 'Fish',     emoji: '🐟', es: 'Pez',       zh: 'Yú',         fr: 'Poisson',   ar: 'Samaka',    hi: 'Machli',    pt: 'Peixe',     de: 'Fisch',     ja: 'Sakana',    ko: 'Mulgogi',   it: 'Pesce' },
        { en: 'Butterfly',emoji: '🦋', es: 'Mariposa',  zh: 'Húdié',      fr: 'Papillon',  ar: 'Farasha',   hi: 'Titli',     pt: 'Borboleta', de: 'Schmetterling', ja: 'Chouchou', ko: 'Nabi',    it: 'Farfalla' },
        { en: 'Rabbit',   emoji: '🐰', es: 'Conejo',    zh: 'Tùzi',       fr: 'Lapin',     ar: 'Arnab',     hi: 'Khargosh',  pt: 'Coelho',    de: 'Hase',      ja: 'Usagi',     ko: 'Tokki',     it: 'Coniglio' },
        { en: 'Bear',     emoji: '🐻', es: 'Oso',       zh: 'Xióng',      fr: 'Ours',      ar: 'Dubb',      hi: 'Bhaaloo',   pt: 'Urso',      de: 'Bär',       ja: 'Kuma',      ko: 'Gom',       it: 'Orso' },
        { en: 'Owl',      emoji: '🦉', es: 'Búho',      zh: 'Māotóuyīng', fr: 'Hibou',     ar: 'Bouma',     hi: 'Ulloo',     pt: 'Coruja',    de: 'Eule',      ja: 'Fukurou',   ko: 'Bueongi',   it: 'Gufo' },
        { en: 'Turtle',   emoji: '🐢', es: 'Tortuga',   zh: 'Wūguī',      fr: 'Tortue',    ar: 'Sulahfaa',  hi: 'Kachhua',   pt: 'Tartaruga', de: 'Schildkröte', ja: 'Kame',    ko: 'Geobuki',   it: 'Tartaruga' },
        { en: 'Whale',    emoji: '🐳', es: 'Ballena',   zh: 'Jīngyú',     fr: 'Baleine',   ar: 'Hout',      hi: 'Vhel',      pt: 'Baleia',    de: 'Wal',       ja: 'Kujira',    ko: 'Gorae',     it: 'Balena' },
    ],
    nature: [
        { en: 'Sun',      emoji: '☀️', es: 'Sol',       zh: 'Tàiyáng',    fr: 'Soleil',    ar: 'Shams',     hi: 'Sooraj',    pt: 'Sol',       de: 'Sonne',     ja: 'Taiyou',    ko: 'Hae',       it: 'Sole' },
        { en: 'Rain',     emoji: '🌧️', es: 'Lluvia',    zh: 'Yǔ',         fr: 'Pluie',     ar: 'Matar',     hi: 'Baarish',   pt: 'Chuva',     de: 'Regen',     ja: 'Ame',       ko: 'Bi',        it: 'Pioggia' },
        { en: 'Tree',     emoji: '🌳', es: 'Árbol',     zh: 'Shù',        fr: 'Arbre',     ar: 'Shajara',   hi: 'Ped',       pt: 'Árvore',    de: 'Baum',      ja: 'Ki',        ko: 'Namu',      it: 'Albero' },
        { en: 'Flower',   emoji: '🌸', es: 'Flor',      zh: 'Huā',        fr: 'Fleur',     ar: 'Zahra',     hi: 'Phool',     pt: 'Flor',      de: 'Blume',     ja: 'Hana',      ko: 'Kkot',      it: 'Fiore' },
        { en: 'Ocean',    emoji: '🌊', es: 'Océano',    zh: 'Hǎiyáng',    fr: 'Océan',     ar: 'Muheet',    hi: 'Samundar',  pt: 'Oceano',    de: 'Ozean',     ja: 'Umi',       ko: 'Bada',      it: 'Oceano' },
        { en: 'Mountain', emoji: '🏔️', es: 'Montaña',   zh: 'Shān',       fr: 'Montagne',  ar: 'Jabal',     hi: 'Parvat',    pt: 'Montanha',  de: 'Berg',      ja: 'Yama',      ko: 'San',       it: 'Montagna' },
        { en: 'River',    emoji: '🏞️', es: 'Río',       zh: 'Hé',         fr: 'Rivière',   ar: 'Nahr',      hi: 'Nadi',      pt: 'Rio',       de: 'Fluss',     ja: 'Kawa',      ko: 'Gang',      it: 'Fiume' },
        { en: 'Snow',     emoji: '❄️', es: 'Nieve',     zh: 'Xuě',        fr: 'Neige',     ar: 'Thalj',     hi: 'Barf',      pt: 'Neve',      de: 'Schnee',    ja: 'Yuki',      ko: 'Nun',       it: 'Neve' },
        { en: 'Wind',     emoji: '💨', es: 'Viento',    zh: 'Fēng',       fr: 'Vent',      ar: 'Reeh',      hi: 'Hawa',      pt: 'Vento',     de: 'Wind',      ja: 'Kaze',      ko: 'Baram',     it: 'Vento' },
        { en: 'Sky',      emoji: '🌌', es: 'Cielo',     zh: 'Tiānkōng',   fr: 'Ciel',      ar: 'Samaa',     hi: 'Aasmaan',   pt: 'Céu',       de: 'Himmel',    ja: 'Sora',      ko: 'Haneul',    it: 'Cielo' },
    ],
    family: [
        { en: 'Mom',      emoji: '👩', es: 'Mamá',      zh: 'Māma',       fr: 'Maman',     ar: 'Mama',      hi: 'Maa',       pt: 'Mamãe',     de: 'Mama',      ja: 'Okaasan',   ko: 'Eomma',     it: 'Mamma' },
        { en: 'Dad',      emoji: '👨', es: 'Papá',      zh: 'Bàba',       fr: 'Papa',      ar: 'Baba',      hi: 'Papa',      pt: 'Papai',     de: 'Papa',      ja: 'Otousan',   ko: 'Appa',      it: 'Papà' },
        { en: 'Baby',     emoji: '👶', es: 'Bebé',      zh: 'Bǎobǎo',    fr: 'Bébé',      ar: 'Tifl',      hi: 'Bachcha',   pt: 'Bebê',      de: 'Baby',      ja: 'Akachan',   ko: 'Agi',       it: 'Bambino' },
        { en: 'Sister',   emoji: '👧', es: 'Hermana',   zh: 'Jiějie',     fr: 'Soeur',     ar: 'Ukht',      hi: 'Behen',     pt: 'Irmã',      de: 'Schwester', ja: 'Oneesan',   ko: 'Eonni',     it: 'Sorella' },
        { en: 'Brother',  emoji: '👦', es: 'Hermano',   zh: 'Gēge',       fr: 'Frère',     ar: 'Akh',       hi: 'Bhai',      pt: 'Irmão',     de: 'Bruder',    ja: 'Oniisan',   ko: 'Oppa',      it: 'Fratello' },
        { en: 'Grandma',  emoji: '👵', es: 'Abuela',    zh: 'Nǎinai',     fr: 'Mamie',     ar: 'Jadda',     hi: 'Daadi',     pt: 'Avó',       de: 'Oma',       ja: 'Obaasan',   ko: 'Halmeoni',  it: 'Nonna' },
        { en: 'Grandpa',  emoji: '👴', es: 'Abuelo',    zh: 'Yéye',       fr: 'Papi',      ar: 'Jadd',      hi: 'Daada',     pt: 'Avô',       de: 'Opa',       ja: 'Ojiisan',   ko: 'Harabeoji', it: 'Nonno' },
        { en: 'Friend',   emoji: '🤝', es: 'Amigo',     zh: 'Péngyǒu',   fr: 'Ami',       ar: 'Sadeeq',    hi: 'Dost',      pt: 'Amigo',     de: 'Freund',    ja: 'Tomodachi', ko: 'Chingu',    it: 'Amico' },
        { en: 'Love',     emoji: '❤️', es: 'Amor',      zh: 'Ài',         fr: 'Amour',     ar: 'Hubb',      hi: 'Pyaar',     pt: 'Amor',      de: 'Liebe',     ja: 'Ai',        ko: 'Sarang',    it: 'Amore' },
        { en: 'Home',     emoji: '🏠', es: 'Casa',      zh: 'Jiā',        fr: 'Maison',    ar: 'Bayt',      hi: 'Ghar',      pt: 'Casa',      de: 'Zuhause',   ja: 'Ie',        ko: 'Jip',       it: 'Casa' },
    ],
    colors: [
        { en: 'Red',      emoji: '🔴', es: 'Rojo',      zh: 'Hóng',       fr: 'Rouge',     ar: 'Ahmar',     hi: 'Laal',      pt: 'Vermelho',  de: 'Rot',       ja: 'Aka',       ko: 'Ppalgang',  it: 'Rosso' },
        { en: 'Blue',     emoji: '🔵', es: 'Azul',      zh: 'Lán',        fr: 'Bleu',      ar: 'Azraq',     hi: 'Neela',     pt: 'Azul',      de: 'Blau',      ja: 'Ao',        ko: 'Parang',    it: 'Blu' },
        { en: 'Green',    emoji: '🟢', es: 'Verde',     zh: 'Lǜ',         fr: 'Vert',      ar: 'Akhdar',    hi: 'Hara',      pt: 'Verde',     de: 'Grün',      ja: 'Midori',    ko: 'Chorok',    it: 'Verde' },
        { en: 'Yellow',   emoji: '🟡', es: 'Amarillo',  zh: 'Huáng',      fr: 'Jaune',     ar: 'Asfar',     hi: 'Peela',     pt: 'Amarelo',   de: 'Gelb',      ja: 'Ki',        ko: 'Norang',    it: 'Giallo' },
        { en: 'Purple',   emoji: '🟣', es: 'Morado',    zh: 'Zǐ',         fr: 'Violet',    ar: 'Banafsaji', hi: 'Baingani',  pt: 'Roxo',      de: 'Lila',      ja: 'Murasaki',  ko: 'Borang',    it: 'Viola' },
        { en: 'Orange',   emoji: '🟠', es: 'Naranja',   zh: 'Chéng',      fr: 'Orange',    ar: 'Burtuqali', hi: 'Narangi',   pt: 'Laranja',   de: 'Orange',    ja: 'Orenji',    ko: 'Juwhang',   it: 'Arancione' },
        { en: 'Pink',     emoji: '🩷', es: 'Rosa',      zh: 'Fěn',        fr: 'Rose',      ar: 'Zahri',     hi: 'Gulaabi',   pt: 'Rosa',      de: 'Rosa',      ja: 'Pinku',     ko: 'Bunhong',   it: 'Rosa' },
        { en: 'White',    emoji: '⚪', es: 'Blanco',    zh: 'Bái',        fr: 'Blanc',     ar: 'Abyad',     hi: 'Safed',     pt: 'Branco',    de: 'Weiß',      ja: 'Shiro',     ko: 'Hayan',     it: 'Bianco' },
        { en: 'Black',    emoji: '⚫', es: 'Negro',     zh: 'Hēi',        fr: 'Noir',      ar: 'Aswad',     hi: 'Kaala',     pt: 'Preto',     de: 'Schwarz',   ja: 'Kuro',      ko: 'Geomjeong', it: 'Nero' },
        { en: 'Gold',     emoji: '🌟', es: 'Dorado',    zh: 'Jīn',        fr: 'Doré',      ar: 'Dhahabi',   hi: 'Sunehra',   pt: 'Dourado',   de: 'Gold',      ja: 'Kin',       ko: 'Geumsaek',  it: 'Dorato' },
    ],
    food: [
        { en: 'Apple',    emoji: '🍎', es: 'Manzana',   zh: 'Píngguǒ',    fr: 'Pomme',     ar: 'Tuffaha',   hi: 'Seb',       pt: 'Maçã',      de: 'Apfel',     ja: 'Ringo',     ko: 'Sagwa',     it: 'Mela' },
        { en: 'Bread',    emoji: '🍞', es: 'Pan',       zh: 'Miànbāo',    fr: 'Pain',      ar: 'Khubz',     hi: 'Roti',      pt: 'Pão',       de: 'Brot',      ja: 'Pan',       ko: 'Ppang',     it: 'Pane' },
        { en: 'Water',    emoji: '💧', es: 'Agua',      zh: 'Shuǐ',       fr: 'Eau',       ar: 'Maa',       hi: 'Paani',     pt: 'Água',      de: 'Wasser',    ja: 'Mizu',      ko: 'Mul',       it: 'Acqua' },
        { en: 'Milk',     emoji: '🥛', es: 'Leche',     zh: 'Niúnǎi',     fr: 'Lait',      ar: 'Haleeb',    hi: 'Doodh',     pt: 'Leite',     de: 'Milch',     ja: 'Miruku',    ko: 'Uyu',       it: 'Latte' },
        { en: 'Rice',     emoji: '🍚', es: 'Arroz',     zh: 'Mǐfàn',      fr: 'Riz',       ar: 'Aruzz',     hi: 'Chawal',    pt: 'Arroz',     de: 'Reis',      ja: 'Gohan',     ko: 'Bap',       it: 'Riso' },
        { en: 'Banana',   emoji: '🍌', es: 'Plátano',   zh: 'Xiāngjiāo',  fr: 'Banane',    ar: 'Mawza',     hi: 'Kela',      pt: 'Banana',    de: 'Banane',    ja: 'Banana',    ko: 'Banana',    it: 'Banana' },
        { en: 'Egg',      emoji: '🥚', es: 'Huevo',     zh: 'Jīdàn',      fr: 'Oeuf',      ar: 'Bayda',     hi: 'Anda',      pt: 'Ovo',       de: 'Ei',        ja: 'Tamago',    ko: 'Gyeran',    it: 'Uovo' },
        { en: 'Honey',    emoji: '🍯', es: 'Miel',      zh: 'Fēngmì',     fr: 'Miel',      ar: 'Asal',      hi: 'Shahad',    pt: 'Mel',       de: 'Honig',     ja: 'Hachimitsu',ko: 'Kkul',      it: 'Miele' },
        { en: 'Cookie',   emoji: '🍪', es: 'Galleta',   zh: 'Bǐnggān',    fr: 'Biscuit',   ar: 'Baskoot',   hi: 'Biscuit',   pt: 'Biscoito',  de: 'Keks',      ja: 'Kukkii',    ko: 'Gwaja',     it: 'Biscotto' },
        { en: 'Strawberry',emoji:'🍓', es: 'Fresa',     zh: 'Cǎoméi',     fr: 'Fraise',    ar: 'Farawla',   hi: 'Strawberry',pt: 'Morango',   de: 'Erdbeere',  ja: 'Ichigo',    ko: 'Dalgi',     it: 'Fragola' },
    ],
    feelings: [
        { en: 'Happy',    emoji: '😊', es: 'Feliz',     zh: 'Gāoxìng',    fr: 'Content',   ar: 'Saeed',     hi: 'Khush',     pt: 'Feliz',     de: 'Glücklich', ja: 'Ureshii',   ko: 'Haengbok',  it: 'Felice' },
        { en: 'Sleepy',   emoji: '😴', es: 'Soñoliento', zh: 'Kùn',        fr: 'Endormi',   ar: 'Naasan',    hi: 'Neend',     pt: 'Sonolento', de: 'Schläfrig', ja: 'Nemui',     ko: 'Jollin',    it: 'Assonnato' },
        { en: 'Calm',     emoji: '😌', es: 'Tranquilo', zh: 'Píngjìng',   fr: 'Calme',     ar: 'Haadi',     hi: 'Shaant',    pt: 'Calmo',     de: 'Ruhig',     ja: 'Odayaka',   ko: 'Pyeonganhan',it: 'Calmo' },
        { en: 'Brave',    emoji: '💪', es: 'Valiente',  zh: 'Yǒnggǎn',   fr: 'Courageux', ar: 'Shujaa',    hi: 'Bahadur',   pt: 'Corajoso',  de: 'Mutig',     ja: 'Yuukan',    ko: 'Yonggamhan',it: 'Coraggioso' },
        { en: 'Kind',     emoji: '🤗', es: 'Amable',    zh: 'Shànliáng',  fr: 'Gentil',    ar: 'Lateef',    hi: 'Dayaalu',   pt: 'Gentil',    de: 'Nett',      ja: 'Yasashii',  ko: 'Chinjeolhan',it: 'Gentile' },
        { en: 'Safe',     emoji: '🛡️', es: 'Seguro',    zh: 'Ānquán',     fr: 'En sécurité',ar: 'Aamin',    hi: 'Surakshit', pt: 'Seguro',    de: 'Sicher',    ja: 'Anzen',     ko: 'Anjeolhan', it: 'Sicuro' },
        { en: 'Warm',     emoji: '🔥', es: 'Cálido',    zh: 'Wēnnuǎn',   fr: 'Chaud',     ar: 'Daafi',     hi: 'Garam',     pt: 'Quente',    de: 'Warm',      ja: 'Atatakai',  ko: 'Ttatteuthan',it: 'Caldo' },
        { en: 'Peaceful', emoji: '🕊️', es: 'Pacífico',  zh: 'Hépíng',     fr: 'Paisible',  ar: 'Musaalim', hi: 'Shaantipurn',pt: 'Pacífico', de: 'Friedlich', ja: 'Heiwa',     ko: 'Pyeonghwaroun',it: 'Pacifico' },
        { en: 'Grateful', emoji: '🙏', es: 'Agradecido',zh: 'Gǎn\'ēn',   fr: 'Reconnaissant',ar: 'Shaker', hi: 'Aabhaari',  pt: 'Grato',     de: 'Dankbar',   ja: 'Kansha',    ko: 'Gamsahan',  it: 'Grato' },
        { en: 'Loved',    emoji: '💕', es: 'Amado',     zh: 'Bèi ài',     fr: 'Aimé',      ar: 'Mahboob',   hi: 'Pyaara',    pt: 'Amado',     de: 'Geliebt',   ja: 'Aisareru',  ko: 'Sarangbadneun',it: 'Amato' },
    ],
    counting: [
        { en: 'One',      emoji: '1️⃣', es: 'Uno',       zh: 'Yī',         fr: 'Un',        ar: 'Wahid',     hi: 'Ek',        pt: 'Um',        de: 'Eins',      ja: 'Ichi',      ko: 'Hana',      it: 'Uno' },
        { en: 'Two',      emoji: '2️⃣', es: 'Dos',       zh: 'Èr',         fr: 'Deux',      ar: 'Ithnayn',   hi: 'Do',        pt: 'Dois',      de: 'Zwei',      ja: 'Ni',        ko: 'Dul',       it: 'Due' },
        { en: 'Three',    emoji: '3️⃣', es: 'Tres',      zh: 'Sān',        fr: 'Trois',     ar: 'Thalaatha', hi: 'Teen',      pt: 'Três',      de: 'Drei',      ja: 'San',       ko: 'Set',       it: 'Tre' },
        { en: 'Four',     emoji: '4️⃣', es: 'Cuatro',    zh: 'Sì',         fr: 'Quatre',    ar: 'Arba\'a',   hi: 'Chaar',     pt: 'Quatro',    de: 'Vier',      ja: 'Shi',       ko: 'Net',       it: 'Quattro' },
        { en: 'Five',     emoji: '5️⃣', es: 'Cinco',     zh: 'Wǔ',         fr: 'Cinq',      ar: 'Khamsa',    hi: 'Paanch',    pt: 'Cinco',     de: 'Fünf',      ja: 'Go',        ko: 'Daseot',    it: 'Cinque' },
        { en: 'Six',      emoji: '6️⃣', es: 'Seis',      zh: 'Liù',        fr: 'Six',       ar: 'Sitta',     hi: 'Chhey',     pt: 'Seis',      de: 'Sechs',     ja: 'Roku',      ko: 'Yeoseot',   it: 'Sei' },
        { en: 'Seven',    emoji: '7️⃣', es: 'Siete',     zh: 'Qī',         fr: 'Sept',      ar: 'Sab\'a',    hi: 'Saat',      pt: 'Sete',      de: 'Sieben',    ja: 'Nana',      ko: 'Ilgop',     it: 'Sette' },
        { en: 'Eight',    emoji: '8️⃣', es: 'Ocho',      zh: 'Bā',         fr: 'Huit',      ar: 'Thamaniya', hi: 'Aath',      pt: 'Oito',      de: 'Acht',      ja: 'Hachi',     ko: 'Yeodeol',   it: 'Otto' },
        { en: 'Nine',     emoji: '9️⃣', es: 'Nueve',     zh: 'Jiǔ',        fr: 'Neuf',      ar: 'Tis\'a',    hi: 'Nau',       pt: 'Nove',      de: 'Neun',      ja: 'Kyu',       ko: 'Ahop',      it: 'Nove' },
        { en: 'Ten',      emoji: '🔟', es: 'Diez',      zh: 'Shí',        fr: 'Dix',       ar: 'Ashara',    hi: 'Das',       pt: 'Dez',       de: 'Zehn',      ja: 'Juu',       ko: 'Yeol',      it: 'Dieci' },
    ],
};

const PHRASES = {
    bedtime_phrases: [
        { en: 'Good night, sleep well',          emoji: '🌙', es: 'Buenas noches, duerme bien',     zh: 'Wǎn ān, shuì de hǎo',         fr: 'Bonne nuit, dors bien',         ar: 'Tusbih ala khayr, nam kwayyes', hi: 'Shubh raatri, achchi neend',    pt: 'Boa noite, durma bem',          de: 'Gute Nacht, schlaf gut',        ja: 'Oyasumi, yoku nete ne',        ko: 'Jaljayo, puk jayo',             it: 'Buonanotte, dormi bene' },
        { en: 'Sweet dreams',                    emoji: '💭', es: 'Dulces sueños',                  zh: 'Zuò ge hǎo mèng',              fr: 'Fais de beaux rêves',           ar: 'Ahlam sa\'eeda',                hi: 'Meethe sapne',                  pt: 'Bons sonhos',                   de: 'Süße Träume',                   ja: 'Ii yume wo',                    ko: 'Joeun kkum kkweo',              it: 'Sogni d\'oro' },
        { en: 'Time to close your eyes',         emoji: '😴', es: 'Es hora de cerrar los ojos',     zh: 'Gāi bì shàng yǎnjīng le',      fr: 'C\'est l\'heure de fermer les yeux', ar: 'Waqt ighmid \'uyunak',     hi: 'Aankhein band karne ka samay',  pt: 'Hora de fechar os olhos',       de: 'Zeit die Augen zu schließen',   ja: 'Me wo tojite ne',               ko: 'Nun gameul siganiyo',            it: 'È ora di chiudere gli occhi' },
        { en: 'The stars are shining for you',   emoji: '⭐', es: 'Las estrellas brillan para ti',   zh: 'Xīngxīng wèi nǐ shǎnyào',     fr: 'Les étoiles brillent pour toi', ar: 'Annujoom tilma\' lak',          hi: 'Taare tumhare liye chamak rahe hain', pt: 'As estrelas brilham para você', de: 'Die Sterne leuchten für dich', ja: 'Hoshi ga anata no tame ni kagayaite iru', ko: 'Byeoli neoreul wihae binnago isseo', it: 'Le stelle brillano per te' },
        { en: 'I love you, good night',          emoji: '❤️', es: 'Te quiero, buenas noches',       zh: 'Wǒ ài nǐ, wǎn ān',             fr: 'Je t\'aime, bonne nuit',        ar: 'Uhibbuk, tusbih ala khayr',     hi: 'Main tumse pyaar karta hoon, shubh raatri', pt: 'Te amo, boa noite',       de: 'Ich liebe dich, gute Nacht',    ja: 'Aishiteru yo, oyasumi',         ko: 'Saranghae, jaljayo',            it: 'Ti amo, buonanotte' },
        { en: 'Tomorrow will be a beautiful day', emoji: '🌅', es: 'Mañana será un día hermoso',    zh: 'Míngtiān huì shì měihǎo de yītiān', fr: 'Demain sera une belle journée', ar: 'Bukra haykon yom jameel',  hi: 'Kal ek sundar din hoga',        pt: 'Amanhã será um lindo dia',      de: 'Morgen wird ein schöner Tag',   ja: 'Ashita wa suteki na ichinichi ni naru yo', ko: 'Naeil eun areumdaun nal il geoya', it: 'Domani sarà una bella giornata' },
        { en: 'You are safe and warm',           emoji: '🧸', es: 'Estás seguro y cálido',          zh: 'Nǐ hěn ānquán hěn wēnnuǎn',    fr: 'Tu es en sécurité et au chaud', ar: 'Anta aamin wa daafi',           hi: 'Tum surakshit aur garam ho',    pt: 'Você está seguro e quentinho',  de: 'Du bist sicher und warm',       ja: 'Anata wa anzen de atatakai',    ko: 'Neoneun anjeonhago ttatteutae', it: 'Sei al sicuro e al caldo' },
        { en: 'Close your eyes and relax',       emoji: '😌', es: 'Cierra los ojos y relájate',     zh: 'Bì shàng yǎnjīng, fàngsōng',   fr: 'Ferme les yeux et détends-toi', ar: 'Ighmid \'uyunak wa istarkhee',  hi: 'Aankhein band karo aur araam karo', pt: 'Feche os olhos e relaxe',  de: 'Schließ die Augen und entspann dich', ja: 'Me wo tojite, rirakkusu shite', ko: 'Nun gameulgo pyeonhi swieyo',  it: 'Chiudi gli occhi e rilassati' },
    ],
    greetings: [
        { en: 'Hello, how are you?',             emoji: '👋', es: 'Hola, ¿cómo estás?',             zh: 'Nǐ hǎo, nǐ hǎo ma?',           fr: 'Bonjour, comment vas-tu?',      ar: 'Marhaba, kif halak?',           hi: 'Namaste, kaise ho?',            pt: 'Olá, como você está?',          de: 'Hallo, wie geht es dir?',       ja: 'Konnichiwa, ogenki desu ka?',   ko: 'Annyeong, jal jinaesseo?',      it: 'Ciao, come stai?' },
        { en: 'Good morning, beautiful day',     emoji: '🌅', es: 'Buenos días, hermoso día',       zh: 'Zǎo ān, měihǎo de yītiān',     fr: 'Bonjour, belle journée',        ar: 'Sabah alkhayr, yom jameel',     hi: 'Suprabhat, sundar din',         pt: 'Bom dia, lindo dia',            de: 'Guten Morgen, schöner Tag',     ja: 'Ohayou, suteki na ichinichi',   ko: 'Joeun achim, areumdaun nal',    it: 'Buongiorno, bella giornata' },
        { en: 'See you tomorrow',                emoji: '👋', es: 'Hasta mañana',                   zh: 'Míngtiān jiàn',                 fr: 'À demain',                      ar: 'Ashufak bukra',                 hi: 'Kal milenge',                   pt: 'Até amanhã',                    de: 'Bis morgen',                    ja: 'Mata ashita',                   ko: 'Naeil boja',                    it: 'A domani' },
        { en: 'Nice to meet you',                emoji: '🤝', es: 'Mucho gusto',                    zh: 'Hěn gāoxìng rènshì nǐ',        fr: 'Enchanté',                      ar: 'Tasharrafna',                   hi: 'Aapse milkar khushi hui',       pt: 'Prazer em conhecer',            de: 'Freut mich',                    ja: 'Hajimemashite',                 ko: 'Mannaseo bangapseumnida',       it: 'Piacere di conoscerti' },
        { en: 'What is your name?',              emoji: '😊', es: '¿Cómo te llamas?',               zh: 'Nǐ jiào shénme míngzì?',        fr: 'Comment t\'appelles-tu?',       ar: 'Shu ismak?',                    hi: 'Tumhara naam kya hai?',         pt: 'Qual é o seu nome?',            de: 'Wie heißt du?',                 ja: 'Onamae wa nan desu ka?',        ko: 'Ireumi mwoeyo?',                it: 'Come ti chiami?' },
        { en: 'My name is...',                   emoji: '🙋', es: 'Me llamo...',                    zh: 'Wǒ jiào...',                    fr: 'Je m\'appelle...',              ar: 'Ismee...',                      hi: 'Mera naam... hai',              pt: 'Meu nome é...',                 de: 'Ich heiße...',                  ja: 'Watashi no namae wa... desu',   ko: 'Je ireumeun... ieyo',           it: 'Mi chiamo...' },
        { en: 'Have a wonderful day',            emoji: '✨', es: 'Que tengas un día maravilloso',   zh: 'Zhù nǐ yǒu měihǎo de yītiān',  fr: 'Passe une merveilleuse journée',ar: 'Yom sa\'eed lak',               hi: 'Aapka din shubh ho',            pt: 'Tenha um dia maravilhoso',      de: 'Hab einen wunderschönen Tag',   ja: 'Subarashii ichinichi wo',       ko: 'Meotjin haru bonaeyo',          it: 'Buona giornata' },
        { en: 'Thank you very much',             emoji: '🙏', es: 'Muchas gracias',                 zh: 'Fēicháng gǎnxiè',              fr: 'Merci beaucoup',                ar: 'Shukran jazeelan',              hi: 'Bahut dhanyavaad',              pt: 'Muito obrigado',                de: 'Vielen Dank',                   ja: 'Domo arigatou gozaimasu',       ko: 'Jeongmal gamsahamnida',         it: 'Grazie mille' },
    ],
    kindness: [
        { en: 'You are so kind',                 emoji: '💕', es: 'Eres muy amable',                zh: 'Nǐ zhēn shànliáng',             fr: 'Tu es si gentil',               ar: 'Anta lateef jiddan',            hi: 'Tum bahut dayaalu ho',          pt: 'Você é muito gentil',           de: 'Du bist so nett',               ja: 'Anata wa totemo yasashii',      ko: 'Neomu chinjeolhaeyo',           it: 'Sei molto gentile' },
        { en: 'Can I help you?',                 emoji: '🤗', es: '¿Puedo ayudarte?',               zh: 'Wǒ néng bāng nǐ ma?',           fr: 'Puis-je t\'aider?',             ar: 'Mumkin asa\'dak?',              hi: 'Kya main aapki madad kar sakta hoon?', pt: 'Posso te ajudar?',        de: 'Kann ich dir helfen?',          ja: 'Otetsudai shimashou ka?',       ko: 'Dowadeurilkkayo?',              it: 'Posso aiutarti?' },
        { en: 'Please and thank you',            emoji: '🙏', es: 'Por favor y gracias',            zh: 'Qǐng hé xièxiè',               fr: 'S\'il te plaît et merci',       ar: 'Min fadlak wa shukran',         hi: 'Kripya aur dhanyavaad',         pt: 'Por favor e obrigado',          de: 'Bitte und danke',               ja: 'Onegai shimasu to arigatou',    ko: 'Juseyo geurigo gamsahamnida',   it: 'Per favore e grazie' },
        { en: 'I am sorry',                      emoji: '😔', es: 'Lo siento',                      zh: 'Duìbùqǐ',                      fr: 'Je suis désolé',                ar: 'Ana aasif',                     hi: 'Mujhe maaf kijiye',             pt: 'Me desculpe',                   de: 'Es tut mir leid',               ja: 'Gomen nasai',                   ko: 'Mianhamnida',                   it: 'Mi dispiace' },
        { en: 'You are my best friend',          emoji: '👫', es: 'Eres mi mejor amigo',            zh: 'Nǐ shì wǒ zuìhǎo de péngyǒu',  fr: 'Tu es mon meilleur ami',        ar: 'Anta afdal sadeeq',             hi: 'Tum mere sabse achche dost ho', pt: 'Você é meu melhor amigo',       de: 'Du bist mein bester Freund',    ja: 'Anata wa watashi no shinyu desu',ko: 'Neoneun nae cheoego chinguya', it: 'Sei il mio migliore amico' },
        { en: 'Sharing is caring',               emoji: '🎁', es: 'Compartir es vivir',             zh: 'Fēnxiǎng shì guānài',          fr: 'Partager c\'est aimer',         ar: 'Almusharaka hubb',              hi: 'Baatna hi pyaar hai',           pt: 'Compartilhar é se importar',    de: 'Teilen ist fürsorglich',        ja: 'Wakeau koto wa omoiyari',       ko: 'Nanumeon sarangimnida',         it: 'Condividere è amare' },
        { en: 'You make me happy',               emoji: '😊', es: 'Me haces feliz',                 zh: 'Nǐ ràng wǒ hěn kāixīn',        fr: 'Tu me rends heureux',           ar: 'Anta tusaadni',                 hi: 'Tum mujhe khush karte ho',      pt: 'Você me faz feliz',             de: 'Du machst mich glücklich',      ja: 'Anata wa watashi wo shiawase ni suru', ko: 'Neottaemune haengbokhae', it: 'Mi rendi felice' },
        { en: 'I believe in you',                emoji: '💪', es: 'Creo en ti',                     zh: 'Wǒ xiāngxìn nǐ',               fr: 'Je crois en toi',               ar: 'Ana aamn beek',                 hi: 'Mujhe tum par vishvaas hai',    pt: 'Eu acredito em você',           de: 'Ich glaube an dich',            ja: 'Anata wo shinjite iru',         ko: 'Neoreul mideoyo',               it: 'Credo in te' },
    ],
    daily: [
        { en: 'I am hungry',                     emoji: '🍽️', es: 'Tengo hambre',                   zh: 'Wǒ è le',                      fr: 'J\'ai faim',                    ar: 'Ana jaw\'an',                   hi: 'Mujhe bhookh lagi hai',         pt: 'Estou com fome',                de: 'Ich habe Hunger',               ja: 'Onaka ga suita',                ko: 'Baegopayo',                     it: 'Ho fame' },
        { en: 'I am thirsty',                    emoji: '💧', es: 'Tengo sed',                      zh: 'Wǒ kě le',                     fr: 'J\'ai soif',                    ar: 'Ana at\'shan',                  hi: 'Mujhe pyaas lagi hai',          pt: 'Estou com sede',                de: 'Ich habe Durst',                ja: 'Nodo ga kawaita',               ko: 'Mongmallayo',                   it: 'Ho sete' },
        { en: 'Let us play together',            emoji: '🎮', es: 'Vamos a jugar juntos',           zh: 'Wǒmen yīqǐ wán ba',             fr: 'Jouons ensemble',               ar: 'Yalla nil\'ab ma\'a ba\'d',     hi: 'Chalo saath mein khelein',      pt: 'Vamos brincar juntos',          de: 'Lass uns zusammen spielen',     ja: 'Issho ni asobou',               ko: 'Gachi nolja',                  it: 'Giochiamo insieme' },
        { en: 'Where is the bathroom?',          emoji: '🚿', es: '¿Dónde está el baño?',           zh: 'Xǐshǒujiān zài nǎlǐ?',         fr: 'Où sont les toilettes?',        ar: 'Wayn alhammam?',                hi: 'Bathroom kahan hai?',           pt: 'Onde é o banheiro?',            de: 'Wo ist die Toilette?',          ja: 'Toire wa doko desu ka?',        ko: 'Hwajangsili eodieyo?',          it: 'Dov\'è il bagno?' },
        { en: 'I want to read a book',           emoji: '📚', es: 'Quiero leer un libro',           zh: 'Wǒ xiǎng kàn shū',              fr: 'Je veux lire un livre',         ar: 'Ureed aqra kitab',              hi: 'Main ek kitab padhna chahta hoon', pt: 'Quero ler um livro',         de: 'Ich möchte ein Buch lesen',     ja: 'Hon wo yomitai',                ko: 'Chaek ilgo sipeoyo',            it: 'Voglio leggere un libro' },
        { en: 'What time is it?',                emoji: '⏰', es: '¿Qué hora es?',                  zh: 'Xiànzài jǐ diǎn le?',           fr: 'Quelle heure est-il?',          ar: 'Kam assa\'a?',                  hi: 'Kya samay hua hai?',            pt: 'Que horas são?',                de: 'Wie spät ist es?',              ja: 'Ima nanji desu ka?',            ko: 'Jigeum myeot sieyo?',           it: 'Che ora è?' },
        { en: 'I love my family',                emoji: '👨‍👩‍👧', es: 'Amo a mi familia',               zh: 'Wǒ ài wǒ de jiārén',            fr: 'J\'aime ma famille',            ar: 'Ana uhibb a\'ilati',            hi: 'Main apne parivaar se pyaar karta hoon', pt: 'Eu amo minha família', de: 'Ich liebe meine Familie',       ja: 'Kazoku wo aishite imasu',       ko: 'Uri gajogeur saranghae',        it: 'Amo la mia famiglia' },
        { en: 'Today was a good day',            emoji: '🌟', es: 'Hoy fue un buen día',            zh: 'Jīntiān shì měihǎo de yītiān',  fr: 'Aujourd\'hui était un bon jour',ar: 'Alyawm kan yom kwayyes',        hi: 'Aaj achcha din tha',            pt: 'Hoje foi um bom dia',           de: 'Heute war ein guter Tag',       ja: 'Kyou wa ii ichinichi deshita',  ko: 'Oneul joheun narieosseo',       it: 'Oggi è stata una bella giornata' },
    ],
    nature_phrases: [
        { en: 'The moon is so bright tonight',   emoji: '🌕', es: 'La luna brilla mucho esta noche', zh: 'Jīnwǎn yuèliàng hěn liàng',    fr: 'La lune est si brillante ce soir', ar: 'Alqamar muneer allayla',     hi: 'Aaj raat chaand bahut chamak raha hai', pt: 'A lua está tão brilhante esta noite', de: 'Der Mond ist so hell heute Nacht', ja: 'Konya no tsuki wa totemo akarui', ko: 'Oneul bam dari cham balkayo', it: 'La luna è così luminosa stasera' },
        { en: 'Listen to the rain falling',      emoji: '🌧️', es: 'Escucha la lluvia caer',          zh: 'Tīng yǔ luò xià de shēngyīn',  fr: 'Écoute la pluie tomber',        ar: 'Isma\' sawt almatar',           hi: 'Baarish ki awaaz suno',         pt: 'Ouça a chuva caindo',           de: 'Hör dem Regen zu',              ja: 'Ame no oto wo kiite',           ko: 'Bi naerineun sori deureobwa',   it: 'Ascolta la pioggia cadere' },
        { en: 'The flowers are beautiful',       emoji: '🌸', es: 'Las flores son hermosas',        zh: 'Huā hěn piàoliang',             fr: 'Les fleurs sont belles',        ar: 'Alazhar jameela',               hi: 'Phool bahut sundar hain',       pt: 'As flores são lindas',          de: 'Die Blumen sind wunderschön',   ja: 'Hana ga kirei desu',            ko: 'Kkochi areumdawoyo',            it: 'I fiori sono bellissimi' },
        { en: 'I can see the stars',             emoji: '✨', es: 'Puedo ver las estrellas',         zh: 'Wǒ néng kànjiàn xīngxīng',     fr: 'Je peux voir les étoiles',      ar: 'Aqdar ashuf annujoom',          hi: 'Main taare dekh sakta hoon',    pt: 'Eu posso ver as estrelas',      de: 'Ich kann die Sterne sehen',     ja: 'Hoshi ga mieru',                ko: 'Byeori boiyeo',                 it: 'Posso vedere le stelle' },
        { en: 'The ocean waves are calming',     emoji: '🌊', es: 'Las olas del mar son calmantes',  zh: 'Hǎilàng ràng rén píngjìng',     fr: 'Les vagues sont apaisantes',    ar: 'Amwaj albahr muriha',           hi: 'Samundar ki lehren shaant hain',pt: 'As ondas do mar são calmantes', de: 'Die Meereswellen sind beruhigend', ja: 'Umi no nami wa odayaka desu', ko: 'Bada pado ga pyeonganhaejo',    it: 'Le onde del mare sono calmanti' },
        { en: 'The wind whispers softly',        emoji: '💨', es: 'El viento susurra suavemente',    zh: 'Fēng qīngqīng de dī yǔ',       fr: 'Le vent murmure doucement',     ar: 'Arreeh bithamsim bihdoo',       hi: 'Hawa dheere se fuskaar rahi hai',pt: 'O vento sussurra suavemente',  de: 'Der Wind flüstert leise',       ja: 'Kaze ga yasashiku sasayaku',    ko: 'Barami salgeumeoni soksagyeoyo',it: 'Il vento sussurra dolcemente' },
    ],
    affirmations: [
        { en: 'I am brave and strong',           emoji: '💪', es: 'Soy valiente y fuerte',          zh: 'Wǒ yǒnggǎn yòu jiānqiáng',     fr: 'Je suis brave et fort',         ar: 'Ana shuja\' wa qawi',           hi: 'Main bahadur aur mazboot hoon', pt: 'Eu sou corajoso e forte',       de: 'Ich bin mutig und stark',       ja: 'Watashi wa yuukan de tsuyoi',   ko: 'Naneun yonggamhago ganghae',    it: 'Sono coraggioso e forte' },
        { en: 'I am loved',                      emoji: '❤️', es: 'Soy amado',                      zh: 'Wǒ bèi ài zhe',                fr: 'Je suis aimé',                  ar: 'Ana mahboob',                   hi: 'Mujhse pyaar kiya jaata hai',   pt: 'Eu sou amado',                  de: 'Ich werde geliebt',             ja: 'Watashi wa aisarete iru',       ko: 'Naneun sarangbadgo isseo',      it: 'Sono amato' },
        { en: 'I can do anything',               emoji: '⭐', es: 'Puedo hacer cualquier cosa',     zh: 'Wǒ shénme dōu néng zuò',       fr: 'Je peux tout faire',            ar: 'Aqdar asawwi ay shee',          hi: 'Main kuchh bhi kar sakta hoon', pt: 'Eu posso fazer qualquer coisa', de: 'Ich kann alles schaffen',       ja: 'Watashi wa nandemo dekiru',     ko: 'Naneun mwodeun hal su isseo',   it: 'Posso fare qualsiasi cosa' },
        { en: 'I am special and unique',         emoji: '🌟', es: 'Soy especial y único',           zh: 'Wǒ shì tèbié de, dúyīwú\'èr de',fr: 'Je suis spécial et unique',    ar: 'Ana makhsoos wa fareed',        hi: 'Main khaas aur anokha hoon',   pt: 'Eu sou especial e único',       de: 'Ich bin besonders und einzigartig',ja: 'Watashi wa tokubetsu de yuniiku',ko: 'Naneun teukbyeolhago yuilhae',it: 'Sono speciale e unico' },
        { en: 'Tomorrow I will learn new things',emoji: '📚', es: 'Mañana aprenderé cosas nuevas',  zh: 'Míngtiān wǒ huì xué xīn dōngxī',fr: 'Demain j\'apprendrai de nouvelles choses',ar: 'Bukra hat\'allam ashya\' jadeeda',hi: 'Kal main nayi cheezein seekhunga',pt: 'Amanhã vou aprender coisas novas',de: 'Morgen werde ich Neues lernen',ja: 'Ashita atarashii koto wo manabou',ko: 'Naeil saeroun geol baewoya ji',it: 'Domani imparerò cose nuove' },
        { en: 'I am grateful for today',         emoji: '🙏', es: 'Estoy agradecido por hoy',       zh: 'Wǒ gǎnxiè jīntiān',            fr: 'Je suis reconnaissant pour aujourd\'hui',ar: 'Ana shaker lil yawm',     hi: 'Main aaj ke liye aabhaari hoon',pt: 'Sou grato por hoje',           de: 'Ich bin dankbar für heute',     ja: 'Kyou ni kansha shite imasu',    ko: 'Oneul e gamsahae',              it: 'Sono grato per oggi' },
        { en: 'The world is full of wonder',     emoji: '🌍', es: 'El mundo está lleno de maravillas',zh: 'Shìjiè chōngmǎn le qíjī',     fr: 'Le monde est plein de merveilles',ar: 'Al\'alam malyaan bil ajayib', hi: 'Duniya aashcharyon se bhari hai',pt: 'O mundo está cheio de maravilhas',de: 'Die Welt ist voller Wunder',  ja: 'Sekai wa fushigi de ippai',     ko: 'Sesangeun gyeongiro gadeuk chae isseo', it: 'Il mondo è pieno di meraviglie' },
    ],
};

const RESEARCH = [
    {
        icon: '🧠',
        title: 'Sleep Strengthens New Vocabulary',
        ref: 'Dumay & Gaskell (2007), Journal of Experimental Psychology',
        text: 'Researchers found that newly learned words become <span class="highlight">integrated into long-term memory during sleep</span>. After sleeping, participants recalled words significantly better and the new words began competing with existing similar-sounding words — a hallmark of true lexical integration. This "overnight consolidation" effect was absent in groups that stayed awake for the same period.'
    },
    {
        icon: '🌙',
        title: 'Pre-Sleep Learning Gets a Memory Boost',
        ref: 'Gais et al. (2006), Learning & Memory',
        text: 'A landmark study showed that <span class="highlight">material learned right before sleep is retained far better</span> than material learned earlier in the day. The brain\'s hippocampus replays new information during slow-wave sleep, effectively "rehearsing" it and transferring it to long-term cortical storage. The closer to bedtime the learning occurs, the stronger the consolidation effect.'
    },
    {
        icon: '👶',
        title: 'Children\'s Brains Are Language Sponges',
        ref: 'Kuhl (2010), Brain Research; Lenneberg\'s Critical Period Hypothesis',
        text: 'Between birth and age 7, children are in a <span class="highlight">"critical period" for language acquisition</span> where neural plasticity is at its peak. Dr. Patricia Kuhl\'s research at the University of Washington showed that young children can distinguish phonetic sounds from any language — an ability that narrows with age. Early exposure, even passive, helps preserve this remarkable capacity.'
    },
    {
        icon: '🎧',
        title: 'Audio Exposure During Sleep Enhances Learning',
        ref: 'Züst et al. (2019), Current Biology',
        text: 'Swiss researchers demonstrated that <span class="highlight">people can form new vocabulary associations while asleep</span>. Participants heard foreign word pairs during deep sleep and could identify correct translations above chance levels when tested awake. The study showed sleep is not a passive state — the brain continues to encode information from the auditory environment.'
    },
    {
        icon: '😌',
        title: 'Relaxed States Improve Language Retention',
        ref: 'Lozanov\'s Suggestopedia Method; Schön et al. (2010), Cerebral Cortex',
        text: 'Dr. Georgi Lozanov pioneered "Suggestopedia," demonstrating that <span class="highlight">language learning in deeply relaxed states with background music can accelerate acquisition by up to 3x</span>. Neuroscience research confirmed this: alpha brain waves (present during calm, drowsy states) facilitate the transfer of information from short-term to long-term memory networks.'
    },
    {
        icon: '🔁',
        title: 'Spaced Repetition + Sleep = Supercharged Recall',
        ref: 'Cepeda et al. (2006), Psychological Bulletin; Mazza et al. (2016)',
        text: 'The spaced repetition effect — <span class="highlight">reviewing words across multiple sessions with sleep in between</span> — is one of the most robust findings in memory research. Mazza et al. showed that re-exposure to vocabulary during sleep reactivated memory traces. DreamLingo uses gentle cycling through word lists, naturally combining repetition with sleep consolidation.'
    },
    {
        icon: '🗣️',
        title: 'Passive Listening Builds Phonetic Awareness',
        ref: 'Saffran et al. (1996), Science; Cheour et al. (2002), Nature Neuroscience',
        text: 'Even without active engagement, <span class="highlight">the brain automatically tracks patterns in spoken language</span>. Saffran\'s foundational work showed infants extract word boundaries from continuous speech just by listening. Cheour\'s team found that Finnish children exposed to foreign phonemes during sleep showed enhanced neural responses to those sounds — their brains literally learned while sleeping.'
    },
    {
        icon: '🎶',
        title: 'Ambient Sound Aids Focus and Sleep Quality',
        ref: 'Messineo et al. (2017), Frontiers in Neurology; Zhou et al. (2012)',
        text: 'Broadband sounds like rain and ocean waves have been shown to <span class="highlight">reduce time to fall asleep by 38%</span> and mask disruptive noises. Consistent ambient sound also increases time spent in slow-wave sleep — the exact sleep stage where memory consolidation is strongest. DreamLingo\'s ambient sounds aren\'t just soothing — they\'re creating the ideal conditions for learning.'
    },
];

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

const CATEGORIES = [
    { id: 'bedtime',    name: 'Bedtime Words',   emoji: '🌙' },
    { id: 'animals',    name: 'Animals',          emoji: '🐾' },
    { id: 'nature',     name: 'Nature',           emoji: '🌿' },
    { id: 'family',     name: 'Family',           emoji: '💛' },
    { id: 'colors',     name: 'Colors',           emoji: '🎨' },
    { id: 'food',       name: 'Food',             emoji: '🍎' },
    { id: 'feelings',   name: 'Feelings',         emoji: '😊' },
    { id: 'counting',   name: 'Counting',         emoji: '✨' },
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

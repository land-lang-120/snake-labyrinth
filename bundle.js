/* Snake in the Labyrinth — Bundled 2026-04-16T11:49:45.746Z */


/* ══════ js/config.js ══════ */
/* Snake in the Labyrinth — Config & Theme Tokens (Neon Cyberpunk) */

const SL = {
  /* Core palette — deep black + neon accents */
  bg:         "#05060A",
  bg2:        "#0A0E1A",
  surface:    "#0F1424",
  surface2:   "#151B2E",
  surface3:   "#1D2540",
  line:       "#1F2A44",
  line2:      "#2B3A5C",
  lineLight:  "#3D4F76",
  muted:      "#5A6B8F",
  sub:        "#8BA0C7",
  body:       "#C4D0E8",
  title:      "#EAF0FB",
  white:      "#FFFFFF",

  /* Neon accents */
  cyan:       "#00F0FF",
  cyanSoft:   "rgba(0,240,255,0.15)",
  cyanGlow:   "rgba(0,240,255,0.45)",
  magenta:    "#FF2EB5",
  magentaSoft:"rgba(255,46,181,0.15)",
  magentaGlow:"rgba(255,46,181,0.45)",
  green:      "#39FF9E",
  greenSoft:  "rgba(57,255,158,0.15)",
  greenGlow:  "rgba(57,255,158,0.45)",
  yellow:     "#FFD93D",
  yellowSoft: "rgba(255,217,61,0.15)",
  yellowGlow: "rgba(255,217,61,0.45)",
  red:        "#FF3B5C",
  redSoft:    "rgba(255,59,92,0.15)",
  redGlow:    "rgba(255,59,92,0.45)",
  purple:     "#A855F7",
  purpleSoft: "rgba(168,85,247,0.15)",

  /* UI */
  shadow:     "rgba(0,0,0,0.4)",
  shadowMd:   "rgba(0,0,0,0.6)",
  shadowLg:   "rgba(0,0,0,0.8)",
};

/* App identity */
const SL_APP_NAME   = "Snake in the Labyrinth";
const SL_APP_SHORT  = "SnakeLab";
const SL_VERSION    = "1.0.0";

/* Game modes */
const SL_MODE = {
  QUEST:    "quest",     /* Collect N apples, reach exit */
  SURVIVAL: "survival",  /* Survive with moving walls, enemies */
};

/* Grid / Canvas */
const SL_CELL        = 22;       /* cell size in px */
const SL_GRID_MIN_W  = 15;
const SL_GRID_MIN_H  = 19;
const SL_GRID_MAX_W  = 25;
const SL_GRID_MAX_H  = 33;

/* Snake mechanics — tuned for comfortable human reaction time */
const SL_TICK_BASE   = 200;      /* ms per tick at level 1 (5 moves/sec) */
const SL_TICK_MIN    = 110;      /* fastest cap at high levels (~9 moves/sec) */
const SL_TICK_STEP   = 6;        /* speed gain per level (gentle ramp) */

/* Quest mode rules */
const SL_QUEST = {
  basePomes:   5,          /* level 1 requires 5 apples */
  pomesPerLvl: 2,          /* +2 apples per level */
  gridScale:   0.75,       /* smaller at low levels */
  xpPerApple:  10,
  xpPerLevel:  100,
};

/* Survival mode rules */
const SL_SURV = {
  spawnEnemyEvery:  15000, /* ms */
  spawnTrapEvery:   8000,
  movingWallsAfter: 30000, /* start moving walls after 30s */
  xpPerSec:         1,
};

/* Boosters — 6 power-ups */
const SL_BOOSTERS = {
  slowmo:  { id:"slowmo",  emoji:"⏱",   color:"cyan",    duration:5000, cost:0 },
  ghost:   { id:"ghost",   emoji:"👻",  color:"purple",  duration:4000, cost:0 },
  magnet:  { id:"magnet",  emoji:"🧲",  color:"yellow",  duration:6000, cost:0 },
  shield:  { id:"shield",  emoji:"🛡",   color:"green",   duration:1,    cost:0 }, /* 1 hit */
  bomb:    { id:"bomb",    emoji:"💣",  color:"red",     duration:500,  cost:0 },
  double:  { id:"double",  emoji:"✨",  color:"magenta", duration:10000,cost:0 },
};

/* Skins — 8 unlockable snake skins */
const SL_SKINS = [
  { id:"classic",  name:"Classic",   head:"#39FF9E", body:"#22C275", unlock:0,     type:"free" },
  { id:"cyber",    name:"Cyber",     head:"#00F0FF", body:"#0099B8", unlock:500,   type:"coins" },
  { id:"fire",     name:"Fire",      head:"#FF6B35", body:"#FF3B5C", unlock:1500,  type:"coins" },
  { id:"royal",    name:"Royal",     head:"#FFD93D", body:"#C99A2E", unlock:3000,  type:"coins" },
  { id:"shadow",   name:"Shadow",    head:"#8BA0C7", body:"#3D4F76", unlock:5000,  type:"coins" },
  { id:"neon",     name:"Neon",      head:"#FF2EB5", body:"#A855F7", unlock:8000,  type:"coins" },
  { id:"rainbow",  name:"Rainbow",   head:"rainbow", body:"rainbow", unlock:15000, type:"coins" },
  { id:"divine",   name:"Divine",    head:"#FFFFFF", body:"#EAF0FB", unlock:50,    type:"level" },
];

/* Coins rewards */
const SL_COINS = {
  apple:       1,
  levelBonus:  25,
  survivalSec: 1,
  dailyLogin:  50,
};

/* Locales for i18n formatting */
const SL_LANG_LOCALES = {fr:"fr-FR",en:"en-US",es:"es-ES",pt:"pt-BR",de:"de-DE",it:"it-IT",nl:"nl-NL",tr:"tr-TR",ru:"ru-RU",ar:"ar-SA",zh:"zh-CN",ja:"ja-JP",ko:"ko-KR",hi:"hi-IN",sw:"sw-KE",pl:"pl-PL"};
const slLocale = () => SL_LANG_LOCALES[_slLang] || "fr-FR";

/* Utils */
const slFmtNum = (n) => new Intl.NumberFormat(slLocale()).format(n);
const slFmtTime = (ms) => {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return m + ":" + (sec < 10 ? "0" : "") + sec;
};
const slClamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const slRand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/* Storage keys */
const SL_KEYS = {
  lang:        "sl_lang",
  bestQuest:   "sl_best_quest",
  bestSurv:    "sl_best_surv",
  totalLevel:  "sl_xp_level",
  totalXP:     "sl_xp",
  coins:       "sl_coins",
  activeSkin:  "sl_skin",
  ownedSkins:  "sl_owned_skins",
  settings:    "sl_settings",
  onboarded:   "sl_onboarded",
  lastDaily:   "sl_last_daily",
  playerName:  "sl_player_name",
};


/* ══════ js/i18n.js ══════ */
/* Snake in the Labyrinth — i18n (16 languages) */

var _slLang = localStorage.getItem(SL_KEYS.lang) || "fr";

const SL_I18N = {
  /* ═══ FRANCAIS ═══ */
  fr: {
    appName: "Snake Labyrinth",
    tagline: "Rampe. Survis. Domine.",
    play: "Jouer",
    continue: "Continuer",
    back: "Retour",
    cancel: "Annuler",
    ok: "OK",
    confirm: "Confirmer",
    close: "Fermer",
    retry: "Rejouer",
    next: "Suivant",

    /* Menu */
    modeQuest: "Quete",
    modeSurvival: "Survie",
    questDesc: "Collecte toutes les pommes et atteins la sortie",
    survivalDesc: "Survis le plus longtemps possible au chaos",
    selectMode: "Choisis ton mode",
    settings: "Parametres",
    leaderboard: "Classement",
    shop: "Boutique",
    skins: "Skins",
    boosters: "Boosters",
    stats: "Statistiques",

    /* HUD */
    level: "Niveau",
    score: "Score",
    time: "Temps",
    apples: "Pommes",
    length: "Longueur",
    coins: "Pieces",
    xp: "XP",
    best: "Record",
    exit: "Sortie",
    target: "Objectif",

    /* Game */
    pause: "Pause",
    paused: "En Pause",
    resume: "Reprendre",
    quit: "Quitter",
    gameOver: "Partie Terminee",
    newRecord: "NOUVEAU RECORD !",
    levelUp: "NIVEAU SUPERIEUR !",
    youWon: "Victoire !",
    ready: "Pret ?",
    go: "GO !",
    tapToStart: "Touche pour demarrer",
    swipeToMove: "Glisse pour diriger",

    /* Boosters */
    booster_slowmo: "Ralenti",
    booster_slowmo_desc: "Ralentit le temps pendant 5s",
    booster_ghost: "Fantome",
    booster_ghost_desc: "Traverse les murs 4s",
    booster_magnet: "Aimant",
    booster_magnet_desc: "Attire les pommes 6s",
    booster_shield: "Bouclier",
    booster_shield_desc: "Encaisse un impact",
    booster_bomb: "Bombe",
    booster_bomb_desc: "Detruit les murs autour",
    booster_double: "Double XP",
    booster_double_desc: "x2 points pendant 10s",

    /* Skins */
    skinActive: "Actif",
    skinLocked: "Verrouille",
    skinUnlock: "Debloquer",
    skinSelect: "Choisir",
    skinOwned: "Possede",
    needCoins: "Pieces requises",
    needLevel: "Niveau requis",

    /* Stats */
    totalGames: "Parties jouees",
    totalApples: "Pommes mangees",
    totalDistance: "Distance parcourue",
    bestQuest: "Meilleur niveau (Quete)",
    bestSurvival: "Meilleur temps (Survie)",
    playerLevel: "Niveau joueur",

    /* Settings */
    language: "Langue",
    sound: "Son",
    music: "Musique",
    vibration: "Vibration",
    theme: "Theme",
    about: "A propos",
    version: "Version",
    reset: "Reinitialiser",
    resetConfirm: "Tout reinitialiser ?",
    resetDesc: "Efface progression, pieces et skins.",

    /* Leaderboard */
    worldRank: "Classement Mondial",
    yourRank: "Votre rang",
    topPlayers: "Meilleurs joueurs",
    noScores: "Aucun score pour l'instant",
    loading: "Chargement...",
    submitScore: "Soumettre",
    yourName: "Ton pseudo",
    rankPosition: "Rang",

    /* Onboarding */
    welcome: "Bienvenue",
    tutStep1: "Glisse dans la direction ou faire aller le serpent",
    tutStep2: "Mange les pommes pour grandir",
    tutStep3: "Evite les murs et ta propre queue",
    tutStep4: "Utilise les boosters pour survivre",
    letsPlay: "C'est parti !",

    /* Misc */
    coinsEarned: "Pieces gagnees",
    xpEarned: "XP gagnee",
    dailyBonus: "Bonus quotidien",
    newSkin: "Nouveau skin !",
    collectAll: "Collecte toutes les pommes !",
    findExit: "Trouve la sortie !",
  },

  /* ═══ ENGLISH ═══ */
  en: {
    appName: "Snake Labyrinth",
    tagline: "Slither. Survive. Dominate.",
    play: "Play", continue: "Continue", back: "Back", cancel: "Cancel",
    ok: "OK", confirm: "Confirm", close: "Close", retry: "Retry", next: "Next",
    modeQuest: "Quest", modeSurvival: "Survival",
    questDesc: "Collect all apples and reach the exit",
    survivalDesc: "Survive the chaos as long as possible",
    selectMode: "Choose your mode",
    settings: "Settings", leaderboard: "Leaderboard", shop: "Shop",
    skins: "Skins", boosters: "Boosters", stats: "Statistics",
    level: "Level", score: "Score", time: "Time", apples: "Apples",
    length: "Length", coins: "Coins", xp: "XP", best: "Best",
    exit: "Exit", target: "Target",
    pause: "Pause", paused: "Paused", resume: "Resume", quit: "Quit",
    gameOver: "Game Over", newRecord: "NEW RECORD!", levelUp: "LEVEL UP!",
    youWon: "Victory!", ready: "Ready?", go: "GO!",
    tapToStart: "Tap to start", swipeToMove: "Swipe to move",
    booster_slowmo: "Slow-mo", booster_slowmo_desc: "Slows time for 5s",
    booster_ghost: "Ghost", booster_ghost_desc: "Pass through walls 4s",
    booster_magnet: "Magnet", booster_magnet_desc: "Pull apples for 6s",
    booster_shield: "Shield", booster_shield_desc: "Absorbs one hit",
    booster_bomb: "Bomb", booster_bomb_desc: "Destroys nearby walls",
    booster_double: "Double XP", booster_double_desc: "x2 points for 10s",
    skinActive: "Active", skinLocked: "Locked", skinUnlock: "Unlock",
    skinSelect: "Select", skinOwned: "Owned",
    needCoins: "Coins required", needLevel: "Level required",
    totalGames: "Games played", totalApples: "Apples eaten",
    totalDistance: "Distance", bestQuest: "Best level (Quest)",
    bestSurvival: "Best time (Survival)", playerLevel: "Player level",
    language: "Language", sound: "Sound", music: "Music",
    vibration: "Vibration", theme: "Theme", about: "About",
    version: "Version", reset: "Reset",
    resetConfirm: "Reset everything?", resetDesc: "Erases progress, coins and skins.",
    worldRank: "World Leaderboard", yourRank: "Your rank",
    topPlayers: "Top players", noScores: "No scores yet",
    loading: "Loading...", submitScore: "Submit", yourName: "Your name",
    rankPosition: "Rank",
    welcome: "Welcome",
    tutStep1: "Swipe in the direction to move the snake",
    tutStep2: "Eat apples to grow",
    tutStep3: "Avoid walls and your own tail",
    tutStep4: "Use boosters to survive",
    letsPlay: "Let's play!",
    coinsEarned: "Coins earned", xpEarned: "XP earned",
    dailyBonus: "Daily bonus", newSkin: "New skin!",
    collectAll: "Collect all apples!", findExit: "Find the exit!",
  },

  /* ═══ ESPANOL ═══ */
  es: {
    appName: "Snake Laberinto", tagline: "Serpentea. Sobrevive. Domina.",
    play: "Jugar", continue: "Continuar", back: "Atras", cancel: "Cancelar",
    ok: "OK", confirm: "Confirmar", close: "Cerrar", retry: "Reintentar", next: "Siguiente",
    modeQuest: "Busqueda", modeSurvival: "Supervivencia",
    questDesc: "Recoge todas las manzanas y llega a la salida",
    survivalDesc: "Sobrevive al caos el mayor tiempo posible",
    selectMode: "Elige tu modo",
    settings: "Ajustes", leaderboard: "Clasificacion", shop: "Tienda",
    skins: "Skins", boosters: "Boosters", stats: "Estadisticas",
    level: "Nivel", score: "Puntos", time: "Tiempo", apples: "Manzanas",
    length: "Largo", coins: "Monedas", xp: "XP", best: "Mejor",
    exit: "Salida", target: "Objetivo",
    pause: "Pausa", paused: "En Pausa", resume: "Reanudar", quit: "Salir",
    gameOver: "Fin de Partida", newRecord: "¡NUEVO RECORD!", levelUp: "¡NIVEL SUBIDO!",
    youWon: "¡Victoria!", ready: "¿Listo?", go: "¡YA!",
    tapToStart: "Toca para empezar", swipeToMove: "Desliza para mover",
    booster_slowmo: "Lento", booster_slowmo_desc: "Ralentiza el tiempo 5s",
    booster_ghost: "Fantasma", booster_ghost_desc: "Atraviesa muros 4s",
    booster_magnet: "Iman", booster_magnet_desc: "Atrae manzanas 6s",
    booster_shield: "Escudo", booster_shield_desc: "Absorbe un golpe",
    booster_bomb: "Bomba", booster_bomb_desc: "Destruye muros cercanos",
    booster_double: "Doble XP", booster_double_desc: "x2 puntos 10s",
    skinActive: "Activo", skinLocked: "Bloqueado", skinUnlock: "Desbloquear",
    skinSelect: "Elegir", skinOwned: "Poseido",
    needCoins: "Monedas requeridas", needLevel: "Nivel requerido",
    totalGames: "Partidas", totalApples: "Manzanas comidas",
    totalDistance: "Distancia", bestQuest: "Mejor nivel (Busqueda)",
    bestSurvival: "Mejor tiempo (Supervivencia)", playerLevel: "Nivel jugador",
    language: "Idioma", sound: "Sonido", music: "Musica",
    vibration: "Vibracion", theme: "Tema", about: "Acerca de",
    version: "Version", reset: "Restablecer",
    resetConfirm: "¿Restablecer todo?", resetDesc: "Borra progreso, monedas y skins.",
    worldRank: "Clasificacion Mundial", yourRank: "Tu rango",
    topPlayers: "Mejores jugadores", noScores: "Sin puntuaciones",
    loading: "Cargando...", submitScore: "Enviar", yourName: "Tu nombre",
    rankPosition: "Rango",
    welcome: "Bienvenido",
    tutStep1: "Desliza en la direccion para mover la serpiente",
    tutStep2: "Come manzanas para crecer",
    tutStep3: "Evita muros y tu propia cola",
    tutStep4: "Usa boosters para sobrevivir",
    letsPlay: "¡A jugar!",
    coinsEarned: "Monedas ganadas", xpEarned: "XP ganada",
    dailyBonus: "Bono diario", newSkin: "¡Nuevo skin!",
    collectAll: "¡Recoge todas las manzanas!", findExit: "¡Encuentra la salida!",
  },
};

/* Add short mini-entries for remaining 13 languages falling back to English via sl() */
/* Minimal entries for pt, de, it, nl, tr, ru, ar, zh, ja, ko, hi, sw, pl */
SL_I18N.pt = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labirinto", tagline: "Deslize. Sobreviva. Domine.",
  play: "Jogar", modeQuest: "Missao", modeSurvival: "Sobrevivencia",
  questDesc: "Colete todas as macas e chegue a saida",
  survivalDesc: "Sobreviva ao caos o maior tempo possivel",
  settings: "Ajustes", level: "Nivel", score: "Pontos", apples: "Macas",
  coins: "Moedas", gameOver: "Fim de Jogo",
});
SL_I18N.de = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrinth", tagline: "Schlangel. Uberlebe. Dominiere.",
  play: "Spielen", modeQuest: "Quest", modeSurvival: "Uberleben",
  questDesc: "Sammle alle Apfel und erreiche den Ausgang",
  survivalDesc: "Uberlebe das Chaos so lange wie moglich",
  settings: "Einstellungen", level: "Level", score: "Punkte", apples: "Apfel",
  coins: "Munzen", gameOver: "Spiel Vorbei",
});
SL_I18N.it = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labirinto", tagline: "Striscia. Sopravvivi. Domina.",
  play: "Gioca", modeQuest: "Missione", modeSurvival: "Sopravvivenza",
  settings: "Impostazioni", level: "Livello", score: "Punti", apples: "Mele",
  coins: "Monete", gameOver: "Partita Finita",
});
SL_I18N.nl = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrint", tagline: "Kronkel. Overleef. Domineer.",
  play: "Speel", modeQuest: "Queeste", modeSurvival: "Overleven",
  settings: "Instellingen", level: "Niveau", score: "Score", apples: "Appels",
  coins: "Munten", gameOver: "Game Over",
});
SL_I18N.tr = Object.assign({}, SL_I18N.en, {
  appName: "Yilan Labirent", tagline: "Suzul. Hayatta kal. Hukum sur.",
  play: "Oyna", modeQuest: "Gorev", modeSurvival: "Hayatta Kalma",
  settings: "Ayarlar", level: "Seviye", score: "Puan", apples: "Elmalar",
  coins: "Madeni Para", gameOver: "Oyun Bitti",
});
SL_I18N.ru = Object.assign({}, SL_I18N.en, {
  appName: "Zmeya Labirint", tagline: "Polzi. Vyzhivay. Vlastvuy.",
  play: "Igrat", modeQuest: "Kvest", modeSurvival: "Vyzhivanie",
  settings: "Nastroyki", level: "Uroven", score: "Ochki", apples: "Yabloki",
  coins: "Monety", gameOver: "Konets Igry",
});
SL_I18N.ar = Object.assign({}, SL_I18N.en, {
  appName: "Thu'ban Matahah", tagline: "Anzalaq. Ihya. Hayman.",
  play: "Al'ib", modeQuest: "Muhimma", modeSurvival: "Baqa'",
  settings: "Al'iedadat", level: "Mustawaa", score: "Nuqat", apples: "Tuffah",
  coins: "Umla", gameOver: "Intihaa Al-lu'ba",
});
SL_I18N.zh = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrinth", tagline: "Hua dong. Shengcun. Zhizai.",
  play: "Kaishi", modeQuest: "Renwu", modeSurvival: "Shengcun",
  settings: "Shezhi", level: "Dengji", score: "Defen", apples: "Pingguo",
  coins: "Jinbi", gameOver: "Youxi Jieshu",
});
SL_I18N.ja = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrinth", tagline: "Subete. Ikinokore. Shihai seyo.",
  play: "Asobu", modeQuest: "Kuesuto", modeSurvival: "Sabaibaru",
  settings: "Settei", level: "Reberu", score: "Sukoa", apples: "Ringo",
  coins: "Koin", gameOver: "Gemu Oba",
});
SL_I18N.ko = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrinth", tagline: "Migeulchin. Saengjon. Jibae.",
  play: "Peullei", modeQuest: "Kweseuteu", modeSurvival: "Saengjon",
  settings: "Seoljeong", level: "Lebel", score: "Jeomsu", apples: "Sagwa",
  coins: "Kyotin", gameOver: "Geim Obeo",
});
SL_I18N.hi = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labyrinth", tagline: "Sarkata. Zinda raho. Raaj karo.",
  play: "Khelo", modeQuest: "Quest", modeSurvival: "Survival",
  settings: "Settings", level: "Star", score: "Score", apples: "Seb",
  coins: "Sikke", gameOver: "Khel Khatam",
});
SL_I18N.sw = Object.assign({}, SL_I18N.en, {
  appName: "Nyoka Labyrinth", tagline: "Tambaa. Nusurika. Tawala.",
  play: "Cheza", modeQuest: "Utafutaji", modeSurvival: "Kuishi",
  settings: "Mipangilio", level: "Ngazi", score: "Alama", apples: "Matofaa",
  coins: "Sarafu", gameOver: "Mchezo Umeisha",
});
SL_I18N.pl = Object.assign({}, SL_I18N.en, {
  appName: "Snake Labirynt", tagline: "Pelzaj. Przetrwaj. Dominuj.",
  play: "Graj", modeQuest: "Misja", modeSurvival: "Przetrwanie",
  settings: "Ustawienia", level: "Poziom", score: "Wynik", apples: "Jablka",
  coins: "Monety", gameOver: "Koniec Gry",
});

/* i18n lookup — falls back to fr if key missing */
function sl(key) {
  var dict = SL_I18N[_slLang] || SL_I18N.fr;
  if (dict[key] !== undefined) return dict[key];
  if (SL_I18N.fr[key] !== undefined) return SL_I18N.fr[key];
  return key;
}

function slSetLang(lang) {
  if (!SL_I18N[lang]) return;
  _slLang = lang;
  localStorage.setItem(SL_KEYS.lang, lang);
}

const SL_LANGS = [
  {code:"fr",name:"Francais",flag:"🇫🇷"},
  {code:"en",name:"English",flag:"🇬🇧"},
  {code:"es",name:"Espanol",flag:"🇪🇸"},
  {code:"pt",name:"Portugues",flag:"🇵🇹"},
  {code:"de",name:"Deutsch",flag:"🇩🇪"},
  {code:"it",name:"Italiano",flag:"🇮🇹"},
  {code:"nl",name:"Nederlands",flag:"🇳🇱"},
  {code:"tr",name:"Turkce",flag:"🇹🇷"},
  {code:"ru",name:"Russkiy",flag:"🇷🇺"},
  {code:"ar",name:"Arabiyyah",flag:"🇸🇦"},
  {code:"zh",name:"Zhongwen",flag:"🇨🇳"},
  {code:"ja",name:"Nihongo",flag:"🇯🇵"},
  {code:"ko",name:"Hangugeo",flag:"🇰🇷"},
  {code:"hi",name:"Hindi",flag:"🇮🇳"},
  {code:"sw",name:"Kiswahili",flag:"🇰🇪"},
  {code:"pl",name:"Polski",flag:"🇵🇱"},
];


/* ══════ js/maze.js ══════ */
/* Snake in the Labyrinth — Procedural Maze Generator
 * Uses recursive backtracking on odd-sized grid, then carves extra passages
 * for open-feel gameplay. Returns a grid where 0 = path, 1 = wall.
 */

const MAZE_WALL = 1;
const MAZE_PATH = 0;
const MAZE_EXIT = 2;

/* Generate maze grid — w and h should be odd */
function mazeGenerate(w, h, opts) {
  opts = opts || {};
  var extraPassages = opts.extraPassages != null ? opts.extraPassages : 0.15;
  var borderOnly    = !!opts.borderOnly;

  /* Ensure odd dimensions for recursive backtracker */
  if (w % 2 === 0) w++;
  if (h % 2 === 0) h++;

  /* Init all walls */
  var grid = [];
  for (var y = 0; y < h; y++) {
    var row = [];
    for (var x = 0; x < w; x++) row.push(MAZE_WALL);
    grid.push(row);
  }

  /* Open arena mode (no interior walls) */
  if (borderOnly) {
    for (var yy = 1; yy < h - 1; yy++)
      for (var xx = 1; xx < w - 1; xx++)
        grid[yy][xx] = MAZE_PATH;
    return grid;
  }

  /* Recursive backtracker — carves on odd coordinates */
  var stack = [];
  var startX = 1, startY = 1;
  grid[startY][startX] = MAZE_PATH;
  stack.push([startX, startY]);

  var DIRS = [[0,-2],[2,0],[0,2],[-2,0]];

  while (stack.length > 0) {
    var top = stack[stack.length - 1];
    var cx = top[0], cy = top[1];
    var neighbors = [];
    for (var d = 0; d < 4; d++) {
      var nx = cx + DIRS[d][0];
      var ny = cy + DIRS[d][1];
      if (nx > 0 && nx < w - 1 && ny > 0 && ny < h - 1 && grid[ny][nx] === MAZE_WALL) {
        neighbors.push([nx, ny, DIRS[d][0] / 2, DIRS[d][1] / 2]);
      }
    }
    if (neighbors.length === 0) {
      stack.pop();
    } else {
      var pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      grid[pick[1]][pick[0]] = MAZE_PATH;
      grid[cy + pick[3]][cx + pick[2]] = MAZE_PATH;
      stack.push([pick[0], pick[1]]);
    }
  }

  /* Carve extra passages to make gameplay flow better (less dead ends) */
  var extras = Math.floor(w * h * extraPassages);
  for (var i = 0; i < extras; i++) {
    var rx = 1 + Math.floor(Math.random() * (w - 2));
    var ry = 1 + Math.floor(Math.random() * (h - 2));
    if (grid[ry][rx] === MAZE_WALL) {
      /* Only remove if it wouldn't create a 2x2 open block (aesthetic) */
      grid[ry][rx] = MAZE_PATH;
    }
  }

  return grid;
}

/* Find all open (path) cells */
function mazeOpenCells(grid) {
  var cells = [];
  for (var y = 0; y < grid.length; y++)
    for (var x = 0; x < grid[0].length; x++)
      if (grid[y][x] === MAZE_PATH) cells.push([x, y]);
  return cells;
}

/* Pick a random open cell far from reference point */
function mazeFarOpenCell(grid, fromX, fromY, minDist) {
  minDist = minDist || 5;
  var cells = mazeOpenCells(grid);
  var far = cells.filter(function(c) {
    var dx = c[0] - fromX, dy = c[1] - fromY;
    return Math.sqrt(dx * dx + dy * dy) >= minDist;
  });
  var pool = far.length > 0 ? far : cells;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* Place exit at a far cell — mark as MAZE_EXIT */
function mazePlaceExit(grid, fromX, fromY) {
  var w = grid[0].length, h = grid.length;
  var minDist = Math.sqrt(w * w + h * h) * 0.5;
  var pos = mazeFarOpenCell(grid, fromX, fromY, minDist);
  grid[pos[1]][pos[0]] = MAZE_EXIT;
  return pos;
}

/* Check if a coordinate is walkable (path or exit) */
function mazeIsWalkable(grid, x, y) {
  if (y < 0 || y >= grid.length || x < 0 || x >= grid[0].length) return false;
  return grid[y][x] !== MAZE_WALL;
}

/* Get dimensions based on level (grows with level up to max) */
function mazeDimsForLevel(level) {
  var w = slClamp(SL_GRID_MIN_W + Math.floor(level / 2), SL_GRID_MIN_W, SL_GRID_MAX_W);
  var h = slClamp(SL_GRID_MIN_H + Math.floor(level / 2), SL_GRID_MIN_H, SL_GRID_MAX_H);
  if (w % 2 === 0) w--;
  if (h % 2 === 0) h--;
  return { w: w, h: h };
}

/* Flood fill to verify reachability (sanity check) */
function mazeReachable(grid, fromX, fromY, toX, toY) {
  var w = grid[0].length, h = grid.length;
  var seen = [];
  for (var y = 0; y < h; y++) seen.push(new Array(w).fill(false));
  var queue = [[fromX, fromY]];
  seen[fromY][fromX] = true;
  while (queue.length > 0) {
    var p = queue.shift();
    if (p[0] === toX && p[1] === toY) return true;
    var DIRS = [[0,-1],[1,0],[0,1],[-1,0]];
    for (var d = 0; d < 4; d++) {
      var nx = p[0] + DIRS[d][0], ny = p[1] + DIRS[d][1];
      if (nx >= 0 && nx < w && ny >= 0 && ny < h && !seen[ny][nx] && grid[ny][nx] !== MAZE_WALL) {
        seen[ny][nx] = true;
        queue.push([nx, ny]);
      }
    }
  }
  return false;
}


/* ══════ js/snake.js ══════ */
/* Snake in the Labyrinth — Snake Logic */

const DIR = {
  UP:    { x: 0,  y: -1 },
  DOWN:  { x: 0,  y:  1 },
  LEFT:  { x: -1, y:  0 },
  RIGHT: { x: 1,  y:  0 },
};

function dirOpposite(a, b) {
  return a.x === -b.x && a.y === -b.y;
}

/* Create a new snake centered at (x,y) with initial length */
function snakeCreate(x, y, initialLength) {
  initialLength = initialLength || 3;
  var body = [];
  for (var i = 0; i < initialLength; i++) body.push({ x: x - i, y: y });
  return {
    body: body,
    dir: DIR.RIGHT,
    nextDir: DIR.RIGHT,
    grow: 0,
    alive: true,
    totalApples: 0,
    distance: 0,
    ghost: false,     /* booster: pass through walls */
    shield: false,    /* booster: one free hit */
  };
}

function snakeHead(snake) { return snake.body[0]; }
function snakeTail(snake) { return snake.body[snake.body.length - 1]; }
function snakeLength(snake) { return snake.body.length; }

/* Queue a direction change (blocked if it would reverse into own neck) */
function snakeSetDir(snake, newDir) {
  if (!snake.alive) return;
  if (dirOpposite(snake.dir, newDir)) return;
  snake.nextDir = newDir;
}

/* Advance snake by one tick.
 * Returns one of: "ok" | "ate-apple" | "reached-exit" | "dead-wall" | "dead-self"
 */
function snakeTick(snake, grid, apples, exitPos, opts) {
  opts = opts || {};
  if (!snake.alive) return "dead-self";

  snake.dir = snake.nextDir;

  var head = snakeHead(snake);
  var nx = head.x + snake.dir.x;
  var ny = head.y + snake.dir.y;

  /* Bounds / wall check (unless ghost) */
  var w = grid[0].length, h = grid.length;
  var outOfBounds = (nx < 0 || nx >= w || ny < 0 || ny >= h);
  var hitWall = outOfBounds || grid[ny][nx] === MAZE_WALL;

  if (hitWall && !snake.ghost) {
    if (snake.shield) {
      snake.shield = false;
      /* Bounce back one step by reversing dir (stay in place) */
      return "shield-save";
    }
    snake.alive = false;
    return "dead-wall";
  }

  /* If ghost & out of bounds, wrap */
  if (outOfBounds && snake.ghost) {
    nx = (nx + w) % w;
    ny = (ny + h) % h;
  }

  /* Self-collision — check against body except tail (tail will move) */
  var willGrow = snake.grow > 0 || (grid[ny] && grid[ny][nx] === MAZE_EXIT) || appleAt(apples, nx, ny) !== -1;
  var checkUntil = willGrow ? snake.body.length : snake.body.length - 1;
  for (var i = 0; i < checkUntil; i++) {
    if (snake.body[i].x === nx && snake.body[i].y === ny) {
      if (snake.shield) {
        snake.shield = false;
        return "shield-save";
      }
      snake.alive = false;
      return "dead-self";
    }
  }

  /* Move */
  snake.body.unshift({ x: nx, y: ny });
  snake.distance++;

  /* Ate apple? */
  var appleIdx = appleAt(apples, nx, ny);
  if (appleIdx !== -1) {
    apples.splice(appleIdx, 1);
    snake.grow += 1;
    snake.totalApples++;
  }

  /* Reached exit? */
  if (grid[ny] && grid[ny][nx] === MAZE_EXIT) {
    /* Don't pop, they "enter" the exit */
    return "reached-exit";
  }

  if (snake.grow > 0) {
    snake.grow--;
  } else {
    snake.body.pop();
  }

  if (appleIdx !== -1) return "ate-apple";
  return "ok";
}

/* Spawn apples in open cells, avoiding snake body */
function spawnApples(grid, snake, count, avoidPositions) {
  avoidPositions = avoidPositions || [];
  var apples = [];
  var cells = mazeOpenCells(grid);
  /* Filter out snake body + exit + other avoid positions */
  var occupied = {};
  snake.body.forEach(function(p) { occupied[p.x + "," + p.y] = true; });
  avoidPositions.forEach(function(p) { occupied[p.x + "," + p.y] = true; });
  /* Also reserve exit if present */
  for (var y = 0; y < grid.length; y++)
    for (var x = 0; x < grid[0].length; x++)
      if (grid[y][x] === MAZE_EXIT) occupied[x + "," + y] = true;

  var available = cells.filter(function(c) {
    return !occupied[c[0] + "," + c[1]];
  });

  /* Shuffle */
  for (var i = available.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = available[i]; available[i] = available[j]; available[j] = tmp;
  }

  for (var k = 0; k < count && k < available.length; k++) {
    apples.push({ x: available[k][0], y: available[k][1] });
  }
  return apples;
}

function appleAt(apples, x, y) {
  for (var i = 0; i < apples.length; i++)
    if (apples[i].x === x && apples[i].y === y) return i;
  return -1;
}

/* Magnet booster: pulls nearest apple 1 step toward snake each tick while active */
function applyMagnet(apples, snake, grid, range) {
  range = range || 4;
  var head = snakeHead(snake);
  for (var i = 0; i < apples.length; i++) {
    var a = apples[i];
    var dx = head.x - a.x, dy = head.y - a.y;
    var dist = Math.abs(dx) + Math.abs(dy);
    if (dist <= range && dist > 1) {
      /* Step apple toward snake, prefer axis with greater delta */
      var stepX = 0, stepY = 0;
      if (Math.abs(dx) >= Math.abs(dy)) stepX = Math.sign(dx);
      else stepY = Math.sign(dy);
      var tx = a.x + stepX, ty = a.y + stepY;
      if (mazeIsWalkable(grid, tx, ty) && appleAt(apples, tx, ty) === -1) {
        a.x = tx; a.y = ty;
      }
    }
  }
}


/* ══════ js/boosters.js ══════ */
/* Snake in the Labyrinth — Boosters System
 * Active effects on snake, cooldowns, visual indicators.
 */

function boostersInitState() {
  return {
    active: {},           /* {boosterId: {endsAt: timestamp}} */
    inventory: {          /* count owned of each */
      slowmo: 2, ghost: 1, magnet: 2, shield: 1, bomb: 1, double: 1,
    },
    doubleXP: false,
  };
}

function boosterActivate(state, snake, id, now) {
  now = now || Date.now();
  var cfg = SL_BOOSTERS[id];
  if (!cfg) return false;
  if ((state.inventory[id] || 0) <= 0) return false;
  state.inventory[id]--;

  switch (id) {
    case "slowmo":
      state.active.slowmo = { endsAt: now + cfg.duration };
      break;
    case "ghost":
      state.active.ghost = { endsAt: now + cfg.duration };
      snake.ghost = true;
      break;
    case "magnet":
      state.active.magnet = { endsAt: now + cfg.duration };
      break;
    case "shield":
      state.active.shield = { endsAt: now + 999999 };
      snake.shield = true;
      break;
    case "bomb":
      state.active.bomb = { endsAt: now + cfg.duration, triggered: false };
      break;
    case "double":
      state.active.double = { endsAt: now + cfg.duration };
      state.doubleXP = true;
      break;
  }
  return true;
}

/* Tick — check expiration, clean up */
function boostersTick(state, snake, grid, now) {
  now = now || Date.now();
  for (var id in state.active) {
    if (state.active[id].endsAt < now) {
      delete state.active[id];
      if (id === "ghost") snake.ghost = false;
      if (id === "shield") snake.shield = false;
      if (id === "double") state.doubleXP = false;
    }
  }
  /* Shield is consumed on impact, not time — keep while snake.shield true */
  if (state.active.shield && !snake.shield) delete state.active.shield;
}

function boosterIsActive(state, id) {
  return !!state.active[id];
}

function boosterRemainingMs(state, id, now) {
  if (!state.active[id]) return 0;
  return Math.max(0, state.active[id].endsAt - (now || Date.now()));
}

/* Speed multiplier applied to tick interval (slowmo slows ticks) */
function boosterSpeedFactor(state) {
  if (boosterIsActive(state, "slowmo")) return 1.8; /* ticks 80% slower */
  return 1.0;
}

/* Detonate bomb — remove walls in 2-cell radius around head */
function boosterDetonateBomb(state, snake, grid) {
  if (!state.active.bomb || state.active.bomb.triggered) return [];
  state.active.bomb.triggered = true;
  var head = snakeHead(snake);
  var removed = [];
  var radius = 2;
  for (var dy = -radius; dy <= radius; dy++) {
    for (var dx = -radius; dx <= radius; dx++) {
      var x = head.x + dx, y = head.y + dy;
      if (y < 1 || y >= grid.length - 1 || x < 1 || x >= grid[0].length - 1) continue;
      if (grid[y][x] === MAZE_WALL) {
        grid[y][x] = MAZE_PATH;
        removed.push({ x: x, y: y });
      }
    }
  }
  return removed;
}

/* Grant a random booster (used as reward) */
function boosterGrantRandom(state) {
  var keys = Object.keys(SL_BOOSTERS);
  var pick = keys[Math.floor(Math.random() * keys.length)];
  state.inventory[pick] = (state.inventory[pick] || 0) + 1;
  return pick;
}


/* ══════ js/skins.js ══════ */
/* Snake in the Labyrinth — Skins System */

function skinsLoad() {
  try {
    var owned = JSON.parse(localStorage.getItem(SL_KEYS.ownedSkins) || "[]");
    if (!Array.isArray(owned)) owned = [];
    if (owned.indexOf("classic") === -1) owned.push("classic");
    return owned;
  } catch (e) {
    return ["classic"];
  }
}

function skinsSave(owned) {
  localStorage.setItem(SL_KEYS.ownedSkins, JSON.stringify(owned));
}

function skinsGetActive() {
  return localStorage.getItem(SL_KEYS.activeSkin) || "classic";
}

function skinsSetActive(id) {
  localStorage.setItem(SL_KEYS.activeSkin, id);
}

function skinsFind(id) {
  for (var i = 0; i < SL_SKINS.length; i++)
    if (SL_SKINS[i].id === id) return SL_SKINS[i];
  return SL_SKINS[0];
}

function skinsCanUnlock(skin, coins, playerLevel) {
  if (skin.type === "free") return true;
  if (skin.type === "coins") return coins >= skin.unlock;
  if (skin.type === "level") return playerLevel >= skin.unlock;
  return false;
}

function skinsUnlock(id, coins, playerLevel) {
  var skin = skinsFind(id);
  if (!skinsCanUnlock(skin, coins, playerLevel)) {
    return { ok: false, reason: skin.type === "coins" ? "needCoins" : "needLevel" };
  }
  var owned = skinsLoad();
  if (owned.indexOf(id) === -1) {
    owned.push(id);
    skinsSave(owned);
  }
  if (skin.type === "coins") {
    coins -= skin.unlock;
    localStorage.setItem(SL_KEYS.coins, String(coins));
  }
  return { ok: true, newCoins: coins };
}

/* Returns {head,body} color for rendering. Handles "rainbow" dynamic. */
function skinsColors(id, t) {
  var skin = skinsFind(id);
  if (skin.head === "rainbow") {
    var hue1 = (t * 0.1) % 360;
    var hue2 = (t * 0.1 + 60) % 360;
    return {
      head: "hsl(" + hue1 + ", 95%, 60%)",
      body: "hsl(" + hue2 + ", 85%, 50%)",
    };
  }
  return { head: skin.head, body: skin.body };
}


/* ══════ js/leaderboard.js ══════ */
/* Snake in the Labyrinth — Firebase Leaderboard (offline-safe stub + real impl) */

var SL_FB = null;
var SL_FB_READY = false;

function lbInit() {
  /* Firebase loaded via CDN in index.html */
  if (typeof firebase === "undefined") {
    console.warn("[Snake] Firebase not loaded — leaderboard offline");
    return;
  }
  try {
    var cfg = {
      apiKey: "AIzaSyBvR8xLOwn1kYxSnake_demoReplaceMe",
      authDomain: "snake-labyrinth.firebaseapp.com",
      databaseURL: "https://snake-labyrinth-default-rtdb.firebaseio.com",
      projectId: "snake-labyrinth",
      storageBucket: "snake-labyrinth.appspot.com",
      messagingSenderId: "000000000000",
      appId: "1:000000000000:web:000000000000",
    };
    /* Check if already initialized to avoid double init */
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    SL_FB = firebase.database();
    SL_FB_READY = true;
  } catch (e) {
    console.warn("[Snake] Firebase init failed", e);
    SL_FB_READY = false;
  }
}

function lbSubmitScore(mode, score, name, extra) {
  extra = extra || {};
  /* Local cache always */
  var localKey = "sl_local_lb_" + mode;
  var local = [];
  try { local = JSON.parse(localStorage.getItem(localKey) || "[]"); } catch (e) {}
  local.push({
    name: name || "Anonymous",
    score: score,
    at: Date.now(),
    extra: extra,
  });
  local.sort(function(a, b) { return b.score - a.score; });
  if (local.length > 100) local = local.slice(0, 100);
  localStorage.setItem(localKey, JSON.stringify(local));

  /* Remote */
  if (!SL_FB_READY) return Promise.resolve({ ok: true, remote: false });
  try {
    var ref = SL_FB.ref("leaderboard/" + mode).push();
    return ref.set({
      name: (name || "Anonymous").substring(0, 18),
      score: score,
      at: firebase.database.ServerValue.TIMESTAMP,
      extra: extra,
    }).then(function() {
      return { ok: true, remote: true };
    }).catch(function() {
      return { ok: true, remote: false };
    });
  } catch (e) {
    return Promise.resolve({ ok: true, remote: false });
  }
}

function lbFetchTop(mode, limit) {
  limit = limit || 20;
  if (!SL_FB_READY) {
    /* Local fallback */
    var local = [];
    try { local = JSON.parse(localStorage.getItem("sl_local_lb_" + mode) || "[]"); } catch (e) {}
    return Promise.resolve(local.slice(0, limit).map(function(e, i) {
      return { rank: i + 1, name: e.name, score: e.score, at: e.at };
    }));
  }
  return SL_FB.ref("leaderboard/" + mode).orderByChild("score").limitToLast(limit).once("value").then(function(snap) {
    var list = [];
    snap.forEach(function(child) {
      var v = child.val();
      list.push({ name: v.name, score: v.score, at: v.at });
    });
    list.sort(function(a, b) { return b.score - a.score; });
    return list.map(function(e, i) { return { rank: i + 1, name: e.name, score: e.score, at: e.at }; });
  }).catch(function() { return []; });
}

function lbGetPlayerName() {
  return localStorage.getItem(SL_KEYS.playerName) || "";
}

function lbSetPlayerName(name) {
  localStorage.setItem(SL_KEYS.playerName, name.substring(0, 18));
}


/* ══════ js/audio.js ══════ */
/* Snake in the Labyrinth — Audio (Web Audio API, procedural SFX) */

var SL_AUDIO = {
  ctx: null,
  enabled: true,
  musicEnabled: true,
  musicOsc: null,
  musicGain: null,
  musicStep: 0,
  musicTimer: null,
};

function audioEnsure() {
  if (!SL_AUDIO.ctx) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      SL_AUDIO.ctx = new Ctx();
    } catch (e) { return null; }
  }
  return SL_AUDIO.ctx;
}

function audioBeep(freq, duration, type, vol) {
  if (!SL_AUDIO.enabled) return;
  var ctx = audioEnsure(); if (!ctx) return;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  osc.type = type || "square";
  osc.frequency.value = freq;
  gain.gain.value = 0.0001;
  osc.connect(gain);
  gain.connect(ctx.destination);
  var now = ctx.currentTime;
  var v = vol != null ? vol : 0.15;
  gain.gain.exponentialRampToValueAtTime(v, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function sfxApple()     { audioBeep(880, 0.08, "triangle", 0.18); setTimeout(function(){ audioBeep(1320, 0.08, "triangle", 0.15); }, 40); }
function sfxExit()      { audioBeep(660, 0.1, "sine", 0.2); setTimeout(function(){ audioBeep(880, 0.12, "sine", 0.18); }, 80); setTimeout(function(){ audioBeep(1100, 0.18, "sine", 0.2); }, 160); }
function sfxDeath()     { audioBeep(220, 0.3, "sawtooth", 0.22); setTimeout(function(){ audioBeep(110, 0.35, "sawtooth", 0.2); }, 100); }
function sfxLevelUp()   { audioBeep(523, 0.08, "square", 0.18); setTimeout(function(){ audioBeep(659, 0.08, "square", 0.18); }, 70); setTimeout(function(){ audioBeep(784, 0.08, "square", 0.18); }, 140); setTimeout(function(){ audioBeep(1046, 0.15, "square", 0.2); }, 210); }
function sfxBooster()   { audioBeep(440, 0.05, "sine", 0.15); setTimeout(function(){ audioBeep(880, 0.1, "sine", 0.18); }, 30); }
function sfxShield()    { audioBeep(300, 0.15, "triangle", 0.25); }
function sfxTap()       { audioBeep(600, 0.03, "sine", 0.1); }
function sfxCoin()      { audioBeep(988, 0.05, "square", 0.12); setTimeout(function(){ audioBeep(1319, 0.08, "square", 0.14); }, 40); }

function musicStart() {
  if (!SL_AUDIO.musicEnabled) return;
  var ctx = audioEnsure(); if (!ctx) return;
  /* Simple looping bassline (cyberpunk vibe) */
  var notes = [
    130.81, 130.81, 155.56, 174.61,   /* C Eb F */
    130.81, 130.81, 155.56, 98.00,    /* back to low G */
    116.54, 116.54, 138.59, 155.56,   /* Bb Db Eb */
    116.54, 98.00, 87.31, 98.00,      /* G F# G F G */
  ];
  musicStop();
  SL_AUDIO.musicStep = 0;
  SL_AUDIO.musicTimer = setInterval(function() {
    if (!SL_AUDIO.musicEnabled) { musicStop(); return; }
    var n = notes[SL_AUDIO.musicStep % notes.length];
    audioBeep(n, 0.22, "sawtooth", 0.06);
    audioBeep(n * 2, 0.12, "square", 0.025);
    SL_AUDIO.musicStep++;
  }, 260);
}

function musicStop() {
  if (SL_AUDIO.musicTimer) {
    clearInterval(SL_AUDIO.musicTimer);
    SL_AUDIO.musicTimer = null;
  }
}

function audioSetEnabled(on) {
  SL_AUDIO.enabled = !!on;
  var s = audioLoadSettings();
  s.sound = on;
  audioSaveSettings(s);
}

function audioSetMusicEnabled(on) {
  SL_AUDIO.musicEnabled = !!on;
  if (!on) musicStop();
  var s = audioLoadSettings();
  s.music = on;
  audioSaveSettings(s);
}

function audioLoadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SL_KEYS.settings) || "{}");
  } catch (e) { return {}; }
}

function audioSaveSettings(s) {
  localStorage.setItem(SL_KEYS.settings, JSON.stringify(s));
}

function audioInit() {
  var s = audioLoadSettings();
  SL_AUDIO.enabled = s.sound !== false;
  SL_AUDIO.musicEnabled = s.music !== false;
}

function haptic(ms) {
  var s = audioLoadSettings();
  if (s.vibration === false) return;
  if (navigator.vibrate) navigator.vibrate(ms || 10);
}


/* ══════ js/game.js ══════ */
/* Snake in the Labyrinth — Game State & Loop
 * Orchestrates mode, snake, maze, apples, boosters, scoring.
 */

function gameCreate(mode, opts) {
  opts = opts || {};
  var state = {
    mode: mode,
    level: 1,
    score: 0,
    xpGained: 0,
    coinsGained: 0,
    startedAt: Date.now(),
    elapsedMs: 0,
    status: "playing",    /* playing | paused | gameover | victory */
    lastTickAt: 0,
    tickInterval: SL_TICK_BASE,
    grid: null,
    snake: null,
    apples: [],
    exitPos: null,
    targetApples: 0,
    applesLeft: 0,
    boosters: boostersInitState(),
    effects: [],           /* particle / flash effects */
    survivalStartWalls: false,
    enemies: [],
    traps: [],
    /* session totals */
    sessionTotalApples: 0,
  };
  gameSetupLevel(state, 1);
  return state;
}

/* Build a fresh level (apples placed, snake reset at start pos) */
function gameSetupLevel(state, level) {
  var dims = mazeDimsForLevel(level);
  var grid;
  if (state.mode === SL_MODE.QUEST) {
    /* Passages scale with level: open at start, tighter at higher levels */
    var passages = Math.max(0.15, 0.35 - (level - 1) * 0.02);
    grid = mazeGenerate(dims.w, dims.h, { extraPassages: passages });
  } else {
    /* Survival — very open area, fewer walls */
    grid = mazeGenerate(dims.w, dims.h, { extraPassages: 0.45 });
  }
  state.grid = grid;

  /* Place snake. Carve a clear 5x5 spawn arena so snake has breathing room. */
  var placement = findSafeStart(grid);
  carveArena(grid, placement.x, placement.y, 3);
  /* Also carve a long corridor in chosen direction for smooth start */
  var ccx = placement.x, ccy = placement.y;
  for (var cc = 0; cc < 6; cc++) {
    if (ccx >= 1 && ccx < grid[0].length - 1 && ccy >= 1 && ccy < grid.length - 1) {
      if (grid[ccy][ccx] === MAZE_WALL) grid[ccy][ccx] = MAZE_PATH;
    }
    ccx += placement.dir.x; ccy += placement.dir.y;
  }
  state.snake = snakeCreate(placement.x, placement.y, 2);
  state.snake.dir = placement.dir;
  state.snake.nextDir = placement.dir;

  if (state.mode === SL_MODE.QUEST) {
    /* Place exit far from start */
    state.exitPos = mazePlaceExit(grid, placement.x, placement.y);
    /* Target apples for this level */
    state.targetApples = SL_QUEST.basePomes + (level - 1) * SL_QUEST.pomesPerLvl;
    state.apples = spawnApples(grid, state.snake, Math.min(state.targetApples, 4), [state.exitPos ? { x: state.exitPos[0], y: state.exitPos[1] } : null]);
    state.applesLeft = state.targetApples;
  } else {
    /* Survival — several apples at once, no exit */
    state.exitPos = null;
    state.targetApples = 0;
    state.apples = spawnApples(grid, state.snake, 5);
    state.applesLeft = 0;
  }

  state.level = level;
  state.tickInterval = Math.max(SL_TICK_MIN, SL_TICK_BASE - (level - 1) * SL_TICK_STEP);
  state.status = "playing";
  state.enemies = [];
  state.traps = [];
}

function gameTick(state, now) {
  if (state.status !== "playing") return;
  now = now || Date.now();
  state.elapsedMs = now - state.startedAt;

  /* Apply speed factor from boosters */
  var effectiveInterval = state.tickInterval * boosterSpeedFactor(state.boosters);
  if (now - state.lastTickAt < effectiveInterval) return;
  state.lastTickAt = now;

  /* Magnet effect */
  if (boosterIsActive(state.boosters, "magnet")) {
    applyMagnet(state.apples, state.snake, state.grid, 4);
  }

  /* Tick snake */
  var result = snakeTick(state.snake, state.grid, state.apples, state.exitPos, {});
  boostersTick(state.boosters, state.snake, state.grid, now);

  if (result === "ate-apple") {
    state.sessionTotalApples++;
    var basePts = 10;
    if (state.boosters.doubleXP) basePts *= 2;
    state.score += basePts;
    state.xpGained += SL_QUEST.xpPerApple;
    state.coinsGained += SL_COINS.apple;

    sfxApple();
    haptic(10);

    gamePushEffect(state, { type: "pop", x: state.apples.length > 0 ? null : null, at: now });

    if (state.mode === SL_MODE.QUEST) {
      state.applesLeft = Math.max(0, state.applesLeft - 1);
      /* Spawn next apple if target not met and fewer than 3 visible */
      if (state.applesLeft > 0 && state.apples.length < 3) {
        var extra = spawnApples(state.grid, state.snake, 1, [state.exitPos ? { x: state.exitPos[0], y: state.exitPos[1] } : null]);
        state.apples = state.apples.concat(extra);
      }
    } else {
      /* Survival — always keep 5 apples on the board */
      while (state.apples.length < 5) {
        var e = spawnApples(state.grid, state.snake, 1);
        if (e.length === 0) break;
        state.apples = state.apples.concat(e);
      }
    }
  } else if (result === "reached-exit") {
    /* Quest mode — either win level or require more apples */
    if (state.mode === SL_MODE.QUEST && state.applesLeft === 0) {
      state.status = "victory";
      state.score += state.level * 50;
      state.xpGained += SL_QUEST.xpPerLevel;
      state.coinsGained += SL_COINS.levelBonus;
      sfxExit();
      haptic(30);
    } else {
      /* Not enough apples, bounce back */
      state.snake.body.shift();
    }
  } else if (result === "shield-save") {
    sfxShield();
    haptic(20);
    /* stay in place — revert the moved head */
    if (state.snake.body.length > 1) state.snake.body.shift();
  } else if (result === "dead-wall" || result === "dead-self") {
    state.status = "gameover";
    sfxDeath();
    haptic(50);
  }

  /* Survival scoring */
  if (state.status === "playing" && state.mode === SL_MODE.SURVIVAL) {
    /* +1 point per second */
    if (Math.floor(state.elapsedMs / 1000) > Math.floor((state.elapsedMs - effectiveInterval) / 1000)) {
      state.score += 1;
      state.xpGained += SL_SURV.xpPerSec;
      state.coinsGained += SL_COINS.survivalSec;
    }
  }
}

/* Called when player taps "Next Level" on victory overlay */
function gameAdvanceLevel(state) {
  gameSetupLevel(state, state.level + 1);
  state.status = "playing";
  state.startedAt = Date.now();
}

function gamePushEffect(state, fx) {
  state.effects.push(fx);
  if (state.effects.length > 40) state.effects.shift();
}

function gamePause(state) {
  if (state.status === "playing") state.status = "paused";
}
function gameResume(state) {
  if (state.status === "paused") {
    state.status = "playing";
    state.lastTickAt = Date.now();
  }
}

/* Carve an open rectangle around (cx, cy) with radius r.
 * Leaves outer wall border intact. Used to create spawn arena. */
function carveArena(grid, cx, cy, r) {
  var w = grid[0].length, h = grid.length;
  for (var dy = -r; dy <= r; dy++) {
    for (var dx = -r; dx <= r; dx++) {
      var x = cx + dx, y = cy + dy;
      if (x >= 1 && x < w - 1 && y >= 1 && y < h - 1) {
        if (grid[y][x] === MAZE_WALL) grid[y][x] = MAZE_PATH;
      }
    }
  }
}

/* Find a safe starting position + direction with most room ahead */
function findSafeStart(grid) {
  var w = grid[0].length, h = grid.length;
  /* Try center of maze first, then fall back to any open cell */
  var candidates = [
    [Math.floor(w / 2), Math.floor(h / 2)],
    [1, 1],
    [w - 2, 1],
    [1, h - 2],
  ];
  /* Find first open candidate */
  var chosen = null;
  for (var i = 0; i < candidates.length; i++) {
    var c = candidates[i];
    if (grid[c[1]] && grid[c[1]][c[0]] !== undefined && grid[c[1]][c[0]] !== MAZE_WALL) {
      chosen = c; break;
    }
  }
  if (!chosen) {
    /* Any open cell */
    for (var y = 1; y < h - 1; y++)
      for (var x = 1; x < w - 1; x++)
        if (grid[y][x] !== MAZE_WALL) { chosen = [x, y]; break; }
    if (!chosen) chosen = [1, 1];
  }
  /* Pick best direction — one with most consecutive open cells ahead */
  var dirs = [DIR.RIGHT, DIR.DOWN, DIR.LEFT, DIR.UP];
  var best = { dir: DIR.RIGHT, count: -1 };
  for (var di = 0; di < 4; di++) {
    var d = dirs[di];
    var count = 0;
    var tx = chosen[0] + d.x, ty = chosen[1] + d.y;
    while (tx > 0 && tx < w - 1 && ty > 0 && ty < h - 1 && grid[ty][tx] !== MAZE_WALL && count < 8) {
      count++;
      tx += d.x; ty += d.y;
    }
    if (count > best.count) best = { dir: d, count: count };
  }
  return { x: chosen[0], y: chosen[1], dir: best.dir };
}

/* On game end — persist xp, coins, record */
function gameCommitResults(state) {
  var oldCoins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  var oldXP = parseInt(localStorage.getItem(SL_KEYS.totalXP) || "0", 10);
  var oldLvl = parseInt(localStorage.getItem(SL_KEYS.totalLevel) || "1", 10);

  var newCoins = oldCoins + state.coinsGained;
  var newXP = oldXP + state.xpGained;
  /* Level up: every 500 xp = 1 level */
  var newLvl = Math.max(1, Math.floor(newXP / 500) + 1);
  var leveled = newLvl > oldLvl;

  localStorage.setItem(SL_KEYS.coins, String(newCoins));
  localStorage.setItem(SL_KEYS.totalXP, String(newXP));
  localStorage.setItem(SL_KEYS.totalLevel, String(newLvl));

  /* Best record */
  var record = false;
  if (state.mode === SL_MODE.QUEST) {
    var bestQ = parseInt(localStorage.getItem(SL_KEYS.bestQuest) || "0", 10);
    if (state.level > bestQ) {
      localStorage.setItem(SL_KEYS.bestQuest, String(state.level));
      record = true;
    }
  } else {
    var bestS = parseInt(localStorage.getItem(SL_KEYS.bestSurv) || "0", 10);
    var sec = Math.floor(state.elapsedMs / 1000);
    if (sec > bestS) {
      localStorage.setItem(SL_KEYS.bestSurv, String(sec));
      record = true;
    }
  }

  return {
    newCoins: newCoins,
    newXP: newXP,
    newLevel: newLvl,
    leveled: leveled,
    newRecord: record,
  };
}


/* ══════ js/components.js ══════ */
/* Snake in the Labyrinth — Shared React Components */

/* ═══ LOGO ═══ */
function SlLogo(props) {
  var size = props.size || 80;
  return React.createElement("svg", {
    width: size, height: size, viewBox: "0 0 100 100", fill: "none",
    style: { filter: "drop-shadow(0 0 10px " + SL.cyanGlow + ")" },
  },
    /* Labyrinth frame */
    React.createElement("rect", { x: 8, y: 8, width: 84, height: 84, rx: 14, fill: SL.bg2, stroke: SL.cyan, "stroke-width": 2, opacity: 0.7 }),
    React.createElement("rect", { x: 14, y: 14, width: 72, height: 72, rx: 10, fill: "none", stroke: SL.cyan, "stroke-width": 1, opacity: 0.3 }),
    /* Inner maze lines */
    React.createElement("path", {
      d: "M 24 24 L 24 50 L 40 50 L 40 32 L 60 32 L 60 50 L 76 50 L 76 24 M 24 60 L 40 60 L 40 76 L 60 76 L 60 60 L 76 60",
      stroke: SL.cyan, "stroke-width": 2, fill: "none", opacity: 0.55, "stroke-linecap": "round",
    }),
    /* Snake (S shape) */
    React.createElement("path", {
      d: "M 30 42 Q 30 36 36 36 Q 42 36 42 42 Q 42 48 48 48 Q 54 48 54 54 Q 54 60 60 60 Q 66 60 66 54",
      stroke: SL.magenta, "stroke-width": 5, fill: "none", "stroke-linecap": "round",
      style: { filter: "drop-shadow(0 0 4px " + SL.magentaGlow + ")" },
    }),
    /* Snake head dot */
    React.createElement("circle", { cx: 66, cy: 54, r: 3.5, fill: SL.white }),
    React.createElement("circle", { cx: 66, cy: 54, r: 1.5, fill: SL.bg }),
    /* Apple */
    React.createElement("circle", { cx: 30, cy: 42, r: 3, fill: SL.yellow, style: { filter: "drop-shadow(0 0 4px " + SL.yellowGlow + ")" } })
  );
}

/* ═══ ICON SYSTEM ═══ */
const Sli = {
  play: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"currentColor"},React.createElement("path",{d:"M8 5v14l11-7z"})),
  pause: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"currentColor"},React.createElement("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})),
  back: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M19 12H5M12 19l-7-7 7-7"})),
  settings: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("circle",{cx:12,cy:12,r:3}),React.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"})),
  trophy: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0012 0V2z"})),
  shop: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17M17 17a2 2 0 110 4 2 2 0 010-4zM9 19a2 2 0 110 4 2 2 0 010-4z"})),
  close: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M18 6L6 18M6 6l12 12"})),
  retry: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M22.36 14A9 9 0 017.5 17.36L3 14"})),
  chevR: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M9 18l6-6-6-6"})),
  volumeOn: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"})),
  volumeOff: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"})),
  coin: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2},React.createElement("circle",{cx:12,cy:12,r:9}),React.createElement("path",{d:"M12 7v10M9 10h5a2 2 0 110 4h-5"})),
};

/* ═══ NEON BUTTON ═══ */
function SlBtn(props) {
  var variant = props.variant || "primary";
  var size = props.size || "md";
  var color = props.color || "cyan";
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  var accent = SL[color] || SL.cyan;

  var base = {
    fontFamily: "'Rajdhani','Inter',sans-serif",
    fontWeight: 700,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "all 0.18s ease",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8,
    border: "1.5px solid " + accent,
    borderRadius: 10,
    position: "relative",
    overflow: "hidden",
    userSelect: "none",
  };
  var sizes = {
    sm: { padding: "8px 14px", fontSize: 12 },
    md: { padding: "12px 22px", fontSize: 14 },
    lg: { padding: "16px 30px", fontSize: 16 },
  };
  var variants = {
    primary: {
      background: "linear-gradient(135deg, " + accent + "22, " + accent + "08)",
      color: accent,
      boxShadow: "0 0 18px " + glow + ", inset 0 0 18px " + glow,
    },
    ghost: {
      background: "transparent",
      color: accent,
    },
    solid: {
      background: accent,
      color: SL.bg,
      boxShadow: "0 0 22px " + glow,
    },
  };
  var style = Object.assign({}, base, sizes[size], variants[variant], props.style || {});
  return React.createElement("button", {
    style: style,
    onClick: function(e) {
      if (props.disabled) return;
      if (audioEnsure) { try { sfxTap(); } catch(_){} }
      if (props.onClick) props.onClick(e);
    },
    disabled: props.disabled,
  }, props.children);
}

/* ═══ PANEL (surface box with neon border) ═══ */
function SlPanel(props) {
  var color = props.color || "cyan";
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  var accent = SL[color] || SL.cyan;
  return React.createElement("div", {
    style: Object.assign({
      background: "linear-gradient(180deg, " + SL.surface + ", " + SL.surface2 + ")",
      border: "1px solid " + SL.line,
      borderLeft: "3px solid " + accent,
      borderRadius: 14,
      padding: 16,
      boxShadow: "0 0 20px " + glow + ", inset 0 1px 0 rgba(255,255,255,0.03)",
    }, props.style || {})
  }, props.children);
}

/* ═══ COIN DISPLAY ═══ */
function SlCoins(props) {
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  return React.createElement("div", {
    style: { display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: SL.yellowSoft, border: "1px solid " + SL.yellow, borderRadius: 100, color: SL.yellow, fontFamily: "'Rajdhani','Inter',sans-serif", fontWeight: 700, fontSize: 13, boxShadow: "0 0 10px " + SL.yellowGlow },
  },
    React.createElement("span", { style: { fontSize: 14 } }, "💰"),
    slFmtNum(coins)
  );
}

/* ═══ TOAST (floating notification) ═══ */
var _slToastTimer = null;
function slToast(msg, color) {
  color = color || "cyan";
  var el = document.getElementById("sl-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "sl-toast";
    document.body.appendChild(el);
  }
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  el.textContent = msg;
  el.style.cssText =
    "position:fixed;top:30%;left:50%;transform:translateX(-50%) translateY(0);z-index:9999;" +
    "background:" + SL.surface + ";color:" + accent + ";" +
    "border:1px solid " + accent + ";border-radius:12px;padding:14px 22px;" +
    "font:700 14px 'Rajdhani','Inter',sans-serif;letter-spacing:0.05em;text-transform:uppercase;" +
    "box-shadow:0 0 24px " + glow + ";opacity:1;transition:opacity .3s,transform .3s;";
  if (_slToastTimer) clearTimeout(_slToastTimer);
  _slToastTimer = setTimeout(function() {
    if (el) { el.style.opacity = "0"; el.style.transform = "translateX(-50%) translateY(-20px)"; }
  }, 2200);
}


/* ══════ js/canvas.js ══════ */
/* Snake in the Labyrinth — Canvas Renderer
 * Pure 2D canvas, neon glow via shadowBlur.
 */

function SnakeCanvas(props) {
  var useRef = React.useRef;
  var useEffect = React.useEffect;
  var canvasRef = useRef(null);
  var state = props.state;

  useEffect(function() {
    var canvas = canvasRef.current;
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var raf = 0;
    var t0 = performance.now();

    function resize() {
      var w = state.grid[0].length * SL_CELL;
      var h = state.grid.length * SL_CELL;
      var dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function draw() {
      var t = performance.now() - t0;
      var grid = state.grid;
      var snake = state.snake;
      var W = grid[0].length * SL_CELL;
      var H = grid.length * SL_CELL;

      /* Clear with gradient bg */
      var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, SL.bg2);
      bgGrad.addColorStop(1, SL.bg);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      /* Grid dots (subtle) */
      ctx.fillStyle = "rgba(60,80,120,0.08)";
      for (var gy = 0; gy < grid.length; gy++) {
        for (var gx = 0; gx < grid[0].length; gx++) {
          if (grid[gy][gx] === MAZE_PATH) {
            ctx.fillRect(gx * SL_CELL + SL_CELL / 2 - 0.5, gy * SL_CELL + SL_CELL / 2 - 0.5, 1, 1);
          }
        }
      }

      /* Walls */
      ctx.save();
      ctx.shadowBlur = 8;
      ctx.shadowColor = SL.cyan;
      ctx.fillStyle = SL.surface3;
      ctx.strokeStyle = SL.cyan;
      ctx.lineWidth = 1;
      for (var y = 0; y < grid.length; y++) {
        for (var x = 0; x < grid[0].length; x++) {
          if (grid[y][x] === MAZE_WALL) {
            var px = x * SL_CELL, py = y * SL_CELL;
            ctx.fillRect(px, py, SL_CELL, SL_CELL);
            /* Neon edge */
            ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 0.002 + (x + y) * 0.3);
            ctx.strokeRect(px + 0.5, py + 0.5, SL_CELL - 1, SL_CELL - 1);
            ctx.globalAlpha = 1;
          }
        }
      }
      ctx.restore();

      /* Exit tile */
      if (state.exitPos) {
        var ex = state.exitPos[0] * SL_CELL;
        var ey = state.exitPos[1] * SL_CELL;
        ctx.save();
        var pulse = 0.5 + 0.5 * Math.sin(t * 0.005);
        ctx.shadowBlur = 20 + pulse * 10;
        ctx.shadowColor = SL.magenta;
        ctx.fillStyle = SL.magenta;
        ctx.globalAlpha = 0.2 + pulse * 0.3;
        ctx.fillRect(ex, ey, SL_CELL, SL_CELL);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = SL.magenta;
        ctx.lineWidth = 2;
        ctx.strokeRect(ex + 2, ey + 2, SL_CELL - 4, SL_CELL - 4);
        /* Center arrow/portal */
        ctx.fillStyle = SL.white;
        ctx.font = "bold " + (SL_CELL * 0.7) + "px 'Rajdhani',sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("▼", ex + SL_CELL / 2, ey + SL_CELL / 2 + 1);
        ctx.restore();
      }

      /* Apples */
      ctx.save();
      state.apples.forEach(function(a) {
        var ax = a.x * SL_CELL + SL_CELL / 2;
        var ay = a.y * SL_CELL + SL_CELL / 2;
        var r = SL_CELL * 0.35;
        var glow = 0.6 + 0.4 * Math.sin(t * 0.008 + (a.x + a.y) * 0.5);
        ctx.shadowBlur = 12 + glow * 8;
        ctx.shadowColor = SL.yellow;
        var grad = ctx.createRadialGradient(ax - r * 0.3, ay - r * 0.3, 0, ax, ay, r);
        grad.addColorStop(0, "#FFF3A0");
        grad.addColorStop(0.6, SL.yellow);
        grad.addColorStop(1, "#C9A84C");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ax, ay, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      /* Snake */
      if (snake && snake.body.length > 0) {
        var colors = skinsColors(skinsGetActive(), t);
        var isGhost = snake.ghost;
        var isShield = snake.shield;

        ctx.save();
        for (var i = snake.body.length - 1; i >= 0; i--) {
          var seg = snake.body[i];
          var sx = seg.x * SL_CELL + SL_CELL / 2;
          var sy = seg.y * SL_CELL + SL_CELL / 2;
          var isHead = i === 0;
          var r2 = SL_CELL * (isHead ? 0.46 : 0.40);
          var col = isHead ? colors.head : colors.body;

          if (isGhost) ctx.globalAlpha = 0.45 + 0.15 * Math.sin(t * 0.01 + i);
          else ctx.globalAlpha = 1;

          ctx.shadowBlur = isHead ? 14 : 6;
          ctx.shadowColor = col;
          ctx.fillStyle = col;
          ctx.beginPath();
          /* Rounded rect / circle */
          ctx.arc(sx, sy, r2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        /* Head eyes */
        var h = snake.body[0];
        var hx = h.x * SL_CELL + SL_CELL / 2;
        var hy = h.y * SL_CELL + SL_CELL / 2;
        var dx = snake.dir.x, dy = snake.dir.y;
        var ox = dx * 4, oy = dy * 4;
        /* perpendicular offset for eyes */
        var px1 = -dy * 4, py1 = dx * 4;
        ctx.save();
        ctx.fillStyle = SL.white;
        ctx.beginPath(); ctx.arc(hx + ox + px1, hy + oy + py1, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + ox - px1, hy + oy - py1, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = SL.bg;
        ctx.beginPath(); ctx.arc(hx + ox + px1 + dx, hy + oy + py1 + dy, 1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + ox - px1 + dx, hy + oy - py1 + dy, 1, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        /* Shield ring */
        if (isShield) {
          ctx.save();
          ctx.strokeStyle = SL.green;
          ctx.shadowBlur = 16;
          ctx.shadowColor = SL.green;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 0.01);
          ctx.beginPath();
          ctx.arc(hx, hy, SL_CELL * 0.7, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return function() { cancelAnimationFrame(raf); };
  }, [state.grid, state.snake, state.apples, state.exitPos]);

  return React.createElement("canvas", {
    ref: canvasRef,
    style: {
      background: SL.bg,
      borderRadius: 14,
      border: "1px solid " + SL.line2,
      boxShadow: "0 0 30px rgba(0,240,255,0.15), inset 0 0 30px rgba(0,0,0,0.4)",
      display: "block",
      margin: "0 auto",
      touchAction: "none",
    },
  });
}


/* ══════ js/input.js ══════ */
/* Snake in the Labyrinth — Input (touch swipe + keyboard) */

function attachGameInput(target, onDir, opts) {
  opts = opts || {};
  var startX = 0, startY = 0, hasStart = false;
  var MIN_SWIPE = 20;

  function touchStart(e) {
    var t = e.touches ? e.touches[0] : e;
    startX = t.clientX; startY = t.clientY; hasStart = true;
  }
  function touchMove(e) {
    if (!hasStart) return;
    var t = e.touches ? e.touches[0] : e;
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    if (Math.abs(dx) < MIN_SWIPE && Math.abs(dy) < MIN_SWIPE) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      onDir(dx > 0 ? DIR.RIGHT : DIR.LEFT);
    } else {
      onDir(dy > 0 ? DIR.DOWN : DIR.UP);
    }
    hasStart = false;
  }
  function touchEnd() { hasStart = false; }

  function keyDown(e) {
    var k = e.key;
    if (k === "ArrowUp" || k === "w" || k === "W") { onDir(DIR.UP); e.preventDefault(); }
    else if (k === "ArrowDown" || k === "s" || k === "S") { onDir(DIR.DOWN); e.preventDefault(); }
    else if (k === "ArrowLeft" || k === "a" || k === "A") { onDir(DIR.LEFT); e.preventDefault(); }
    else if (k === "ArrowRight" || k === "d" || k === "D") { onDir(DIR.RIGHT); e.preventDefault(); }
    else if (k === "p" || k === "P" || k === "Escape") { if (opts.onPauseToggle) opts.onPauseToggle(); }
  }

  target.addEventListener("touchstart", touchStart, { passive: true });
  target.addEventListener("touchmove", touchMove, { passive: true });
  target.addEventListener("touchend", touchEnd, { passive: true });
  target.addEventListener("mousedown", touchStart);
  target.addEventListener("mousemove", touchMove);
  target.addEventListener("mouseup", touchEnd);
  window.addEventListener("keydown", keyDown);

  return function detach() {
    target.removeEventListener("touchstart", touchStart);
    target.removeEventListener("touchmove", touchMove);
    target.removeEventListener("touchend", touchEnd);
    target.removeEventListener("mousedown", touchStart);
    target.removeEventListener("mousemove", touchMove);
    target.removeEventListener("mouseup", touchEnd);
    window.removeEventListener("keydown", keyDown);
  };
}


/* ══════ js/ui.js ══════ */
/* Snake in the Labyrinth — UI Screens (React) */

/* ═══ HOME SCREEN ═══ */
function HomeScreen(props) {
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  var playerLvl = parseInt(localStorage.getItem(SL_KEYS.totalLevel) || "1", 10);
  var bestQuest = parseInt(localStorage.getItem(SL_KEYS.bestQuest) || "0", 10);
  var bestSurv = parseInt(localStorage.getItem(SL_KEYS.bestSurv) || "0", 10);

  return React.createElement("div", { style: { padding: "24px 20px 120px", maxWidth: 460, margin: "0 auto" } },
    /* Top bar */
    React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 } },
      React.createElement(SlCoins),
      React.createElement("div", { style: { display: "flex", gap: 8 } },
        React.createElement("button", { onClick: props.onLeaderboard, style: btnIconStyle() }, Sli.trophy),
        React.createElement("button", { onClick: props.onShop, style: btnIconStyle() }, Sli.shop),
        React.createElement("button", { onClick: props.onSettings, style: btnIconStyle() }, Sli.settings)
      )
    ),

    /* Hero logo */
    React.createElement("div", { style: { textAlign: "center", margin: "36px 0 18px" } },
      React.createElement(SlLogo, { size: 110 }),
      React.createElement("h1", {
        style: {
          fontFamily: "'Orbitron','Rajdhani',sans-serif", fontWeight: 900,
          fontSize: 36, margin: "18px 0 4px", letterSpacing: "0.12em",
          background: "linear-gradient(135deg, " + SL.cyan + ", " + SL.magenta + ")",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          textShadow: "0 0 30px " + SL.cyanGlow,
        }
      }, "SNAKE"),
      React.createElement("p", {
        style: { color: SL.cyan, fontSize: 12, letterSpacing: "0.4em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", margin: 0 }
      }, "LABYRINTH"),
      React.createElement("p", {
        style: { color: SL.sub, fontSize: 13, fontStyle: "italic", margin: "12px 0 0", fontFamily: "'Rajdhani',sans-serif" }
      }, sl("tagline"))
    ),

    /* Player badge */
    React.createElement(SlPanel, { color: "purple", style: { marginBottom: 20, display: "flex", alignItems: "center", gap: 12 } },
      React.createElement("div", {
        style: {
          width: 48, height: 48, borderRadius: 12,
          background: "linear-gradient(135deg, " + SL.purple + ", " + SL.magenta + ")",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: SL.white, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 18,
          boxShadow: "0 0 12px " + SL.purpleSoft,
        }
      }, playerLvl),
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 10, letterSpacing: "0.15em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } }, sl("playerLevel")),
        React.createElement("div", { style: { color: SL.title, fontSize: 16, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em" } }, "LVL " + playerLvl)
      )
    ),

    /* Mode selector */
    React.createElement("div", { style: { marginBottom: 16, color: SL.muted, fontSize: 11, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", textAlign: "center" } },
      sl("selectMode")
    ),

    /* Quest card */
    React.createElement("div", {
      onClick: function() { if (audioEnsure) try { sfxTap(); } catch(_){} props.onPlay(SL_MODE.QUEST); },
      style: modeCardStyle("cyan"),
    },
      React.createElement("div", { style: { fontSize: 38, marginBottom: 8 } }, "🍎"),
      React.createElement("div", { style: { color: SL.cyan, fontSize: 22, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase" } }, sl("modeQuest")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 13, margin: "6px 0 10px", fontFamily: "'Rajdhani',sans-serif" } }, sl("questDesc")),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        sl("best") + ": " + (bestQuest > 0 ? "LVL " + bestQuest : "—")
      )
    ),

    /* Survival card */
    React.createElement("div", {
      onClick: function() { if (audioEnsure) try { sfxTap(); } catch(_){} props.onPlay(SL_MODE.SURVIVAL); },
      style: modeCardStyle("magenta"),
    },
      React.createElement("div", { style: { fontSize: 38, marginBottom: 8 } }, "⚡"),
      React.createElement("div", { style: { color: SL.magenta, fontSize: 22, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase" } }, sl("modeSurvival")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 13, margin: "6px 0 10px", fontFamily: "'Rajdhani',sans-serif" } }, sl("survivalDesc")),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        sl("best") + ": " + (bestSurv > 0 ? slFmtTime(bestSurv * 1000) : "—")
      )
    )
  );
}

function btnIconStyle() {
  return {
    width: 40, height: 40, borderRadius: 10,
    background: SL.surface2, border: "1px solid " + SL.line,
    color: SL.sub, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
  };
}

function modeCardStyle(color) {
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  return {
    background: "linear-gradient(135deg, " + SL.surface + ", " + SL.surface2 + ")",
    border: "1px solid " + SL.line2,
    borderLeft: "4px solid " + accent,
    borderRadius: 16,
    padding: "22px 20px",
    marginBottom: 14,
    cursor: "pointer",
    transition: "transform 0.15s, box-shadow 0.15s",
    boxShadow: "0 0 22px " + glow + ", inset 0 1px 0 rgba(255,255,255,0.03)",
    textAlign: "left",
  };
}

/* ═══ GAME HUD ═══ */
function GameHUD(props) {
  var state = props.state;
  var mode = state.mode;
  var boosters = state.boosters;
  var applesLeft = state.applesLeft;

  return React.createElement("div", { style: { padding: "10px 14px", display: "flex", flexDirection: "column", gap: 8 } },
    /* Top row: pause, mode, score */
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
      React.createElement("button", { onClick: props.onPause, style: btnIconStyle() }, Sli.pause),
      React.createElement("div", { style: { flex: 1, textAlign: "center" } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } },
          mode === SL_MODE.QUEST ? sl("modeQuest") : sl("modeSurvival")
        ),
        React.createElement("div", {
          style: {
            color: mode === SL_MODE.QUEST ? SL.cyan : SL.magenta,
            fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900,
            textShadow: "0 0 8px " + (mode === SL_MODE.QUEST ? SL.cyanGlow : SL.magentaGlow),
          }
        }, mode === SL_MODE.QUEST ? "LVL " + state.level : slFmtTime(state.elapsedMs))
      ),
      React.createElement("div", { style: { textAlign: "right" } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } }, sl("score")),
        React.createElement("div", { style: { color: SL.yellow, fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900 } }, slFmtNum(state.score))
      )
    ),
    /* Objective bar (Quest mode) */
    mode === SL_MODE.QUEST && React.createElement("div", {
      style: {
        display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
        background: SL.surface, border: "1px solid " + SL.line, borderRadius: 10,
      }
    },
      React.createElement("span", { style: { fontSize: 16 } }, applesLeft > 0 ? "🍎" : "🚪"),
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { color: applesLeft > 0 ? SL.yellow : SL.magenta, fontSize: 12, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em" } },
          applesLeft > 0 ? (sl("collectAll") + " (" + applesLeft + ")") : sl("findExit")
        )
      ),
      React.createElement("div", { style: { color: SL.sub, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        state.snake ? "♦ " + snakeLength(state.snake) : ""
      )
    ),
    /* Active booster indicators */
    React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", minHeight: 32 } },
      Object.keys(boosters.active).map(function(id) {
        var cfg = SL_BOOSTERS[id]; if (!cfg) return null;
        var remaining = boosterRemainingMs(boosters, id);
        var accent = SL[cfg.color] || SL.cyan;
        return React.createElement("div", {
          key: id,
          style: {
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "4px 10px", borderRadius: 100,
            background: SL[cfg.color + "Soft"] || SL.cyanSoft,
            border: "1px solid " + accent,
            color: accent, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700,
            boxShadow: "0 0 8px " + (SL[cfg.color + "Glow"] || SL.cyanGlow),
          }
        },
          cfg.emoji,
          id !== "shield" && Math.ceil(remaining / 1000) + "s"
        );
      })
    ),
    /* Booster launcher bar */
    React.createElement("div", { style: { display: "flex", gap: 6, justifyContent: "center", marginTop: 4 } },
      Object.keys(SL_BOOSTERS).map(function(id) {
        var cfg = SL_BOOSTERS[id];
        var count = boosters.inventory[id] || 0;
        var accent = SL[cfg.color] || SL.cyan;
        var disabled = count <= 0 || boosterIsActive(boosters, id);
        return React.createElement("button", {
          key: id,
          onClick: function() {
            if (disabled) return;
            props.onUseBooster(id);
          },
          style: {
            position: "relative",
            width: 40, height: 40, borderRadius: 10,
            background: SL.surface2,
            border: "1px solid " + (disabled ? SL.line : accent),
            color: disabled ? SL.muted : accent,
            fontSize: 18, cursor: disabled ? "default" : "pointer",
            opacity: disabled ? 0.4 : 1,
            boxShadow: disabled ? "none" : "0 0 8px " + (SL[cfg.color + "Glow"] || SL.cyanGlow),
          }
        },
          cfg.emoji,
          count > 0 && React.createElement("span", {
            style: {
              position: "absolute", top: -4, right: -4,
              background: accent, color: SL.bg,
              fontSize: 9, fontFamily: "'Rajdhani',sans-serif", fontWeight: 900,
              minWidth: 16, height: 16, borderRadius: 100, padding: "0 4px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }
          }, count)
        );
      })
    )
  );
}

/* ═══ PAUSE OVERLAY ═══ */
function PauseOverlay(props) {
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 16 } }, "⏸"),
      React.createElement("h2", { style: overlayTitleStyle("cyan") }, sl("paused")),
      React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12, marginTop: 24 } },
        React.createElement(SlBtn, { onClick: props.onResume, color: "cyan", size: "lg" }, sl("resume")),
        React.createElement(SlBtn, { onClick: props.onQuit, color: "red", variant: "ghost", size: "md" }, sl("quit"))
      )
    )
  );
}

/* ═══ GAME OVER OVERLAY ═══ */
function GameOverOverlay(props) {
  var state = props.state;
  var results = props.results;
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center", maxWidth: 360, padding: "0 20px" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 12 } }, "💀"),
      React.createElement("h2", { style: overlayTitleStyle("red") }, sl("gameOver")),
      results.newRecord && React.createElement("div", {
        style: {
          color: SL.yellow, fontSize: 14, fontFamily: "'Orbitron',sans-serif", fontWeight: 900,
          letterSpacing: "0.2em", marginTop: 8,
          textShadow: "0 0 10px " + SL.yellowGlow,
        }
      }, "✦ " + sl("newRecord") + " ✦"),

      React.createElement("div", { style: { marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } },
        React.createElement(SlPanel, { color: "cyan", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("score")),
          React.createElement("div", { style: statValueStyle(SL.cyan) }, slFmtNum(state.score))
        ),
        React.createElement(SlPanel, { color: "yellow", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("coinsEarned")),
          React.createElement("div", { style: statValueStyle(SL.yellow) }, "+" + slFmtNum(state.coinsGained))
        ),
        React.createElement(SlPanel, { color: "magenta", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, state.mode === SL_MODE.QUEST ? sl("level") : sl("time")),
          React.createElement("div", { style: statValueStyle(SL.magenta) },
            state.mode === SL_MODE.QUEST ? ("LVL " + state.level) : slFmtTime(state.elapsedMs)
          )
        ),
        React.createElement(SlPanel, { color: "green", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("xpEarned")),
          React.createElement("div", { style: statValueStyle(SL.green) }, "+" + slFmtNum(state.xpGained))
        )
      ),

      results.leveled && React.createElement("div", {
        style: {
          marginTop: 18, padding: "10px 18px",
          background: SL.purpleSoft, border: "1px solid " + SL.purple,
          borderRadius: 10, color: SL.purple,
          fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em",
          boxShadow: "0 0 18px " + SL.purpleSoft,
        }
      }, "✧ " + sl("levelUp") + " LVL " + results.newLevel + " ✧"),

      React.createElement("div", { style: { display: "flex", gap: 10, marginTop: 26, justifyContent: "center" } },
        React.createElement(SlBtn, { onClick: props.onRetry, color: "cyan", size: "lg" }, Sli.retry, sl("retry")),
        React.createElement(SlBtn, { onClick: props.onHome, color: "muted", variant: "ghost", size: "lg" }, sl("quit"))
      )
    )
  );
}

/* ═══ VICTORY OVERLAY (Quest) ═══ */
function VictoryOverlay(props) {
  var state = props.state;
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center", maxWidth: 360, padding: "0 20px" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 12 } }, "🏆"),
      React.createElement("h2", { style: overlayTitleStyle("yellow") }, sl("youWon")),
      React.createElement("p", {
        style: { color: SL.sub, fontSize: 14, fontFamily: "'Rajdhani',sans-serif", margin: "12px 0 20px" }
      }, "LVL " + state.level + " ✓"),
      React.createElement("div", { style: { display: "flex", gap: 10, justifyContent: "center" } },
        React.createElement(SlBtn, { onClick: props.onNext, color: "cyan", size: "lg" }, sl("next"), Sli.chevR),
        React.createElement(SlBtn, { onClick: props.onHome, color: "muted", variant: "ghost", size: "lg" }, sl("quit"))
      )
    )
  );
}

function overlayStyle() {
  return {
    position: "fixed", inset: 0, zIndex: 2000,
    background: "rgba(5,6,10,0.85)",
    backdropFilter: "blur(8px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 20,
  };
}
function overlayTitleStyle(color) {
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  return {
    fontFamily: "'Orbitron','Rajdhani',sans-serif", fontWeight: 900,
    fontSize: 32, letterSpacing: "0.12em", textTransform: "uppercase",
    color: accent, textShadow: "0 0 20px " + glow,
    margin: 0,
  };
}
function statLabelStyle() {
  return { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 };
}
function statValueStyle(color) {
  return { color: color, fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900 };
}

/* ═══ SETTINGS SCREEN ═══ */
function SettingsScreen(props) {
  var useState = React.useState;
  var [, forceRender] = useState(0);
  var settings = audioLoadSettings();

  function toggle(key) {
    settings[key] = !(settings[key] !== false);
    audioSaveSettings(settings);
    SL_AUDIO.enabled = settings.sound !== false;
    SL_AUDIO.musicEnabled = settings.music !== false;
    if (!SL_AUDIO.musicEnabled) musicStop();
    else musicStart();
    forceRender(Date.now());
  }

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 24 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("settings"))
    ),

    /* Language */
    React.createElement(SlPanel, { color: "cyan", style: { marginBottom: 14 } },
      React.createElement("div", { style: sectionTitleStyle() }, "🌍 " + sl("language")),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 6 } },
        SL_LANGS.map(function(lang) {
          var active = _slLang === lang.code;
          return React.createElement("button", {
            key: lang.code,
            onClick: function() { slSetLang(lang.code); forceRender(Date.now()); if (props.onLangChange) props.onLangChange(); },
            style: {
              padding: "10px 12px", borderRadius: 8,
              background: active ? SL.cyanSoft : SL.surface2,
              border: "1px solid " + (active ? SL.cyan : SL.line),
              color: active ? SL.cyan : SL.body,
              cursor: "pointer", fontSize: 12, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-start",
              boxShadow: active ? "0 0 10px " + SL.cyanGlow : "none",
            }
          },
            React.createElement("span", null, lang.flag),
            React.createElement("span", { style: { flex: 1, textAlign: "left" } }, lang.name)
          );
        })
      )
    ),

    /* Audio */
    React.createElement(SlPanel, { color: "magenta", style: { marginBottom: 14 } },
      React.createElement("div", { style: sectionTitleStyle() }, "🎵 " + sl("sound")),
      [
        { key: "sound", label: sl("sound"), icon: "🔊" },
        { key: "music", label: sl("music"), icon: "🎶" },
        { key: "vibration", label: sl("vibration"), icon: "📳" },
      ].map(function(opt) {
        var on = settings[opt.key] !== false;
        return React.createElement("div", {
          key: opt.key,
          onClick: function() { toggle(opt.key); },
          style: rowStyle(),
        },
          React.createElement("span", { style: { fontSize: 16 } }, opt.icon),
          React.createElement("span", { style: { flex: 1, color: SL.body, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } }, opt.label),
          React.createElement("div", { style: switchStyle(on) },
            React.createElement("div", { style: switchKnobStyle(on) })
          )
        );
      })
    ),

    /* About */
    React.createElement(SlPanel, { color: "purple" },
      React.createElement("div", { style: sectionTitleStyle() }, "ℹ " + sl("about")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 12, fontFamily: "'Rajdhani',sans-serif", padding: "4px 0" } },
        SL_APP_NAME + " v" + SL_VERSION
      ),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", padding: "2px 0" } },
        "CloneX Studio"
      )
    )
  );
}
function sectionTitleStyle() {
  return { color: SL.title, fontSize: 12, letterSpacing: "0.15em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 10 };
}
function rowStyle() {
  return { display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid " + SL.line, cursor: "pointer" };
}
function switchStyle(on) {
  return { width: 36, height: 20, borderRadius: 100, background: on ? SL.cyan : SL.line2, position: "relative", transition: "background 0.2s", boxShadow: on ? "0 0 10px " + SL.cyanGlow : "none" };
}
function switchKnobStyle(on) {
  return { width: 14, height: 14, borderRadius: "50%", background: SL.white, position: "absolute", top: 3, left: on ? 19 : 3, transition: "left 0.18s ease" };
}

/* ═══ SHOP / SKINS SCREEN ═══ */
function ShopScreen(props) {
  var useState = React.useState;
  var [, forceRender] = useState(0);
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  var playerLvl = parseInt(localStorage.getItem(SL_KEYS.totalLevel) || "1", 10);
  var owned = skinsLoad();
  var active = skinsGetActive();

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, flex: 1, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("skins")),
      React.createElement(SlCoins)
    ),

    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 } },
      SL_SKINS.map(function(skin) {
        var isOwned = owned.indexOf(skin.id) !== -1;
        var isActive = skin.id === active;
        var canUnlock = isOwned || skinsCanUnlock(skin, coins, playerLvl);
        var headColor = skin.head === "rainbow" ? SL.magenta : skin.head;
        var bodyColor = skin.body === "rainbow" ? SL.purple : skin.body;
        return React.createElement("div", {
          key: skin.id,
          style: {
            background: SL.surface, borderRadius: 14,
            border: "1px solid " + (isActive ? SL.cyan : SL.line),
            padding: 14, textAlign: "center",
            boxShadow: isActive ? "0 0 20px " + SL.cyanGlow : "none",
          }
        },
          /* Snake preview */
          React.createElement("div", {
            style: { display: "flex", justifyContent: "center", alignItems: "center", height: 50, gap: 4, margin: "6px 0 10px" }
          },
            [0,1,2,3].map(function(i) {
              return React.createElement("div", {
                key: i,
                style: {
                  width: 16, height: 16, borderRadius: "50%",
                  background: i === 0 ? headColor : bodyColor,
                  boxShadow: "0 0 6px " + (i === 0 ? headColor : bodyColor),
                }
              });
            })
          ),
          React.createElement("div", {
            style: { color: SL.title, fontSize: 13, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }
          }, skin.name),
          !isOwned && React.createElement("div", {
            style: { color: SL.muted, fontSize: 10, margin: "6px 0", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 }
          },
            skin.type === "coins" ? ("💰 " + skin.unlock) : (skin.type === "level" ? ("★ LVL " + skin.unlock) : "")
          ),
          isOwned && !isActive && React.createElement(SlBtn, {
            size: "sm", color: "cyan",
            onClick: function() { skinsSetActive(skin.id); forceRender(Date.now()); slToast(sl("skinSelect"), "cyan"); },
            style: { marginTop: 8, width: "100%" },
          }, sl("skinSelect")),
          isActive && React.createElement("div", {
            style: { color: SL.cyan, fontSize: 10, marginTop: 8, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }
          }, "✓ " + sl("skinActive")),
          !isOwned && React.createElement(SlBtn, {
            size: "sm", color: canUnlock ? "yellow" : "muted",
            disabled: !canUnlock,
            onClick: function() {
              var res = skinsUnlock(skin.id, coins, playerLvl);
              if (res.ok) { sfxCoin(); slToast(sl("newSkin"), "yellow"); forceRender(Date.now()); }
              else slToast(sl(res.reason), "red");
            },
            style: { marginTop: 8, width: "100%" },
          }, sl("skinUnlock"))
        );
      })
    )
  );
}

/* ═══ LEADERBOARD SCREEN ═══ */
function LeaderboardScreen(props) {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var [mode, setMode] = useState(SL_MODE.QUEST);
  var [list, setList] = useState(null);
  var [name, setName] = useState(lbGetPlayerName());

  useEffect(function() {
    setList(null);
    lbFetchTop(mode, 20).then(function(l) { setList(l); });
  }, [mode]);

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, flex: 1, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("worldRank"))
    ),

    /* Player name input */
    React.createElement("div", { style: { marginBottom: 16 } },
      React.createElement("input", {
        value: name,
        onChange: function(e) { setName(e.target.value); lbSetPlayerName(e.target.value); },
        placeholder: sl("yourName"),
        maxLength: 18,
        style: {
          width: "100%", padding: "10px 14px", borderRadius: 10,
          background: SL.surface2, border: "1px solid " + SL.line, color: SL.title,
          fontFamily: "'Rajdhani',sans-serif", fontSize: 14, fontWeight: 600,
          outline: "none", boxSizing: "border-box",
        }
      })
    ),

    /* Mode tabs */
    React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 16 } },
      [SL_MODE.QUEST, SL_MODE.SURVIVAL].map(function(m) {
        var active = mode === m;
        var color = m === SL_MODE.QUEST ? "cyan" : "magenta";
        var accent = SL[color];
        return React.createElement("button", {
          key: m,
          onClick: function() { setMode(m); },
          style: {
            flex: 1, padding: "10px 14px", borderRadius: 10,
            background: active ? SL[color + "Soft"] : SL.surface2,
            border: "1px solid " + (active ? accent : SL.line),
            color: active ? accent : SL.sub,
            fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer",
            boxShadow: active ? "0 0 10px " + SL[color + "Glow"] : "none",
          }
        }, m === SL_MODE.QUEST ? sl("modeQuest") : sl("modeSurvival"));
      })
    ),

    /* List */
    list === null && React.createElement("div", {
      style: { textAlign: "center", padding: 40, color: SL.muted, fontFamily: "'Rajdhani',sans-serif" }
    }, sl("loading")),
    list && list.length === 0 && React.createElement("div", {
      style: { textAlign: "center", padding: 40, color: SL.muted, fontFamily: "'Rajdhani',sans-serif" }
    }, sl("noScores")),
    list && list.length > 0 && list.map(function(entry, i) {
      var medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1);
      return React.createElement("div", {
        key: i,
        style: {
          display: "flex", alignItems: "center", gap: 12,
          padding: "10px 14px", marginBottom: 6,
          background: SL.surface, border: "1px solid " + SL.line, borderRadius: 10,
        }
      },
        React.createElement("div", {
          style: { width: 32, textAlign: "center", color: i < 3 ? SL.yellow : SL.muted, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 16 }
        }, medal),
        React.createElement("div", { style: { flex: 1, color: SL.title, fontFamily: "'Rajdhani',sans-serif", fontSize: 14, fontWeight: 600 } }, entry.name),
        React.createElement("div", { style: { color: SL.cyan, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 15 } },
          mode === SL_MODE.QUEST ? "LVL " + entry.score : slFmtTime(entry.score * 1000)
        )
      );
    })
  );
}


/* ══════ js/app.js ══════ */
/* Snake in the Labyrinth — Main App (React orchestrator) */

function App() {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;

  var [view, setView] = useState("home"); /* home | playing | settings | shop | leaderboard */
  var [gameState, setGameState] = useState(null);
  var [, forceRender] = useState(0);
  var [overlay, setOverlay] = useState(null); /* pause | gameover | victory */
  var [results, setResults] = useState(null);

  var stateRef = useRef(null);
  var inputDetachRef = useRef(null);
  var loopRef = useRef(null);

  /* Start game loop when entering playing view */
  useEffect(function() {
    if (view !== "playing" || !gameState) return;
    stateRef.current = gameState;

    var lastTickAt = Date.now();
    function loop() {
      var now = Date.now();
      if (stateRef.current && stateRef.current.status === "playing") {
        gameTick(stateRef.current, now);
        if (stateRef.current.status === "gameover") {
          var res = gameCommitResults(stateRef.current);
          setResults(res);
          setOverlay("gameover");
          haptic(60);
        } else if (stateRef.current.status === "victory") {
          var res2 = gameCommitResults(stateRef.current);
          setResults(res2);
          setOverlay("victory");
        }
        /* Force re-render on every animation frame for smooth HUD */
        forceRender(now);
      }
      loopRef.current = requestAnimationFrame(loop);
    }
    loopRef.current = requestAnimationFrame(loop);

    /* Input */
    var target = document.getElementById("game-input-target") || document.body;
    inputDetachRef.current = attachGameInput(target, function(d) {
      if (!stateRef.current || !stateRef.current.snake) return;
      snakeSetDir(stateRef.current.snake, d);
    }, {
      onPauseToggle: function() {
        if (!stateRef.current) return;
        if (stateRef.current.status === "playing") {
          gamePause(stateRef.current);
          setOverlay("pause");
        } else if (stateRef.current.status === "paused") {
          gameResume(stateRef.current);
          setOverlay(null);
        }
      }
    });

    return function() {
      if (loopRef.current) cancelAnimationFrame(loopRef.current);
      if (inputDetachRef.current) inputDetachRef.current();
    };
  }, [view, gameState]);

  /* Music lifecycle */
  useEffect(function() {
    if (view === "playing" && SL_AUDIO.musicEnabled) musicStart();
    else musicStop();
  }, [view]);

  function startGame(mode) {
    var s = gameCreate(mode);
    setGameState(s);
    setOverlay(null);
    setView("playing");
  }

  function handlePause() {
    if (!stateRef.current) return;
    gamePause(stateRef.current);
    setOverlay("pause");
  }
  function handleResume() {
    if (!stateRef.current) return;
    gameResume(stateRef.current);
    setOverlay(null);
  }
  function handleQuit() {
    setOverlay(null);
    setGameState(null);
    setView("home");
  }
  function handleRetry() {
    startGame(stateRef.current.mode);
  }
  function handleNextLevel() {
    gameAdvanceLevel(stateRef.current);
    setOverlay(null);
    forceRender(Date.now());
  }
  function handleUseBooster(id) {
    if (!stateRef.current) return;
    if (boosterActivate(stateRef.current.boosters, stateRef.current.snake, id, Date.now())) {
      if (id === "bomb") {
        boosterDetonateBomb(stateRef.current.boosters, stateRef.current.snake, stateRef.current.grid);
      }
      sfxBooster();
      haptic(15);
      forceRender(Date.now());
    }
  }

  /* Render based on view */
  if (view === "home") {
    return React.createElement(HomeScreen, {
      onPlay: startGame,
      onSettings: function() { setView("settings"); },
      onShop: function() { setView("shop"); },
      onLeaderboard: function() { setView("leaderboard"); },
    });
  }
  if (view === "settings") {
    return React.createElement(SettingsScreen, {
      onBack: function() { setView("home"); },
      onLangChange: function() { forceRender(Date.now()); },
    });
  }
  if (view === "shop") {
    return React.createElement(ShopScreen, {
      onBack: function() { setView("home"); },
    });
  }
  if (view === "leaderboard") {
    return React.createElement(LeaderboardScreen, {
      onBack: function() { setView("home"); },
    });
  }

  /* Playing */
  if (view === "playing" && gameState) {
    return React.createElement("div", { style: { minHeight: "100vh", background: SL.bg, padding: "0 0 20px" } },
      React.createElement(GameHUD, {
        state: gameState,
        onPause: handlePause,
        onUseBooster: handleUseBooster,
      }),
      React.createElement("div", {
        id: "game-input-target",
        style: { padding: "0 10px", touchAction: "none" },
      },
        React.createElement(SnakeCanvas, { state: gameState })
      ),
      overlay === "pause" && React.createElement(PauseOverlay, { onResume: handleResume, onQuit: handleQuit }),
      overlay === "gameover" && React.createElement(GameOverOverlay, { state: gameState, results: results, onRetry: handleRetry, onHome: handleQuit }),
      overlay === "victory" && React.createElement(VictoryOverlay, { state: gameState, onNext: handleNextLevel, onHome: handleQuit })
    );
  }

  return React.createElement("div", null, "Loading...");
}


/* ══════ js/main.js ══════ */
/* Snake in the Labyrinth — Entry point */

(function() {
  audioInit();
  lbInit();

  var root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(React.createElement(App));
})();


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

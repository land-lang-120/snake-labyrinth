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

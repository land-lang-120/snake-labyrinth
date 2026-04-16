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

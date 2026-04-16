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

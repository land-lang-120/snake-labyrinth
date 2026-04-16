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

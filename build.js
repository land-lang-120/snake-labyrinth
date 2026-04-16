/* Snake in the Labyrinth — Build Script (concatenates all js files) */

const fs = require("fs");
const path = require("path");

const FILES = [
  "js/config.js",
  "js/i18n.js",
  "js/maze.js",
  "js/snake.js",
  "js/boosters.js",
  "js/skins.js",
  "js/leaderboard.js",
  "js/audio.js",
  "js/game.js",
  "js/components.js",
  "js/canvas.js",
  "js/input.js",
  "js/ui.js",
  "js/app.js",
  "js/main.js",
];

let bundle = "/* Snake in the Labyrinth — Bundled " + new Date().toISOString() + " */\n\n";

FILES.forEach(function(f) {
  const p = path.join(__dirname, f);
  if (!fs.existsSync(p)) {
    console.warn("[build] Missing:", f);
    return;
  }
  bundle += "\n/* ══════ " + f + " ══════ */\n";
  bundle += fs.readFileSync(p, "utf8");
  bundle += "\n";
});

fs.writeFileSync(path.join(__dirname, "bundle.js"), bundle);
console.log("[build] Wrote bundle.js (" + (bundle.length / 1024).toFixed(1) + " KB, " + FILES.length + " files)");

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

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

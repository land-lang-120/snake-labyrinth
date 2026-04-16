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

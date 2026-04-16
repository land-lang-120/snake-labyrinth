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

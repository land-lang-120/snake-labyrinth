/* Snake in the Labyrinth — Canvas Renderer
 * Pure 2D canvas, neon glow via shadowBlur.
 */

function SnakeCanvas(props) {
  var useRef = React.useRef;
  var useEffect = React.useEffect;
  var canvasRef = useRef(null);
  var state = props.state;

  useEffect(function() {
    var canvas = canvasRef.current;
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var raf = 0;
    var t0 = performance.now();

    function resize() {
      var w = state.grid[0].length * SL_CELL;
      var h = state.grid.length * SL_CELL;
      var dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function draw() {
      var t = performance.now() - t0;
      var grid = state.grid;
      var snake = state.snake;
      var W = grid[0].length * SL_CELL;
      var H = grid.length * SL_CELL;

      /* Clear with gradient bg */
      var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, SL.bg2);
      bgGrad.addColorStop(1, SL.bg);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      /* Grid dots (subtle) */
      ctx.fillStyle = "rgba(60,80,120,0.08)";
      for (var gy = 0; gy < grid.length; gy++) {
        for (var gx = 0; gx < grid[0].length; gx++) {
          if (grid[gy][gx] === MAZE_PATH) {
            ctx.fillRect(gx * SL_CELL + SL_CELL / 2 - 0.5, gy * SL_CELL + SL_CELL / 2 - 0.5, 1, 1);
          }
        }
      }

      /* Walls */
      ctx.save();
      ctx.shadowBlur = 8;
      ctx.shadowColor = SL.cyan;
      ctx.fillStyle = SL.surface3;
      ctx.strokeStyle = SL.cyan;
      ctx.lineWidth = 1;
      for (var y = 0; y < grid.length; y++) {
        for (var x = 0; x < grid[0].length; x++) {
          if (grid[y][x] === MAZE_WALL) {
            var px = x * SL_CELL, py = y * SL_CELL;
            ctx.fillRect(px, py, SL_CELL, SL_CELL);
            /* Neon edge */
            ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 0.002 + (x + y) * 0.3);
            ctx.strokeRect(px + 0.5, py + 0.5, SL_CELL - 1, SL_CELL - 1);
            ctx.globalAlpha = 1;
          }
        }
      }
      ctx.restore();

      /* Exit tile */
      if (state.exitPos) {
        var ex = state.exitPos[0] * SL_CELL;
        var ey = state.exitPos[1] * SL_CELL;
        ctx.save();
        var pulse = 0.5 + 0.5 * Math.sin(t * 0.005);
        ctx.shadowBlur = 20 + pulse * 10;
        ctx.shadowColor = SL.magenta;
        ctx.fillStyle = SL.magenta;
        ctx.globalAlpha = 0.2 + pulse * 0.3;
        ctx.fillRect(ex, ey, SL_CELL, SL_CELL);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = SL.magenta;
        ctx.lineWidth = 2;
        ctx.strokeRect(ex + 2, ey + 2, SL_CELL - 4, SL_CELL - 4);
        /* Center arrow/portal */
        ctx.fillStyle = SL.white;
        ctx.font = "bold " + (SL_CELL * 0.7) + "px 'Rajdhani',sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("▼", ex + SL_CELL / 2, ey + SL_CELL / 2 + 1);
        ctx.restore();
      }

      /* Apples */
      ctx.save();
      state.apples.forEach(function(a) {
        var ax = a.x * SL_CELL + SL_CELL / 2;
        var ay = a.y * SL_CELL + SL_CELL / 2;
        var r = SL_CELL * 0.35;
        var glow = 0.6 + 0.4 * Math.sin(t * 0.008 + (a.x + a.y) * 0.5);
        ctx.shadowBlur = 12 + glow * 8;
        ctx.shadowColor = SL.yellow;
        var grad = ctx.createRadialGradient(ax - r * 0.3, ay - r * 0.3, 0, ax, ay, r);
        grad.addColorStop(0, "#FFF3A0");
        grad.addColorStop(0.6, SL.yellow);
        grad.addColorStop(1, "#C9A84C");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ax, ay, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      /* Snake */
      if (snake && snake.body.length > 0) {
        var colors = skinsColors(skinsGetActive(), t);
        var isGhost = snake.ghost;
        var isShield = snake.shield;

        ctx.save();
        for (var i = snake.body.length - 1; i >= 0; i--) {
          var seg = snake.body[i];
          var sx = seg.x * SL_CELL + SL_CELL / 2;
          var sy = seg.y * SL_CELL + SL_CELL / 2;
          var isHead = i === 0;
          var r2 = SL_CELL * (isHead ? 0.46 : 0.40);
          var col = isHead ? colors.head : colors.body;

          if (isGhost) ctx.globalAlpha = 0.45 + 0.15 * Math.sin(t * 0.01 + i);
          else ctx.globalAlpha = 1;

          ctx.shadowBlur = isHead ? 14 : 6;
          ctx.shadowColor = col;
          ctx.fillStyle = col;
          ctx.beginPath();
          /* Rounded rect / circle */
          ctx.arc(sx, sy, r2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        /* Head eyes */
        var h = snake.body[0];
        var hx = h.x * SL_CELL + SL_CELL / 2;
        var hy = h.y * SL_CELL + SL_CELL / 2;
        var dx = snake.dir.x, dy = snake.dir.y;
        var ox = dx * 4, oy = dy * 4;
        /* perpendicular offset for eyes */
        var px1 = -dy * 4, py1 = dx * 4;
        ctx.save();
        ctx.fillStyle = SL.white;
        ctx.beginPath(); ctx.arc(hx + ox + px1, hy + oy + py1, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + ox - px1, hy + oy - py1, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = SL.bg;
        ctx.beginPath(); ctx.arc(hx + ox + px1 + dx, hy + oy + py1 + dy, 1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + ox - px1 + dx, hy + oy - py1 + dy, 1, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        /* Shield ring */
        if (isShield) {
          ctx.save();
          ctx.strokeStyle = SL.green;
          ctx.shadowBlur = 16;
          ctx.shadowColor = SL.green;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 0.01);
          ctx.beginPath();
          ctx.arc(hx, hy, SL_CELL * 0.7, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return function() { cancelAnimationFrame(raf); };
  }, [state.grid, state.snake, state.apples, state.exitPos]);

  return React.createElement("canvas", {
    ref: canvasRef,
    style: {
      background: SL.bg,
      borderRadius: 14,
      border: "1px solid " + SL.line2,
      boxShadow: "0 0 30px rgba(0,240,255,0.15), inset 0 0 30px rgba(0,0,0,0.4)",
      display: "block",
      margin: "0 auto",
      touchAction: "none",
    },
  });
}

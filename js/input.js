/* Snake in the Labyrinth — Input (touch swipe + keyboard) */

function attachGameInput(target, onDir, opts) {
  opts = opts || {};
  var startX = 0, startY = 0, hasStart = false;
  var MIN_SWIPE = 20;

  function touchStart(e) {
    var t = e.touches ? e.touches[0] : e;
    startX = t.clientX; startY = t.clientY; hasStart = true;
  }
  function touchMove(e) {
    if (!hasStart) return;
    var t = e.touches ? e.touches[0] : e;
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    if (Math.abs(dx) < MIN_SWIPE && Math.abs(dy) < MIN_SWIPE) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      onDir(dx > 0 ? DIR.RIGHT : DIR.LEFT);
    } else {
      onDir(dy > 0 ? DIR.DOWN : DIR.UP);
    }
    hasStart = false;
  }
  function touchEnd() { hasStart = false; }

  function keyDown(e) {
    var k = e.key;
    if (k === "ArrowUp" || k === "w" || k === "W") { onDir(DIR.UP); e.preventDefault(); }
    else if (k === "ArrowDown" || k === "s" || k === "S") { onDir(DIR.DOWN); e.preventDefault(); }
    else if (k === "ArrowLeft" || k === "a" || k === "A") { onDir(DIR.LEFT); e.preventDefault(); }
    else if (k === "ArrowRight" || k === "d" || k === "D") { onDir(DIR.RIGHT); e.preventDefault(); }
    else if (k === "p" || k === "P" || k === "Escape") { if (opts.onPauseToggle) opts.onPauseToggle(); }
  }

  target.addEventListener("touchstart", touchStart, { passive: true });
  target.addEventListener("touchmove", touchMove, { passive: true });
  target.addEventListener("touchend", touchEnd, { passive: true });
  target.addEventListener("mousedown", touchStart);
  target.addEventListener("mousemove", touchMove);
  target.addEventListener("mouseup", touchEnd);
  window.addEventListener("keydown", keyDown);

  return function detach() {
    target.removeEventListener("touchstart", touchStart);
    target.removeEventListener("touchmove", touchMove);
    target.removeEventListener("touchend", touchEnd);
    target.removeEventListener("mousedown", touchStart);
    target.removeEventListener("mousemove", touchMove);
    target.removeEventListener("mouseup", touchEnd);
    window.removeEventListener("keydown", keyDown);
  };
}

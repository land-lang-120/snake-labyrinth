/* Snake in the Labyrinth — Shared React Components */

/* ═══ LOGO ═══ */
function SlLogo(props) {
  var size = props.size || 80;
  return React.createElement("svg", {
    width: size, height: size, viewBox: "0 0 100 100", fill: "none",
    style: { filter: "drop-shadow(0 0 10px " + SL.cyanGlow + ")" },
  },
    /* Labyrinth frame */
    React.createElement("rect", { x: 8, y: 8, width: 84, height: 84, rx: 14, fill: SL.bg2, stroke: SL.cyan, "stroke-width": 2, opacity: 0.7 }),
    React.createElement("rect", { x: 14, y: 14, width: 72, height: 72, rx: 10, fill: "none", stroke: SL.cyan, "stroke-width": 1, opacity: 0.3 }),
    /* Inner maze lines */
    React.createElement("path", {
      d: "M 24 24 L 24 50 L 40 50 L 40 32 L 60 32 L 60 50 L 76 50 L 76 24 M 24 60 L 40 60 L 40 76 L 60 76 L 60 60 L 76 60",
      stroke: SL.cyan, "stroke-width": 2, fill: "none", opacity: 0.55, "stroke-linecap": "round",
    }),
    /* Snake (S shape) */
    React.createElement("path", {
      d: "M 30 42 Q 30 36 36 36 Q 42 36 42 42 Q 42 48 48 48 Q 54 48 54 54 Q 54 60 60 60 Q 66 60 66 54",
      stroke: SL.magenta, "stroke-width": 5, fill: "none", "stroke-linecap": "round",
      style: { filter: "drop-shadow(0 0 4px " + SL.magentaGlow + ")" },
    }),
    /* Snake head dot */
    React.createElement("circle", { cx: 66, cy: 54, r: 3.5, fill: SL.white }),
    React.createElement("circle", { cx: 66, cy: 54, r: 1.5, fill: SL.bg }),
    /* Apple */
    React.createElement("circle", { cx: 30, cy: 42, r: 3, fill: SL.yellow, style: { filter: "drop-shadow(0 0 4px " + SL.yellowGlow + ")" } })
  );
}

/* ═══ ICON SYSTEM ═══ */
const Sli = {
  play: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"currentColor"},React.createElement("path",{d:"M8 5v14l11-7z"})),
  pause: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"currentColor"},React.createElement("path",{d:"M6 4h4v16H6zM14 4h4v16h-4z"})),
  back: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M19 12H5M12 19l-7-7 7-7"})),
  settings: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("circle",{cx:12,cy:12,r:3}),React.createElement("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"})),
  trophy: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0012 0V2z"})),
  shop: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17M17 17a2 2 0 110 4 2 2 0 010-4zM9 19a2 2 0 110 4 2 2 0 010-4z"})),
  close: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M18 6L6 18M6 6l12 12"})),
  retry: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10M22.36 14A9 9 0 017.5 17.36L3 14"})),
  chevR: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2.5,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M9 18l6-6-6-6"})),
  volumeOn: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"})),
  volumeOff: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},React.createElement("path",{d:"M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"})),
  coin: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2},React.createElement("circle",{cx:12,cy:12,r:9}),React.createElement("path",{d:"M12 7v10M9 10h5a2 2 0 110 4h-5"})),
};

/* ═══ NEON BUTTON ═══ */
function SlBtn(props) {
  var variant = props.variant || "primary";
  var size = props.size || "md";
  var color = props.color || "cyan";
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  var accent = SL[color] || SL.cyan;

  var base = {
    fontFamily: "'Rajdhani','Inter',sans-serif",
    fontWeight: 700,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "all 0.18s ease",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8,
    border: "1.5px solid " + accent,
    borderRadius: 10,
    position: "relative",
    overflow: "hidden",
    userSelect: "none",
  };
  var sizes = {
    sm: { padding: "8px 14px", fontSize: 12 },
    md: { padding: "12px 22px", fontSize: 14 },
    lg: { padding: "16px 30px", fontSize: 16 },
  };
  var variants = {
    primary: {
      background: "linear-gradient(135deg, " + accent + "22, " + accent + "08)",
      color: accent,
      boxShadow: "0 0 18px " + glow + ", inset 0 0 18px " + glow,
    },
    ghost: {
      background: "transparent",
      color: accent,
    },
    solid: {
      background: accent,
      color: SL.bg,
      boxShadow: "0 0 22px " + glow,
    },
  };
  var style = Object.assign({}, base, sizes[size], variants[variant], props.style || {});
  return React.createElement("button", {
    style: style,
    onClick: function(e) {
      if (props.disabled) return;
      if (audioEnsure) { try { sfxTap(); } catch(_){} }
      if (props.onClick) props.onClick(e);
    },
    disabled: props.disabled,
  }, props.children);
}

/* ═══ PANEL (surface box with neon border) ═══ */
function SlPanel(props) {
  var color = props.color || "cyan";
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  var accent = SL[color] || SL.cyan;
  return React.createElement("div", {
    style: Object.assign({
      background: "linear-gradient(180deg, " + SL.surface + ", " + SL.surface2 + ")",
      border: "1px solid " + SL.line,
      borderLeft: "3px solid " + accent,
      borderRadius: 14,
      padding: 16,
      boxShadow: "0 0 20px " + glow + ", inset 0 1px 0 rgba(255,255,255,0.03)",
    }, props.style || {})
  }, props.children);
}

/* ═══ COIN DISPLAY ═══ */
function SlCoins(props) {
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  return React.createElement("div", {
    style: { display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", background: SL.yellowSoft, border: "1px solid " + SL.yellow, borderRadius: 100, color: SL.yellow, fontFamily: "'Rajdhani','Inter',sans-serif", fontWeight: 700, fontSize: 13, boxShadow: "0 0 10px " + SL.yellowGlow },
  },
    React.createElement("span", { style: { fontSize: 14 } }, "💰"),
    slFmtNum(coins)
  );
}

/* ═══ TOAST (floating notification) ═══ */
var _slToastTimer = null;
function slToast(msg, color) {
  color = color || "cyan";
  var el = document.getElementById("sl-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "sl-toast";
    document.body.appendChild(el);
  }
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  el.textContent = msg;
  el.style.cssText =
    "position:fixed;top:30%;left:50%;transform:translateX(-50%) translateY(0);z-index:9999;" +
    "background:" + SL.surface + ";color:" + accent + ";" +
    "border:1px solid " + accent + ";border-radius:12px;padding:14px 22px;" +
    "font:700 14px 'Rajdhani','Inter',sans-serif;letter-spacing:0.05em;text-transform:uppercase;" +
    "box-shadow:0 0 24px " + glow + ";opacity:1;transition:opacity .3s,transform .3s;";
  if (_slToastTimer) clearTimeout(_slToastTimer);
  _slToastTimer = setTimeout(function() {
    if (el) { el.style.opacity = "0"; el.style.transform = "translateX(-50%) translateY(-20px)"; }
  }, 2200);
}

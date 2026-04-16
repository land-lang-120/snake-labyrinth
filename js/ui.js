/* Snake in the Labyrinth — UI Screens (React) */

/* ═══ HOME SCREEN ═══ */
function HomeScreen(props) {
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  var playerLvl = parseInt(localStorage.getItem(SL_KEYS.totalLevel) || "1", 10);
  var bestQuest = parseInt(localStorage.getItem(SL_KEYS.bestQuest) || "0", 10);
  var bestSurv = parseInt(localStorage.getItem(SL_KEYS.bestSurv) || "0", 10);

  return React.createElement("div", { style: { padding: "24px 20px 120px", maxWidth: 460, margin: "0 auto" } },
    /* Top bar */
    React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 } },
      React.createElement(SlCoins),
      React.createElement("div", { style: { display: "flex", gap: 8 } },
        React.createElement("button", { onClick: props.onLeaderboard, style: btnIconStyle() }, Sli.trophy),
        React.createElement("button", { onClick: props.onShop, style: btnIconStyle() }, Sli.shop),
        React.createElement("button", { onClick: props.onSettings, style: btnIconStyle() }, Sli.settings)
      )
    ),

    /* Hero logo */
    React.createElement("div", { style: { textAlign: "center", margin: "36px 0 18px" } },
      React.createElement(SlLogo, { size: 110 }),
      React.createElement("h1", {
        style: {
          fontFamily: "'Orbitron','Rajdhani',sans-serif", fontWeight: 900,
          fontSize: 36, margin: "18px 0 4px", letterSpacing: "0.12em",
          background: "linear-gradient(135deg, " + SL.cyan + ", " + SL.magenta + ")",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          textShadow: "0 0 30px " + SL.cyanGlow,
        }
      }, "SNAKE"),
      React.createElement("p", {
        style: { color: SL.cyan, fontSize: 12, letterSpacing: "0.4em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", margin: 0 }
      }, "LABYRINTH"),
      React.createElement("p", {
        style: { color: SL.sub, fontSize: 13, fontStyle: "italic", margin: "12px 0 0", fontFamily: "'Rajdhani',sans-serif" }
      }, sl("tagline"))
    ),

    /* Player badge */
    React.createElement(SlPanel, { color: "purple", style: { marginBottom: 20, display: "flex", alignItems: "center", gap: 12 } },
      React.createElement("div", {
        style: {
          width: 48, height: 48, borderRadius: 12,
          background: "linear-gradient(135deg, " + SL.purple + ", " + SL.magenta + ")",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: SL.white, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 18,
          boxShadow: "0 0 12px " + SL.purpleSoft,
        }
      }, playerLvl),
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 10, letterSpacing: "0.15em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } }, sl("playerLevel")),
        React.createElement("div", { style: { color: SL.title, fontSize: 16, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em" } }, "LVL " + playerLvl)
      )
    ),

    /* Mode selector */
    React.createElement("div", { style: { marginBottom: 16, color: SL.muted, fontSize: 11, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", textAlign: "center" } },
      sl("selectMode")
    ),

    /* Quest card */
    React.createElement("div", {
      onClick: function() { if (audioEnsure) try { sfxTap(); } catch(_){} props.onPlay(SL_MODE.QUEST); },
      style: modeCardStyle("cyan"),
    },
      React.createElement("div", { style: { fontSize: 38, marginBottom: 8 } }, "🍎"),
      React.createElement("div", { style: { color: SL.cyan, fontSize: 22, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase" } }, sl("modeQuest")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 13, margin: "6px 0 10px", fontFamily: "'Rajdhani',sans-serif" } }, sl("questDesc")),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        sl("best") + ": " + (bestQuest > 0 ? "LVL " + bestQuest : "—")
      )
    ),

    /* Survival card */
    React.createElement("div", {
      onClick: function() { if (audioEnsure) try { sfxTap(); } catch(_){} props.onPlay(SL_MODE.SURVIVAL); },
      style: modeCardStyle("magenta"),
    },
      React.createElement("div", { style: { fontSize: 38, marginBottom: 8 } }, "⚡"),
      React.createElement("div", { style: { color: SL.magenta, fontSize: 22, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase" } }, sl("modeSurvival")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 13, margin: "6px 0 10px", fontFamily: "'Rajdhani',sans-serif" } }, sl("survivalDesc")),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        sl("best") + ": " + (bestSurv > 0 ? slFmtTime(bestSurv * 1000) : "—")
      )
    )
  );
}

function btnIconStyle() {
  return {
    width: 40, height: 40, borderRadius: 10,
    background: SL.surface2, border: "1px solid " + SL.line,
    color: SL.sub, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
  };
}

function modeCardStyle(color) {
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  return {
    background: "linear-gradient(135deg, " + SL.surface + ", " + SL.surface2 + ")",
    border: "1px solid " + SL.line2,
    borderLeft: "4px solid " + accent,
    borderRadius: 16,
    padding: "22px 20px",
    marginBottom: 14,
    cursor: "pointer",
    transition: "transform 0.15s, box-shadow 0.15s",
    boxShadow: "0 0 22px " + glow + ", inset 0 1px 0 rgba(255,255,255,0.03)",
    textAlign: "left",
  };
}

/* ═══ GAME HUD ═══ */
function GameHUD(props) {
  var state = props.state;
  var mode = state.mode;
  var boosters = state.boosters;
  var applesLeft = state.applesLeft;

  return React.createElement("div", { style: { padding: "10px 14px", display: "flex", flexDirection: "column", gap: 8 } },
    /* Top row: pause, mode, score */
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
      React.createElement("button", { onClick: props.onPause, style: btnIconStyle() }, Sli.pause),
      React.createElement("div", { style: { flex: 1, textAlign: "center" } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } },
          mode === SL_MODE.QUEST ? sl("modeQuest") : sl("modeSurvival")
        ),
        React.createElement("div", {
          style: {
            color: mode === SL_MODE.QUEST ? SL.cyan : SL.magenta,
            fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900,
            textShadow: "0 0 8px " + (mode === SL_MODE.QUEST ? SL.cyanGlow : SL.magentaGlow),
          }
        }, mode === SL_MODE.QUEST ? "LVL " + state.level : slFmtTime(state.elapsedMs))
      ),
      React.createElement("div", { style: { textAlign: "right" } },
        React.createElement("div", { style: { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase" } }, sl("score")),
        React.createElement("div", { style: { color: SL.yellow, fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900 } }, slFmtNum(state.score))
      )
    ),
    /* Objective bar (Quest mode) */
    mode === SL_MODE.QUEST && React.createElement("div", {
      style: {
        display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
        background: SL.surface, border: "1px solid " + SL.line, borderRadius: 10,
      }
    },
      React.createElement("span", { style: { fontSize: 16 } }, applesLeft > 0 ? "🍎" : "🚪"),
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { color: applesLeft > 0 ? SL.yellow : SL.magenta, fontSize: 12, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em" } },
          applesLeft > 0 ? (sl("collectAll") + " (" + applesLeft + ")") : sl("findExit")
        )
      ),
      React.createElement("div", { style: { color: SL.sub, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } },
        state.snake ? "♦ " + snakeLength(state.snake) : ""
      )
    ),
    /* Active booster indicators */
    React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", minHeight: 32 } },
      Object.keys(boosters.active).map(function(id) {
        var cfg = SL_BOOSTERS[id]; if (!cfg) return null;
        var remaining = boosterRemainingMs(boosters, id);
        var accent = SL[cfg.color] || SL.cyan;
        return React.createElement("div", {
          key: id,
          style: {
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "4px 10px", borderRadius: 100,
            background: SL[cfg.color + "Soft"] || SL.cyanSoft,
            border: "1px solid " + accent,
            color: accent, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700,
            boxShadow: "0 0 8px " + (SL[cfg.color + "Glow"] || SL.cyanGlow),
          }
        },
          cfg.emoji,
          id !== "shield" && Math.ceil(remaining / 1000) + "s"
        );
      })
    ),
    /* Booster launcher bar */
    React.createElement("div", { style: { display: "flex", gap: 6, justifyContent: "center", marginTop: 4 } },
      Object.keys(SL_BOOSTERS).map(function(id) {
        var cfg = SL_BOOSTERS[id];
        var count = boosters.inventory[id] || 0;
        var accent = SL[cfg.color] || SL.cyan;
        var disabled = count <= 0 || boosterIsActive(boosters, id);
        return React.createElement("button", {
          key: id,
          onClick: function() {
            if (disabled) return;
            props.onUseBooster(id);
          },
          style: {
            position: "relative",
            width: 40, height: 40, borderRadius: 10,
            background: SL.surface2,
            border: "1px solid " + (disabled ? SL.line : accent),
            color: disabled ? SL.muted : accent,
            fontSize: 18, cursor: disabled ? "default" : "pointer",
            opacity: disabled ? 0.4 : 1,
            boxShadow: disabled ? "none" : "0 0 8px " + (SL[cfg.color + "Glow"] || SL.cyanGlow),
          }
        },
          cfg.emoji,
          count > 0 && React.createElement("span", {
            style: {
              position: "absolute", top: -4, right: -4,
              background: accent, color: SL.bg,
              fontSize: 9, fontFamily: "'Rajdhani',sans-serif", fontWeight: 900,
              minWidth: 16, height: 16, borderRadius: 100, padding: "0 4px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }
          }, count)
        );
      })
    )
  );
}

/* ═══ PAUSE OVERLAY ═══ */
function PauseOverlay(props) {
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 16 } }, "⏸"),
      React.createElement("h2", { style: overlayTitleStyle("cyan") }, sl("paused")),
      React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12, marginTop: 24 } },
        React.createElement(SlBtn, { onClick: props.onResume, color: "cyan", size: "lg" }, sl("resume")),
        React.createElement(SlBtn, { onClick: props.onQuit, color: "red", variant: "ghost", size: "md" }, sl("quit"))
      )
    )
  );
}

/* ═══ GAME OVER OVERLAY ═══ */
function GameOverOverlay(props) {
  var state = props.state;
  var results = props.results;
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center", maxWidth: 360, padding: "0 20px" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 12 } }, "💀"),
      React.createElement("h2", { style: overlayTitleStyle("red") }, sl("gameOver")),
      results.newRecord && React.createElement("div", {
        style: {
          color: SL.yellow, fontSize: 14, fontFamily: "'Orbitron',sans-serif", fontWeight: 900,
          letterSpacing: "0.2em", marginTop: 8,
          textShadow: "0 0 10px " + SL.yellowGlow,
        }
      }, "✦ " + sl("newRecord") + " ✦"),

      React.createElement("div", { style: { marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } },
        React.createElement(SlPanel, { color: "cyan", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("score")),
          React.createElement("div", { style: statValueStyle(SL.cyan) }, slFmtNum(state.score))
        ),
        React.createElement(SlPanel, { color: "yellow", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("coinsEarned")),
          React.createElement("div", { style: statValueStyle(SL.yellow) }, "+" + slFmtNum(state.coinsGained))
        ),
        React.createElement(SlPanel, { color: "magenta", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, state.mode === SL_MODE.QUEST ? sl("level") : sl("time")),
          React.createElement("div", { style: statValueStyle(SL.magenta) },
            state.mode === SL_MODE.QUEST ? ("LVL " + state.level) : slFmtTime(state.elapsedMs)
          )
        ),
        React.createElement(SlPanel, { color: "green", style: { padding: 12 } },
          React.createElement("div", { style: statLabelStyle() }, sl("xpEarned")),
          React.createElement("div", { style: statValueStyle(SL.green) }, "+" + slFmtNum(state.xpGained))
        )
      ),

      results.leveled && React.createElement("div", {
        style: {
          marginTop: 18, padding: "10px 18px",
          background: SL.purpleSoft, border: "1px solid " + SL.purple,
          borderRadius: 10, color: SL.purple,
          fontFamily: "'Orbitron',sans-serif", fontWeight: 900, letterSpacing: "0.1em",
          boxShadow: "0 0 18px " + SL.purpleSoft,
        }
      }, "✧ " + sl("levelUp") + " LVL " + results.newLevel + " ✧"),

      React.createElement("div", { style: { display: "flex", gap: 10, marginTop: 26, justifyContent: "center" } },
        React.createElement(SlBtn, { onClick: props.onRetry, color: "cyan", size: "lg" }, Sli.retry, sl("retry")),
        React.createElement(SlBtn, { onClick: props.onHome, color: "muted", variant: "ghost", size: "lg" }, sl("quit"))
      )
    )
  );
}

/* ═══ VICTORY OVERLAY (Quest) ═══ */
function VictoryOverlay(props) {
  var state = props.state;
  return React.createElement("div", { style: overlayStyle() },
    React.createElement("div", { style: { textAlign: "center", maxWidth: 360, padding: "0 20px" } },
      React.createElement("div", { style: { fontSize: 60, marginBottom: 12 } }, "🏆"),
      React.createElement("h2", { style: overlayTitleStyle("yellow") }, sl("youWon")),
      React.createElement("p", {
        style: { color: SL.sub, fontSize: 14, fontFamily: "'Rajdhani',sans-serif", margin: "12px 0 20px" }
      }, "LVL " + state.level + " ✓"),
      React.createElement("div", { style: { display: "flex", gap: 10, justifyContent: "center" } },
        React.createElement(SlBtn, { onClick: props.onNext, color: "cyan", size: "lg" }, sl("next"), Sli.chevR),
        React.createElement(SlBtn, { onClick: props.onHome, color: "muted", variant: "ghost", size: "lg" }, sl("quit"))
      )
    )
  );
}

function overlayStyle() {
  return {
    position: "fixed", inset: 0, zIndex: 2000,
    background: "rgba(5,6,10,0.85)",
    backdropFilter: "blur(8px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 20,
  };
}
function overlayTitleStyle(color) {
  var accent = SL[color] || SL.cyan;
  var glow = SL[color + "Glow"] || SL.cyanGlow;
  return {
    fontFamily: "'Orbitron','Rajdhani',sans-serif", fontWeight: 900,
    fontSize: 32, letterSpacing: "0.12em", textTransform: "uppercase",
    color: accent, textShadow: "0 0 20px " + glow,
    margin: 0,
  };
}
function statLabelStyle() {
  return { color: SL.muted, fontSize: 9, letterSpacing: "0.2em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 };
}
function statValueStyle(color) {
  return { color: color, fontSize: 18, fontFamily: "'Orbitron',sans-serif", fontWeight: 900 };
}

/* ═══ SETTINGS SCREEN ═══ */
function SettingsScreen(props) {
  var useState = React.useState;
  var [, forceRender] = useState(0);
  var settings = audioLoadSettings();

  function toggle(key) {
    settings[key] = !(settings[key] !== false);
    audioSaveSettings(settings);
    SL_AUDIO.enabled = settings.sound !== false;
    SL_AUDIO.musicEnabled = settings.music !== false;
    if (!SL_AUDIO.musicEnabled) musicStop();
    else musicStart();
    forceRender(Date.now());
  }

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 24 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("settings"))
    ),

    /* Language */
    React.createElement(SlPanel, { color: "cyan", style: { marginBottom: 14 } },
      React.createElement("div", { style: sectionTitleStyle() }, "🌍 " + sl("language")),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 6 } },
        SL_LANGS.map(function(lang) {
          var active = _slLang === lang.code;
          return React.createElement("button", {
            key: lang.code,
            onClick: function() { slSetLang(lang.code); forceRender(Date.now()); if (props.onLangChange) props.onLangChange(); },
            style: {
              padding: "10px 12px", borderRadius: 8,
              background: active ? SL.cyanSoft : SL.surface2,
              border: "1px solid " + (active ? SL.cyan : SL.line),
              color: active ? SL.cyan : SL.body,
              cursor: "pointer", fontSize: 12, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-start",
              boxShadow: active ? "0 0 10px " + SL.cyanGlow : "none",
            }
          },
            React.createElement("span", null, lang.flag),
            React.createElement("span", { style: { flex: 1, textAlign: "left" } }, lang.name)
          );
        })
      )
    ),

    /* Audio */
    React.createElement(SlPanel, { color: "magenta", style: { marginBottom: 14 } },
      React.createElement("div", { style: sectionTitleStyle() }, "🎵 " + sl("sound")),
      [
        { key: "sound", label: sl("sound"), icon: "🔊" },
        { key: "music", label: sl("music"), icon: "🎶" },
        { key: "vibration", label: sl("vibration"), icon: "📳" },
      ].map(function(opt) {
        var on = settings[opt.key] !== false;
        return React.createElement("div", {
          key: opt.key,
          onClick: function() { toggle(opt.key); },
          style: rowStyle(),
        },
          React.createElement("span", { style: { fontSize: 16 } }, opt.icon),
          React.createElement("span", { style: { flex: 1, color: SL.body, fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 } }, opt.label),
          React.createElement("div", { style: switchStyle(on) },
            React.createElement("div", { style: switchKnobStyle(on) })
          )
        );
      })
    ),

    /* About */
    React.createElement(SlPanel, { color: "purple" },
      React.createElement("div", { style: sectionTitleStyle() }, "ℹ " + sl("about")),
      React.createElement("div", { style: { color: SL.sub, fontSize: 12, fontFamily: "'Rajdhani',sans-serif", padding: "4px 0" } },
        SL_APP_NAME + " v" + SL_VERSION
      ),
      React.createElement("div", { style: { color: SL.muted, fontSize: 11, fontFamily: "'Rajdhani',sans-serif", padding: "2px 0" } },
        "CloneX Studio"
      )
    )
  );
}
function sectionTitleStyle() {
  return { color: SL.title, fontSize: 12, letterSpacing: "0.15em", fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, textTransform: "uppercase", marginBottom: 10 };
}
function rowStyle() {
  return { display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid " + SL.line, cursor: "pointer" };
}
function switchStyle(on) {
  return { width: 36, height: 20, borderRadius: 100, background: on ? SL.cyan : SL.line2, position: "relative", transition: "background 0.2s", boxShadow: on ? "0 0 10px " + SL.cyanGlow : "none" };
}
function switchKnobStyle(on) {
  return { width: 14, height: 14, borderRadius: "50%", background: SL.white, position: "absolute", top: 3, left: on ? 19 : 3, transition: "left 0.18s ease" };
}

/* ═══ SHOP / SKINS SCREEN ═══ */
function ShopScreen(props) {
  var useState = React.useState;
  var [, forceRender] = useState(0);
  var coins = parseInt(localStorage.getItem(SL_KEYS.coins) || "0", 10);
  var playerLvl = parseInt(localStorage.getItem(SL_KEYS.totalLevel) || "1", 10);
  var owned = skinsLoad();
  var active = skinsGetActive();

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, flex: 1, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("skins")),
      React.createElement(SlCoins)
    ),

    React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 } },
      SL_SKINS.map(function(skin) {
        var isOwned = owned.indexOf(skin.id) !== -1;
        var isActive = skin.id === active;
        var canUnlock = isOwned || skinsCanUnlock(skin, coins, playerLvl);
        var headColor = skin.head === "rainbow" ? SL.magenta : skin.head;
        var bodyColor = skin.body === "rainbow" ? SL.purple : skin.body;
        return React.createElement("div", {
          key: skin.id,
          style: {
            background: SL.surface, borderRadius: 14,
            border: "1px solid " + (isActive ? SL.cyan : SL.line),
            padding: 14, textAlign: "center",
            boxShadow: isActive ? "0 0 20px " + SL.cyanGlow : "none",
          }
        },
          /* Snake preview */
          React.createElement("div", {
            style: { display: "flex", justifyContent: "center", alignItems: "center", height: 50, gap: 4, margin: "6px 0 10px" }
          },
            [0,1,2,3].map(function(i) {
              return React.createElement("div", {
                key: i,
                style: {
                  width: 16, height: 16, borderRadius: "50%",
                  background: i === 0 ? headColor : bodyColor,
                  boxShadow: "0 0 6px " + (i === 0 ? headColor : bodyColor),
                }
              });
            })
          ),
          React.createElement("div", {
            style: { color: SL.title, fontSize: 13, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }
          }, skin.name),
          !isOwned && React.createElement("div", {
            style: { color: SL.muted, fontSize: 10, margin: "6px 0", fontFamily: "'Rajdhani',sans-serif", fontWeight: 600 }
          },
            skin.type === "coins" ? ("💰 " + skin.unlock) : (skin.type === "level" ? ("★ LVL " + skin.unlock) : "")
          ),
          isOwned && !isActive && React.createElement(SlBtn, {
            size: "sm", color: "cyan",
            onClick: function() { skinsSetActive(skin.id); forceRender(Date.now()); slToast(sl("skinSelect"), "cyan"); },
            style: { marginTop: 8, width: "100%" },
          }, sl("skinSelect")),
          isActive && React.createElement("div", {
            style: { color: SL.cyan, fontSize: 10, marginTop: 8, fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }
          }, "✓ " + sl("skinActive")),
          !isOwned && React.createElement(SlBtn, {
            size: "sm", color: canUnlock ? "yellow" : "muted",
            disabled: !canUnlock,
            onClick: function() {
              var res = skinsUnlock(skin.id, coins, playerLvl);
              if (res.ok) { sfxCoin(); slToast(sl("newSkin"), "yellow"); forceRender(Date.now()); }
              else slToast(sl(res.reason), "red");
            },
            style: { marginTop: 8, width: "100%" },
          }, sl("skinUnlock"))
        );
      })
    )
  );
}

/* ═══ LEADERBOARD SCREEN ═══ */
function LeaderboardScreen(props) {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var [mode, setMode] = useState(SL_MODE.QUEST);
  var [list, setList] = useState(null);
  var [name, setName] = useState(lbGetPlayerName());

  useEffect(function() {
    setList(null);
    lbFetchTop(mode, 20).then(function(l) { setList(l); });
  }, [mode]);

  return React.createElement("div", { style: { padding: "20px 20px 80px", maxWidth: 460, margin: "0 auto" } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 } },
      React.createElement("button", { onClick: props.onBack, style: btnIconStyle() }, Sli.back),
      React.createElement("h2", {
        style: { margin: 0, flex: 1, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 22, color: SL.title, letterSpacing: "0.1em", textTransform: "uppercase" }
      }, sl("worldRank"))
    ),

    /* Player name input */
    React.createElement("div", { style: { marginBottom: 16 } },
      React.createElement("input", {
        value: name,
        onChange: function(e) { setName(e.target.value); lbSetPlayerName(e.target.value); },
        placeholder: sl("yourName"),
        maxLength: 18,
        style: {
          width: "100%", padding: "10px 14px", borderRadius: 10,
          background: SL.surface2, border: "1px solid " + SL.line, color: SL.title,
          fontFamily: "'Rajdhani',sans-serif", fontSize: 14, fontWeight: 600,
          outline: "none", boxSizing: "border-box",
        }
      })
    ),

    /* Mode tabs */
    React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 16 } },
      [SL_MODE.QUEST, SL_MODE.SURVIVAL].map(function(m) {
        var active = mode === m;
        var color = m === SL_MODE.QUEST ? "cyan" : "magenta";
        var accent = SL[color];
        return React.createElement("button", {
          key: m,
          onClick: function() { setMode(m); },
          style: {
            flex: 1, padding: "10px 14px", borderRadius: 10,
            background: active ? SL[color + "Soft"] : SL.surface2,
            border: "1px solid " + (active ? accent : SL.line),
            color: active ? accent : SL.sub,
            fontFamily: "'Rajdhani',sans-serif", fontSize: 13, fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer",
            boxShadow: active ? "0 0 10px " + SL[color + "Glow"] : "none",
          }
        }, m === SL_MODE.QUEST ? sl("modeQuest") : sl("modeSurvival"));
      })
    ),

    /* List */
    list === null && React.createElement("div", {
      style: { textAlign: "center", padding: 40, color: SL.muted, fontFamily: "'Rajdhani',sans-serif" }
    }, sl("loading")),
    list && list.length === 0 && React.createElement("div", {
      style: { textAlign: "center", padding: 40, color: SL.muted, fontFamily: "'Rajdhani',sans-serif" }
    }, sl("noScores")),
    list && list.length > 0 && list.map(function(entry, i) {
      var medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1);
      return React.createElement("div", {
        key: i,
        style: {
          display: "flex", alignItems: "center", gap: 12,
          padding: "10px 14px", marginBottom: 6,
          background: SL.surface, border: "1px solid " + SL.line, borderRadius: 10,
        }
      },
        React.createElement("div", {
          style: { width: 32, textAlign: "center", color: i < 3 ? SL.yellow : SL.muted, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 16 }
        }, medal),
        React.createElement("div", { style: { flex: 1, color: SL.title, fontFamily: "'Rajdhani',sans-serif", fontSize: 14, fontWeight: 600 } }, entry.name),
        React.createElement("div", { style: { color: SL.cyan, fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: 15 } },
          mode === SL_MODE.QUEST ? "LVL " + entry.score : slFmtTime(entry.score * 1000)
        )
      );
    })
  );
}

/* Snake in the Labyrinth — Main App (React orchestrator) */

function App() {
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;

  var [view, setView] = useState("home"); /* home | playing | settings | shop | leaderboard */
  var [gameState, setGameState] = useState(null);
  var [, forceRender] = useState(0);
  var [overlay, setOverlay] = useState(null); /* pause | gameover | victory */
  var [results, setResults] = useState(null);

  var stateRef = useRef(null);
  var inputDetachRef = useRef(null);
  var loopRef = useRef(null);

  /* Start game loop when entering playing view */
  useEffect(function() {
    if (view !== "playing" || !gameState) return;
    stateRef.current = gameState;

    var lastTickAt = Date.now();
    function loop() {
      var now = Date.now();
      if (stateRef.current && stateRef.current.status === "playing") {
        gameTick(stateRef.current, now);
        if (stateRef.current.status === "gameover") {
          var res = gameCommitResults(stateRef.current);
          setResults(res);
          setOverlay("gameover");
          haptic(60);
        } else if (stateRef.current.status === "victory") {
          var res2 = gameCommitResults(stateRef.current);
          setResults(res2);
          setOverlay("victory");
        }
        /* Force re-render on every animation frame for smooth HUD */
        forceRender(now);
      }
      loopRef.current = requestAnimationFrame(loop);
    }
    loopRef.current = requestAnimationFrame(loop);

    /* Input */
    var target = document.getElementById("game-input-target") || document.body;
    inputDetachRef.current = attachGameInput(target, function(d) {
      if (!stateRef.current || !stateRef.current.snake) return;
      snakeSetDir(stateRef.current.snake, d);
    }, {
      onPauseToggle: function() {
        if (!stateRef.current) return;
        if (stateRef.current.status === "playing") {
          gamePause(stateRef.current);
          setOverlay("pause");
        } else if (stateRef.current.status === "paused") {
          gameResume(stateRef.current);
          setOverlay(null);
        }
      }
    });

    return function() {
      if (loopRef.current) cancelAnimationFrame(loopRef.current);
      if (inputDetachRef.current) inputDetachRef.current();
    };
  }, [view, gameState]);

  /* Music lifecycle */
  useEffect(function() {
    if (view === "playing" && SL_AUDIO.musicEnabled) musicStart();
    else musicStop();
  }, [view]);

  function startGame(mode) {
    var s = gameCreate(mode);
    setGameState(s);
    setOverlay(null);
    setView("playing");
  }

  function handlePause() {
    if (!stateRef.current) return;
    gamePause(stateRef.current);
    setOverlay("pause");
  }
  function handleResume() {
    if (!stateRef.current) return;
    gameResume(stateRef.current);
    setOverlay(null);
  }
  function handleQuit() {
    setOverlay(null);
    setGameState(null);
    setView("home");
  }
  function handleRetry() {
    startGame(stateRef.current.mode);
  }
  function handleNextLevel() {
    gameAdvanceLevel(stateRef.current);
    setOverlay(null);
    forceRender(Date.now());
  }
  function handleUseBooster(id) {
    if (!stateRef.current) return;
    if (boosterActivate(stateRef.current.boosters, stateRef.current.snake, id, Date.now())) {
      if (id === "bomb") {
        boosterDetonateBomb(stateRef.current.boosters, stateRef.current.snake, stateRef.current.grid);
      }
      sfxBooster();
      haptic(15);
      forceRender(Date.now());
    }
  }

  /* Render based on view */
  if (view === "home") {
    return React.createElement(HomeScreen, {
      onPlay: startGame,
      onSettings: function() { setView("settings"); },
      onShop: function() { setView("shop"); },
      onLeaderboard: function() { setView("leaderboard"); },
    });
  }
  if (view === "settings") {
    return React.createElement(SettingsScreen, {
      onBack: function() { setView("home"); },
      onLangChange: function() { forceRender(Date.now()); },
    });
  }
  if (view === "shop") {
    return React.createElement(ShopScreen, {
      onBack: function() { setView("home"); },
    });
  }
  if (view === "leaderboard") {
    return React.createElement(LeaderboardScreen, {
      onBack: function() { setView("home"); },
    });
  }

  /* Playing */
  if (view === "playing" && gameState) {
    return React.createElement("div", { style: { minHeight: "100vh", background: SL.bg, padding: "0 0 20px" } },
      React.createElement(GameHUD, {
        state: gameState,
        onPause: handlePause,
        onUseBooster: handleUseBooster,
      }),
      React.createElement("div", {
        id: "game-input-target",
        style: { padding: "0 10px", touchAction: "none" },
      },
        React.createElement(SnakeCanvas, { state: gameState })
      ),
      overlay === "pause" && React.createElement(PauseOverlay, { onResume: handleResume, onQuit: handleQuit }),
      overlay === "gameover" && React.createElement(GameOverOverlay, { state: gameState, results: results, onRetry: handleRetry, onHome: handleQuit }),
      overlay === "victory" && React.createElement(VictoryOverlay, { state: gameState, onNext: handleNextLevel, onHome: handleQuit })
    );
  }

  return React.createElement("div", null, "Loading...");
}

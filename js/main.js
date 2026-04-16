/* Snake in the Labyrinth — Entry point */

(function() {
  audioInit();
  lbInit();

  var root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(React.createElement(App));
})();

// Light / night mode: the "night" class on <html> swaps the CSS variables.
// localStorage remembers the choice between visits.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("modeBtn");
  if (!btn) return;

  function render() {
    btn.textContent = root.classList.contains("night") ? "Light mode" : "Night mode";
  }

  btn.addEventListener("click", function () {
    var night = root.classList.toggle("night");
    try { localStorage.setItem("theme", night ? "night" : "light"); } catch (e) {}
    render();
  });

  render();
})();

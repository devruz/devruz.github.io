// Light / night mode: the "night" class on <html> swaps the CSS variables.
// localStorage remembers the choice between visits.
// The button shows a moon in light mode and a sun in night mode.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("modeBtn");
  if (!btn) return;
  var icon = btn.querySelector("i");

  function render() {
    var night = root.classList.contains("night");
    var label = night ? "Switch to light mode" : "Switch to night mode";
    if (icon) icon.className = night ? "fa-solid fa-sun" : "fa-solid fa-moon";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  btn.addEventListener("click", function () {
    var night = root.classList.toggle("night");
    try { localStorage.setItem("theme", night ? "night" : "light"); } catch (e) {}
    render();
  });

  render();
})();

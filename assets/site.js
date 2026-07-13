(function () {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  const saved = localStorage.getItem("klos-theme");

  if (saved === "dark" || saved === "light") {
    root.dataset.theme = saved;
  }

  function updateButton() {
    if (!button) return;
    button.textContent = root.dataset.theme === "dark" ? "☀" : "☾";
  }

  updateButton();

  if (button) {
    button.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("klos-theme", next);
      updateButton();
    });
  }
})();

(() => {
  const key = "david-lopes-theme";
  const choices = ["system", "light", "dark"];
  const media = matchMedia("(prefers-color-scheme: dark)");
  let mode = "system";
  try {
    const saved = localStorage.getItem(key);
    if (choices.includes(saved)) mode = saved;
  } catch { /* The system theme still works without storage. */ }
  // Suspend colour transitions while the palette swaps so the whole page changes at once.
  function swap() {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    apply();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  }
  function apply() {
    document.documentElement.dataset.theme = mode === "system" ? (media.matches ? "dark" : "light") : mode;
    const picker = document.querySelector("#theme");
    if (picker) picker.value = mode;
  }
  apply();
  media.addEventListener("change", swap);
  document.addEventListener("DOMContentLoaded", () => {
    const theme = document.querySelector("#theme");
    apply();
    theme.addEventListener("change", () => {
      mode = theme.value;
      try { localStorage.setItem(key, mode); } catch { /* Keep the in-page selection. */ }
      swap();
    });
  });
})();

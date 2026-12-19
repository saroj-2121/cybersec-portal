const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeToggle.textContent = theme === "light" ? "🌙 Dark" : "☀️ Light";
}

const savedTheme = localStorage.getItem("vulnpedia-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.body.classList.contains("light") ? "light" : "dark";
  const next = current === "light" ? "dark" : "light";
  localStorage.setItem("vulnpedia-theme", next);
  applyTheme(next);
});
